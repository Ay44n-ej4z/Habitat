import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { getHabitsService, createHabitService, updateHabitService, deleteHabitService, habitCheckInService, getHabitStatsService } from './habits.service';
import { AuthRequest } from '../../middleware/auth';

export const getHabits = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try { res.status(200).json({ success: true, data: await getHabitsService(req.user!.userId) }); } catch (e) { next(e); }
};

export const createHabit = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = z.object({ title: z.string().min(1).max(200), frequency: z.enum(['daily','weekly']).default('daily') }).parse(req.body);
    res.status(201).json({ success: true, data: await createHabitService(req.user!.userId, data) });
  } catch (e) { next(e); }
};

export const updateHabit = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = z.object({ title: z.string().min(1).max(200).optional(), frequency: z.enum(['daily','weekly']).optional() }).parse(req.body);
    res.status(200).json({ success: true, data: await updateHabitService(req.user!.userId, req.params.id, data) });
  } catch (e) { next(e); }
};

export const deleteHabit = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try { res.status(200).json({ success: true, data: await deleteHabitService(req.user!.userId, req.params.id) }); } catch (e) { next(e); }
};

export const habitCheckIn = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try { res.status(200).json({ success: true, data: await habitCheckInService(req.user!.userId, req.params.id) }); } catch (e) { next(e); }
};

export const getHabitStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try { res.status(200).json({ success: true, data: await getHabitStatsService(req.user!.userId, req.params.id) }); } catch (e) { next(e); }
};
