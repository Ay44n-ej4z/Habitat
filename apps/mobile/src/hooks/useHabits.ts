import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { habitsApi } from '@/api/habits';
import { CreateHabitPayload } from '@task-tracker/shared';
import { useQueueStore } from '@/store/queueStore';
import { useAuthStore } from '@/store/authStore';
import { v4 as uuidv4 } from 'uuid';
import Toast from 'react-native-toast-message';

export const useHabitsQuery = () => {
  return useQuery({
    queryKey: ['habits'],
    queryFn: () => habitsApi.getHabits(),
  });
};

export const useCreateHabitMutation = () => {
  const queryClient = useQueryClient();
  const { isOnline } = useAuthStore();
  const { addAction } = useQueueStore();

  return useMutation({
    mutationFn: async (data: CreateHabitPayload) => {
      if (!isOnline) {
        const tempId = `temp_${uuidv4()}`;
        addAction({ id: uuidv4(), type: 'CREATE', entity: 'habit', payload: data, timestamp: Date.now(), tempId, retries: 0 });
        return { _id: tempId, ...data, currentStreak: 0, longestStreak: 0, completions: [] } as any;
      }
      return habitsApi.createHabit(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
      if (isOnline) Toast.show({ type: 'success', text1: 'Habit created' });
    },
  });
};

export const useHabitCheckInMutation = () => {
  const queryClient = useQueryClient();
  const { isOnline } = useAuthStore();
  const { addAction } = useQueueStore();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!isOnline) {
        addAction({ id: uuidv4(), type: 'HABIT_CHECKIN', entity: 'habit', entityId: id, timestamp: Date.now(), retries: 0 });
        return { _id: id } as any;
      }
      return habitsApi.checkIn(id);
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['habits'] });
      queryClient.setQueryData(['habits'], (old: any) => {
        if (!old) return old;
        return old.map((h: any) => {
          if (h._id === id) {
            return {
              ...h,
              currentStreak: h.currentStreak + 1,
              longestStreak: Math.max(h.longestStreak, h.currentStreak + 1),
              lastCompletedDate: new Date().toISOString(),
            };
          }
          return h;
        });
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });
};
