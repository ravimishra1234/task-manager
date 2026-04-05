// Last middleware in the chain. Catches everything passed via next(err).
// AppError → use its status code. Prisma errors → map to HTTP codes.
// Unknown bugs → 500, hide stack in production.

import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { env } from '../config/env';

interface PrismaError extends Error {
  code?: string;
}

export const errorMiddleware = (
  err: PrismaError,
  _req: Request,
  res: Response,
  // Express requires 4-param signature to recognise this as error middleware
  _next: NextFunction
): void => {
  // Known operational error thrown by our services
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ success: false, message: err.message });
    return;
  }

  // Prisma: unique constraint violated (e.g. duplicate email)
  if (err.code === 'P2002') {
    res.status(409).json({ success: false, message: 'A record with that value already exists' });
    return;
  }

  // Prisma: record not found
  if (err.code === 'P2025') {
    res.status(404).json({ success: false, message: 'Record not found' });
    return;
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    res.status(401).json({ success: false, message: 'Invalid token' });
    return;
  }
  if (err.name === 'TokenExpiredError') {
    res.status(401).json({ success: false, message: 'Token expired' });
    return;
  }

  // Unexpected / programming error
  console.error('UNHANDLED ERROR:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    ...(env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};