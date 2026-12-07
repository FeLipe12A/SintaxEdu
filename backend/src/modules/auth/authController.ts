import type { RequestHandler } from 'express';
import { z } from 'zod';
import { AuthService } from './authService';

const service = new AuthService();

const cadastroSchema = z.object({
  nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  email: z.string().trim().toLowerCase().email('E-mail inválido'),
  senha: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres'),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('E-mail inválido'),
  senha: z.string().min(1, 'Informe a senha'),
});

export const cadastrar: RequestHandler = async (req, res) => {
  const { nome, email, senha } = cadastroSchema.parse(req.body);
  const resultado = await service.cadastrar(nome, email, senha);
  res.status(201).json(resultado);
};

export const entrar: RequestHandler = async (req, res) => {
  const { email, senha } = loginSchema.parse(req.body);
  const resultado = await service.entrar(email, senha);
  res.json(resultado);
};

export const perfil: RequestHandler = async (req, res) => {
  res.json(await service.obterUsuario(req.usuarioId!));
};