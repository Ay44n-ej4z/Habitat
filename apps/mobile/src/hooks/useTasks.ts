import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi, GetTasksParams } from '@/api/tasks';
import { CreateTaskPayload, UpdateTaskPayload } from '@task-tracker/shared';
import { useQueueStore } from '@/store/queueStore';
import { useAuthStore } from '@/store/authStore';
import { v4 as uuidv4 } from 'uuid';
import Toast from 'react-native-toast-message';

export const useTasksQuery = (params?: GetTasksParams) => {
  return useQuery({
    queryKey: ['tasks', params],
    queryFn: () => tasksApi.getTasks(params),
  });
};

export const useCreateTaskMutation = () => {
  const queryClient = useQueryClient();
  const { isOnline } = useAuthStore();
  const { addAction } = useQueueStore();

  return useMutation({
    mutationFn: async (data: CreateTaskPayload) => {
      if (!isOnline) {
        const tempId = `temp_${uuidv4()}`;
        addAction({
          id: uuidv4(),
          type: 'CREATE',
          entity: 'task',
          payload: data,
          timestamp: Date.now(),
          tempId,
          retries: 0,
        });
        return { _id: tempId, ...data, isCompleted: false, createdAt: new Date().toISOString() } as any;
      }
      return tasksApi.createTask(data);
    },
    onMutate: async (newTask) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      // We don't do full optimistic update here for lists, just let invalidate handle it or queue does it
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      if (isOnline) Toast.show({ type: 'success', text1: 'Task created' });
    },
  });
};

export const useToggleTaskMutation = () => {
  const queryClient = useQueryClient();
  const { isOnline } = useAuthStore();
  const { addAction } = useQueueStore();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!isOnline) {
        addAction({
          id: uuidv4(),
          type: 'TOGGLE_COMPLETE',
          entity: 'task',
          entityId: id,
          timestamp: Date.now(),
          retries: 0,
        });
        return { _id: id } as any;
      }
      return tasksApi.toggleComplete(id);
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      // Optimistic update all task lists containing this task
      queryClient.setQueriesData({ queryKey: ['tasks'] }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          items: old.items.map((t: any) => t._id === id ? { ...t, isCompleted: !t.isCompleted } : t),
        };
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};

export const useUpdateTaskMutation = () => {
  const queryClient = useQueryClient();
  const { isOnline } = useAuthStore();
  const { addAction } = useQueueStore();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string, data: UpdateTaskPayload }) => {
      if (!isOnline) {
        addAction({ id: uuidv4(), type: 'UPDATE', entity: 'task', entityId: id, payload: data, timestamp: Date.now(), retries: 0 });
        return { _id: id, ...data } as any;
      }
      return tasksApi.updateTask(id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      if (isOnline) Toast.show({ type: 'success', text1: 'Task updated' });
    },
  });
};

export const useDeleteTaskMutation = () => {
  const queryClient = useQueryClient();
  const { isOnline } = useAuthStore();
  const { addAction } = useQueueStore();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!isOnline) {
        addAction({ id: uuidv4(), type: 'DELETE', entity: 'task', entityId: id, timestamp: Date.now(), retries: 0 });
        return { _id: id } as any;
      }
      return tasksApi.deleteTask(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      if (isOnline) Toast.show({ type: 'success', text1: 'Task deleted' });
    },
  });
};
