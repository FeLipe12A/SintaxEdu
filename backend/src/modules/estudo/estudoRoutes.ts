import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { pool } from '../../db';
import { authMiddleware } from '../../middlewares/authMiddlewares';
import { gerarSintese } from './iaService';

export const estudoRouter = Router();

const entradaSchema = z.object({
  modo: z.enum(['rapido', 'aprofundado']),
  entrada: z.string().trim().min(3, 'Digite um tema ou anotação').max(5000),
  materiaId: z.coerce.number().int().positive().optional(),
});

const gerar: RequestHandler = async (req, res) => {
  const { modo, entrada, materiaId } = entradaSchema.parse(req.body);

  // Busca o nome real da matéria, em vez de depender do texto enviado pelo app
  let materia = 'Geral';
  if (materiaId) {
    const { rows } = await pool.query<{ nome: string }>(
      'SELECT nome FROM materias WHERE id = $1',
      [materiaId],
    );
    if (rows[0]) materia = rows[0].nome;
  }

  const sintese = await gerarSintese(entrada, materia, modo);

  const { rows } = await pool.query<{ id: number; criado_em: Date }>(
    `INSERT INTO consultas_estudo (usuario_id, materia_id, modo, entrada, resposta)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, criado_em`,
    [req.usuarioId, materiaId ?? null, modo, entrada, sintese],
  );

  res.status(201).json({ id: rows[0]!.id, criadoEm: rows[0]!.criado_em, ...sintese });
};

estudoRouter.post('/sintese', authMiddleware, gerar);