import { Router } from 'express';
import { cadastrar, entrar } from './authController';

export const authRouter = Router();

authRouter.post('/cadastro', cadastrar);
authRouter.post('/login', entrar);