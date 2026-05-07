import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { env } from '../config/env';

export interface AppError extends Error { statusCode?: number; isOperational?: boolean; }

export const createError = (message: string, statusCode = 500): AppError => {
  const e: AppError = new Error(message);
  e.statusCode = statusCode;
  e.isOperational = true;
  return e;
};

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction): void => {
  if (err instanceof ZodError) {
    const errors: Record<string, string[]> = {};
    err.errors.forEach(e => { const p = e.path.join('.'); errors[p] = [...(errors[p] || []), e.message]; });
    res.status(422).json({ success: false, message: 'Validation failed', errors });
    return;
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0];
    res.status(409).json({ success: false, message: `${field || 'Value'} already exists` });
    return;
  }
  const status = err.statusCode || 500;
  const message = err.isOperational || env.isDev ? err.message : 'Something went wrong';
  if (!err.isOperational) console.error('💥 Error:', err);
  res.status(status).json({ success: false, message });
};

export const notFound = (_req: Request, res: Response): void => {
  res.status(404).json({ success: false, message: 'Route not found' });
};
