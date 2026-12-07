import { pool } from '../../db';
import { HttpError } from '../../middlewares/errorHandler';

export class EstudoService {
  async listarSinteses(usuarioId: number) {
    const { rows } = await pool.query(
      `SELECT c.id, c.modo, c.entrada, c.criado_em,
              c.resposta->>'titulo' AS titulo,
              m.nome AS materia
       FROM consultas_estudo c
       LEFT JOIN materias m ON m.id = c.materia_id
       WHERE c.usuario_id = $1
       ORDER BY c.criado_em DESC
       LIMIT 50`,
      [usuarioId],
    );
    return rows;
  }

  async obterSintese(usuarioId: number, id: number) {
    const { rows } = await pool.query(
      `SELECT c.id, c.modo, c.entrada, c.resposta, c.criado_em, m.nome AS materia
       FROM consultas_estudo c
       LEFT JOIN materias m ON m.id = c.materia_id
       WHERE c.id = $1 AND c.usuario_id = $2`,
      [id, usuarioId],
    );
    if (!rows[0]) throw new HttpError(404, 'Síntese não encontrada');

    // Achata o JSONB para o mesmo formato que a rota POST devolve
    const { resposta, ...dados } = rows[0];
    return { ...dados, ...resposta };
  }
}