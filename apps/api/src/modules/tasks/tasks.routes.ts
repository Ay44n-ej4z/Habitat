import { Router } from 'express';
import { getTasks, createTask, updateTask, deleteTask, toggleTaskComplete } from './tasks.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();
router.use(authenticate);
router.get('/', getTasks);
router.post('/', createTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);
router.post('/:id/complete', toggleTaskComplete);
export default router;
