import { Router } from 'express';
import { getHabits, createHabit, updateHabit, deleteHabit, habitCheckIn, getHabitStats } from './habits.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();
router.use(authenticate);
router.get('/', getHabits);
router.post('/', createHabit);
router.patch('/:id', updateHabit);
router.delete('/:id', deleteHabit);
router.post('/:id/check-in', habitCheckIn);
router.get('/:id/stats', getHabitStats);
export default router;
