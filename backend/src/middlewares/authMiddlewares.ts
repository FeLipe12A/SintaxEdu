import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';

declare global {
  namespace Express {
    interface Request {
      usuarioId?: number;
    }
  }
}

export const authMiddleware: RequestHandler = (req, res, next) => {
  const cabecalho = req.headers.authorization;

  if (!cabecalho?.startsWith('Bearer ')) {
    res.status(401).json({ erro: 'Token ausente' });
    return;
  }

  try {
    const payload = jwt.verify(cabecalho.slice(7), process.env.JWT_SECRET!) as { sub: string };
    req.usuarioId = Number(payload.sub);
    next();
  } catch {
    res.status(401).json({ erro: 'Token inválido ou expirado' });
  }
};