import cors from 'cors';
import express from 'express';
import { errorHandler } from './middlewares/errorHandler';
import { authRouter } from './modules/auth/authRoutes';
import { didaticoRouter } from './modules/didatico/didaticoRoutes';

export const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true, servico: 'SintaxEdu API' });
});

// Registrando as rotas de cada modulo.
app.use('/auth', authRouter);
app.use(errorHandler);
app.use('/', didaticoRouter);