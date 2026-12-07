import { Router } from 'express';
import { authMiddleware } from '../../middlewares/authMiddlewares';
import { cadastrar, entrar, perfil } from './authController';

export const authRouter = Router();

authRouter.post('/cadastro', cadastrar);
authRouter.post('/login', entrar);
authRouter.get('/perfil', authMiddleware, perfil);