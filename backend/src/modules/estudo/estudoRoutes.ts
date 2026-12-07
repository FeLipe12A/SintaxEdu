import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { pool } from '../../db';
import { authMiddleware } from '../../middlewares/authMiddlewares';
import { EstudoService } from './estudoService';
import { gerarSintese } from './iaService';

export const estudoRouter = Router();
const service = new EstudoService();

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

const listar: RequestHandler = async (req, res) => {
  res.json(await service.listarSinteses(req.usuarioId!));
};

const obter: RequestHandler = async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  res.json(await service.obterSintese(req.usuarioId!, id));
};

estudoRouter.post('/sintese', authMiddleware, gerar);
estudoRouter.get('/sinteses', authMiddleware, listar);
estudoRouter.get('/sinteses/:id', authMiddleware, obter);