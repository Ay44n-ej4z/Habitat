import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env';
import { errorHandler, notFound } from './middleware/errorHandler';
import authRoutes from './modules/auth/auth.routes';
import tasksRoutes from './modules/tasks/tasks.routes';
import habitsRoutes from './modules/habits/habits.routes';
import syncRoutes from './modules/sync/sync.routes';

const createApp = () => {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: true, credentials: true }));
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.get('/health', (_req, res) => res.json({ success: true, data: { status: 'ok', ts: new Date().toISOString() } }));
  app.use('/api/auth', authRoutes);
  app.use('/api/tasks', tasksRoutes);
  app.use('/api/habits', habitsRoutes);
  app.use('/api/sync', syncRoutes);
  app.use(notFound);
  app.use(errorHandler);
  return app;
};

export default createApp;
