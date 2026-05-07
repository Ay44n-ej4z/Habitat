import { apiClient } from './client';
import { CreateTaskPayload, UpdateTaskPayload } from '@task-tracker/shared';

export interface GetTasksParams {
  page?: number;
  limit?: number;
  isCompleted?: boolean;
  priority?: string;
}

export const tasksApi = {
  getTasks: async (params?: GetTasksParams): Promise<any> => {
    const res = await apiClient.get('/tasks', { params });
    return res.data.data;
  },
  createTask: async (data: CreateTaskPayload) => {
    const res = await apiClient.post('/tasks', data);
    return res.data.data;
  },
  updateTask: async (id: string, data: UpdateTaskPayload) => {
    const res = await apiClient.patch(`/tasks/${id}`, data);
    return res.data.data;
  },
  deleteTask: async (id: string) => {
    const res = await apiClient.delete(`/tasks/${id}`);
    return res.data.data;
  },
  toggleComplete: async (id: string) => {
    const res = await apiClient.post(`/tasks/${id}/complete`);
    return res.data.data;
  },
};
