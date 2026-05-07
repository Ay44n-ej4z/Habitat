import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { AuthRequest } from '../../middleware/auth';
import { createTaskService, updateTaskService, deleteTaskService, toggleTaskCompleteService } from '../tasks/tasks.service';
import { createHabitService, updateHabitService, deleteHabitService, habitCheckInService } from '../habits/habits.service';

const syncSchema = z.object({
  actions: z.array(z.object({
    id: z.string(),
    type: z.enum(['CREATE','UPDATE','DELETE','TOGGLE_COMPLETE','HABIT_CHECKIN']),
    entity: z.enum(['task','habit']),
    entityId: z.string().optional(),
    payload: z.unknown().optional(),
    timestamp: z.number(),
    retries: z.number(),
    tempId: z.string().optional(),
  })),
});

export const syncActions = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { actions } = syncSchema.parse(req.body);
    const userId = req.user!.userId;
    const results = [];
    for (const action of actions) {
      try {
        let data: any;
        if (action.entity === 'task') {
          if (action.type === 'CREATE') data = await createTaskService(userId, action.payload);
          else if (action.type === 'UPDATE') data = await updateTaskService(userId, action.entityId!, action.payload);
          else if (action.type === 'DELETE') data = await deleteTaskService(userId, action.entityId!);
          else if (action.type === 'TOGGLE_COMPLETE') data = await toggleTaskCompleteService(userId, action.entityId!);
        } else {
          if (action.type === 'CREATE') data = await createHabitService(userId, action.payload);
          else if (action.type === 'UPDATE') data = await updateHabitService(userId, action.entityId!, action.payload);
          else if (action.type === 'DELETE') data = await deleteHabitService(userId, action.entityId!);
          else if (action.type === 'HABIT_CHECKIN') data = await habitCheckInService(userId, action.entityId!);
        }
        results.push({ actionId: action.id, success: true, data, serverEntityId: data?._id?.toString() });
      } catch (err: any) {
        results.push({ actionId: action.id, success: false, error: err.message });
      }
    }
    res.status(200).json({ success: true, data: { results } });
  } catch (e) { next(e); }
};
