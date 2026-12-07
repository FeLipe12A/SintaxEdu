import cors from 'cors';
import express from 'express';
import { errorHandler } from './middlewares/errorHandler';
import { authRouter } from './modules/auth/authRoutes';
import { calculadoraRouter } from './modules/calculadora/calculadoraRoutes';
import { didaticoRouter } from './modules/didatico/didaticoRoutes';
import { estudoRouter } from './modules/estudo/estudoRoutes';

export const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true, servico: 'SintaxEdu API' });
});

// Registrando as rotas de cada modulo.
app.use('/auth', authRouter);
app.use('/', didaticoRouter);
app.use('/calculadora', calculadoraRouter);
app.use('/estudo', estudoRouter);
app.use(errorHandler);