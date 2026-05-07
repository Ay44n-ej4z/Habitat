import { apiClient } from './client';
import { QueuedAction } from '@task-tracker/shared';

export const syncApi = {
  sync: async (actions: QueuedAction[]) => {
    const res = await apiClient.post('/sync', { actions });
    return res.data.data;
  },
};
