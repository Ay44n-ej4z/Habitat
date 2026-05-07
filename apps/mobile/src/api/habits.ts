import { apiClient } from './client';
import { CreateHabitPayload, UpdateHabitPayload, Habit } from '@task-tracker/shared';

export const habitsApi = {
  getHabits: async (): Promise<Habit[]> => {
    const res = await apiClient.get('/habits');
    return res.data.data;
  },
  createHabit: async (data: CreateHabitPayload) => {
    const res = await apiClient.post('/habits', data);
    return res.data.data;
  },
  updateHabit: async (id: string, data: UpdateHabitPayload) => {
    const res = await apiClient.patch(`/habits/${id}`, data);
    return res.data.data;
  },
  deleteHabit: async (id: string) => {
    const res = await apiClient.delete(`/habits/${id}`);
    return res.data.data;
  },
  checkIn: async (id: string) => {
    const res = await apiClient.post(`/habits/${id}/check-in`);
    return res.data.data;
  },
  getStats: async (id: string) => {
    const res = await apiClient.get(`/habits/${id}/stats`);
    return res.data.data;
  },
};
