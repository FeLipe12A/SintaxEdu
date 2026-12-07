import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { authMiddleware } from '../../middlewares/authMiddlewares';
import { CalculadoraService } from './calculadoraService';

export const calculadoraRouter = Router();
const service = new CalculadoraService();

const entradaSchema = z.object({
  operacao: z.enum(['derivada', 'integral', 'limite', 'algebra']),
  expressao: z.string().trim().min(1, 'Informe a expressão').max(500),
  variavel: z.string().default('x'),
  ponto: z.string().trim().min(1, 'Informe o ponto do limite').optional(),
  direcao: z.enum(['+', '-']).default('+'),
});

const resolver: RequestHandler = async (req, res) => {
  const entrada = entradaSchema.parse(req.body);

  if (entrada.operacao === 'limite' && entrada.ponto === undefined) {
    res.status(400).json({ erro: 'Informe o ponto do limite' });
    return;
  }
  
  const resultado = await service.resolver(req.usuarioId!, entrada);
  res.status(201).json(resultado);
};

const obter: RequestHandler = async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  res.json(await service.obterSolucao(req.usuarioId!, id));
};

const listar: RequestHandler = async (req, res) => {
  const somenteSalvas =
    z.enum(['true', 'false']).default('false').parse(req.query.somenteSalvas) === 'true';
  res.json(await service.listarSolucoes(req.usuarioId!, somenteSalvas));
};

const atualizarSalva: RequestHandler = async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  const { salva } = z.object({ salva: z.boolean() }).parse(req.body);
  res.json(await service.definirSalva(req.usuarioId!, id, salva));
};

calculadoraRouter.post('/resolver', authMiddleware, resolver);
calculadoraRouter.get('/solucoes/:id', authMiddleware, obter);
calculadoraRouter.get('/solucoes', authMiddleware, listar);
calculadoraRouter.patch('/solucoes/:id', authMiddleware, atualizarSalva);