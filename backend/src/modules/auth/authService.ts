import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../../db';
import { HttpError } from '../../middlewares/errorHandler';

interface UsuarioPublico {
  id: number;
  nome: string;
  email: string;
}

export class AuthService {
  async cadastrar(nome: string, email: string, senha: string) {
    const existente = await pool.query('SELECT 1 FROM usuarios WHERE email = $1', [email]);
    if (existente.rowCount) {
      throw new HttpError(409, 'E-mail já cadastrado');
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const { rows } = await pool.query<UsuarioPublico>(
      `INSERT INTO usuarios (nome, email, senha_hash)
       VALUES ($1, $2, $3)
       RETURNING id, nome, email`,
      [nome, email, senhaHash],
    );

    const usuario = rows[0]!;
    return { usuario, token: this.gerarToken(usuario.id) };
  }

  async entrar(email: string, senha: string) {
    const { rows } = await pool.query<UsuarioPublico & { senha_hash: string }>(
      'SELECT id, nome, email, senha_hash FROM usuarios WHERE email = $1',
      [email],
    );

    const registro = rows[0];
    // Mesma mensagem para e-mail inexistente e senha errada: não revela quais e-mails existem
    if (!registro || !(await bcrypt.compare(senha, registro.senha_hash))) {
      throw new HttpError(401, 'E-mail ou senha inválidos');
    }

    const usuario: UsuarioPublico = {
      id: registro.id,
      nome: registro.nome,
      email: registro.email,
    };
    return { usuario, token: this.gerarToken(usuario.id) };
  }

  async obterUsuario(usuarioId: number): Promise<UsuarioPublico> {
    const { rows } = await pool.query<UsuarioPublico>(
      'SELECT id, nome, email FROM usuarios WHERE id = $1',
      [usuarioId],
    );
    if (!rows[0]) throw new HttpError(404, 'Usuário não encontrado');
    return rows[0];
  }

  private gerarToken(usuarioId: number): string {
    return jwt.sign({ sub: String(usuarioId) }, process.env.JWT_SECRET!, {
      expiresIn: '7d',
    });
  }
}