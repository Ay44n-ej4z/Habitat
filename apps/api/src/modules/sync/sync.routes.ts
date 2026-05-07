import { Router } from 'express';
import { syncActions } from './sync.controller';
import { authenticate } from '../../middleware/auth';
const router = Router();
router.post('/', authenticate, syncActions);
export default router;
