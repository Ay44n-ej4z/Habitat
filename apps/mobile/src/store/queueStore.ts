import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mmkvStorage } from '../storage/mmkv';
import { QueuedAction } from '@task-tracker/shared';

interface QueueState {
  actions: QueuedAction[];
  addAction: (action: QueuedAction) => void;
  removeAction: (id: string) => void;
  incrementRetry: (id: string) => void;
  updateTempId: (tempId: string, serverId: string) => void;
  clearQueue: () => void;
}

export const useQueueStore = create<QueueState>()(
  persist(
    (set) => ({
      actions: [],
      addAction: (action) => set((state) => ({ actions: [...state.actions, { ...action, retries: 0 }] })),
      removeAction: (id) => set((state) => ({ actions: state.actions.filter((a) => a.id !== id) })),
      incrementRetry: (id) => set((state) => ({
        actions: state.actions.map((a) => a.id === id ? { ...a, retries: (a.retries || 0) + 1 } : a),
      })),
      updateTempId: (tempId, serverId) => set((state) => ({
        actions: state.actions.map((a) => {
          if (a.entityId === tempId) return { ...a, entityId: serverId };
          if (a.payload && (a.payload as any).parentId === tempId) {
            return { ...a, payload: { ...(a.payload as any), parentId: serverId } };
          }
          return a;
        }),
      })),
      clearQueue: () => set({ actions: [] }),
    }),
    {
      name: 'queue-storage',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
