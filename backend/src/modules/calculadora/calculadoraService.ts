import { pool } from '../../db';
import { HttpError } from '../../middlewares/errorHandler';

export interface EntradaCalculo {
  operacao: 'derivada' | 'integral' | 'limite' | 'algebra';
  expressao: string;
  variavel: string;
  ponto?: string | undefined;
  direcao: '+' | '-';
}

export interface PassoCalculo {
  titulo: string;
  expressao: string;
  explicacao: string;
}

interface RespostaCalc {
  detail?: string;
  expressaoLatex?: string;
  resultadoTexto?: string;
  resultadoLatex?: string;
  passos?: PassoCalculo[];
}

export class CalculadoraService {
  async resolver(usuarioId: number, entrada: EntradaCalculo) {
    const urlCalc = process.env.CALC_SERVICE_URL ?? 'http://localhost:8000';

    let resposta: Response;
    try {
      resposta = await fetch(`${urlCalc}/calcular`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entrada),
      });
    } catch {
      throw new HttpError(503, 'Serviço de cálculo indisponível');
    }

    const dados = (await resposta.json().catch(() => ({}))) as RespostaCalc;

    if (!resposta.ok) {
      const status = resposta.status === 400 ? 400 : 422;
      throw new HttpError(status, dados.detail ?? 'Não foi possível resolver a expressão');
    }

    const resultado = {
      expressaoLatex: dados.expressaoLatex ?? '',
      resultadoTexto: dados.resultadoTexto ?? '',
      resultadoLatex: dados.resultadoLatex ?? '',
      passos: dados.passos ?? [],
    };

    const { rows } = await pool.query<{ id: number; criado_em: Date }>(
      `INSERT INTO solucoes_matematicas (usuario_id, operacao, expressao, resultado)
       VALUES ($1, $2, $3, $4)
       RETURNING id, criado_em`,
      [usuarioId, entrada.operacao, entrada.expressao, resultado],
    );

    const linha = rows[0]!;
    return { id: linha.id, criadoEm: linha.criado_em, ...resultado };
  }

  async obterSolucao(usuarioId: number, id: number) {
    const { rows } = await pool.query(
      `SELECT id, operacao, expressao, resultado, salva, criado_em
       FROM solucoes_matematicas
       WHERE id = $1 AND usuario_id = $2`,
      [id, usuarioId],
    );
    if (!rows[0]) throw new HttpError(404, 'Solução não encontrada');
    return rows[0];
  }

  async listarSolucoes(usuarioId: number, somenteSalvas: boolean) {
    const { rows } = await pool.query(
      `SELECT id, operacao, expressao,
              resultado->>'resultadoTexto' AS resultado_texto,
              salva, criado_em
      FROM solucoes_matematicas
      WHERE usuario_id = $1 AND ($2 = false OR salva = true)
      ORDER BY criado_em DESC
      LIMIT 50`,
      [usuarioId, somenteSalvas],
    );
    return rows;
  }

  async definirSalva(usuarioId: number, id: number, salva: boolean) {
    const { rows } = await pool.query(
      `UPDATE solucoes_matematicas
      SET salva = $3
      WHERE id = $1 AND usuario_id = $2
      RETURNING id, salva`,
      [id, usuarioId, salva],
    );
    if (!rows[0]) throw new HttpError(404, 'Solução não encontrada');
    return rows[0];
  }
}