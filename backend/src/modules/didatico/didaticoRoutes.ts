import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { authMiddleware } from '../../middlewares/authMiddlewares';
import { DidaticoService } from './didaticoService';

export const didaticoRouter = Router();
const service = new DidaticoService();

const idSchema = z.coerce.number().int().positive();

const listarMaterias: RequestHandler = async (req, res) => {
  res.json(await service.listarMaterias(req.usuarioId!));
};

const obterTopico: RequestHandler = async (req, res) => {
  const id = idSchema.parse(req.params.id);
  res.json(await service.obterTopico(req.usuarioId!, id));
};

const marcarProgresso: RequestHandler = async (req, res) => {
  const id = idSchema.parse(req.params.id);
  const concluido = z.boolean().default(true).parse(req.body?.concluido);
  res.json(await service.marcarProgresso(req.usuarioId!, id, concluido));
};

const continuar: RequestHandler = async (req, res) => {
  res.json(await service.continuarEstudo(req.usuarioId!));
};

didaticoRouter.get('/materias', authMiddleware, listarMaterias);
didaticoRouter.get('/topicos/:id', authMiddleware, obterTopico);
didaticoRouter.post('/topicos/:id/progresso', authMiddleware, marcarProgresso);
didaticoRouter.get('/continuar', authMiddleware, continuar);