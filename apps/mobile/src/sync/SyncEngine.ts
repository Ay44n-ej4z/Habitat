import { syncApi } from '../api/sync';
import { useQueueStore } from '@/store/queueStore';
import { MAX_SYNC_RETRIES } from '@task-tracker/shared';
import Toast from 'react-native-toast-message';

export class SyncEngine {
  private static isSyncing = false;
  private static debounceTimer: NodeJS.Timeout | null = null;

  static async flush(queryClient: any) {
    if (this.isSyncing) return;
    const actions = useQueueStore.getState().actions;
    if (actions.length === 0) return;

    this.isSyncing = true;
    try {
      const { results } = await syncApi.sync(actions);

      const { removeAction, incrementRetry, updateTempId } = useQueueStore.getState();

      results.forEach((result: any) => {
        if (result.success) {
          removeAction(result.actionId);
          // If it was a create, update any subsequent actions in queue that might reference this tempId
          const action = actions.find((a: any) => a.id === result.actionId);
          if (action?.type === 'CREATE' && action.tempId && result.serverEntityId) {
            updateTempId(action.tempId, result.serverEntityId);
          }
        } else {
          const action = actions.find((a: any) => a.id === result.actionId);
          if (action && action.retries >= MAX_SYNC_RETRIES) {
            removeAction(action.id);
            Toast.show({ type: 'error', text1: `Failed to sync ${action.entity}` });
          } else if (action) {
            incrementRetry(action.id);
          }
        }
      });

      // After sync, invalidate all to get fresh server state
      queryClient.invalidateQueries();
      if (results.some((r: any) => r.success)) {
        Toast.show({ type: 'success', text1: 'Offline changes synced' });
      }
    } catch (error) {
      console.error('Sync failed', error);
    } finally {
      this.isSyncing = false;
    }
  }

  static scheduleSync(queryClient: any) {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.flush(queryClient);
    }, 2000);
  }
}
