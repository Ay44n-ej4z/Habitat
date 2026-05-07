import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { getTasksService, createTaskService, updateTaskService, deleteTaskService, toggleTaskCompleteService } from './tasks.service';
import { AuthRequest } from '../../middleware/auth';

export const getTasks = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
    const isCompleted = req.query.isCompleted !== undefined ? req.query.isCompleted === 'true' : undefined;
    res.status(200).json({ success: true, data: await getTasksService(req.user!.userId, { page, limit, isCompleted, priority: req.query.priority, search: req.query.search }) });
  } catch (e) { next(e); }
};

export const createTask = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = z.object({ title: z.string().min(1).max(200), description: z.string().max(1000).optional(), dueDate: z.string().optional(), priority: z.enum(['low','medium','high']).default('medium') }).parse(req.body);
    res.status(201).json({ success: true, data: await createTaskService(req.user!.userId, data) });
  } catch (e) { next(e); }
};

export const updateTask = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = z.object({ title: z.string().min(1).max(200).optional(), description: z.string().max(1000).optional(), dueDate: z.string().optional().nullable(), priority: z.enum(['low','medium','high']).optional(), isCompleted: z.boolean().optional() }).parse(req.body);
    res.status(200).json({ success: true, data: await updateTaskService(req.user!.userId, req.params.id, data) });
  } catch (e) { next(e); }
};

export const deleteTask = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    res.status(200).json({ success: true, data: await deleteTaskService(req.user!.userId, req.params.id) });
  } catch (e) { next(e); }
};

export const toggleTaskComplete = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    res.status(200).json({ success: true, data: await toggleTaskCompleteService(req.user!.userId, req.params.id) });
  } catch (e) { next(e); }
};
