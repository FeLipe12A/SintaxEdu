import { pool } from '../../db';
import { HttpError } from '../../middlewares/errorHandler';

export class DidaticoService {
  async listarMaterias(usuarioId: number) {
    const { rows } = await pool.query(
      `SELECT m.id, m.nome, m.cor,
              COUNT(t.id)::int AS total,
              COUNT(p.topico_id) FILTER (WHERE p.concluido)::int AS concluidos
       FROM materias m
       LEFT JOIN topicos_estudo t ON t.materia_id = m.id
       LEFT JOIN progresso_topico p ON p.topico_id = t.id AND p.usuario_id = $1
       GROUP BY m.id
       ORDER BY m.nome`,
      [usuarioId],
    );
    return rows;
  }

  async obterTopico(usuarioId: number, topicoId: number) {
    const { rows } = await pool.query(
      `SELECT t.id, t.titulo, t.nivel, t.tempo_leitura_min, t.conteudo,
              COALESCE(p.concluido, false) AS concluido
       FROM topicos_estudo t
       LEFT JOIN progresso_topico p ON p.topico_id = t.id AND p.usuario_id = $2
       WHERE t.id = $1`,
      [topicoId, usuarioId],
    );
    if (!rows[0]) throw new HttpError(404, 'Tópico não encontrado');
    
    await pool.query(
      `INSERT INTO progresso_topico (usuario_id, topico_id, concluido, ultimo_acesso)
      VALUES ($1, $2, false, now())
      ON CONFLICT (usuario_id, topico_id)
      DO UPDATE SET ultimo_acesso = now()`,
      [usuarioId, topicoId],
    );

    return rows[0];
  }

  async marcarProgresso(usuarioId: number, topicoId: number, concluido: boolean) {
    await pool.query(
      `INSERT INTO progresso_topico (usuario_id, topico_id, concluido)
       VALUES ($1, $2, $3)
       ON CONFLICT (usuario_id, topico_id)
       DO UPDATE SET concluido = EXCLUDED.concluido, atualizado_em = now()`,
      [usuarioId, topicoId, concluido],
    );
    return { topicoId, concluido };
  }

  async continuarEstudo(usuarioId: number) {
    const { rows } = await pool.query(
      `SELECT t.id, t.titulo, t.tempo_leitura_min,
              m.id AS materia_id, m.nome AS materia
      FROM progresso_topico p
      JOIN topicos_estudo t ON t.id = p.topico_id
      JOIN materias m ON m.id = t.materia_id
      WHERE p.usuario_id = $1 AND p.concluido = false
      ORDER BY p.ultimo_acesso DESC
      LIMIT 1`,
      [usuarioId],
    );
    return rows[0] ?? null;
  }
}