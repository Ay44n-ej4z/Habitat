import React, { useEffect } from 'react';
import { Platform, UIManager, LayoutAnimation } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { registerRootComponent } from 'expo';
import { QueryClient } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { useNetInfo } from '@react-native-community/netinfo';
import { RootNavigator } from './src/navigation';
import { OfflineBanner } from './src/components';
import { SyncEngine } from './src/sync/SyncEngine';
import { useAuthStore } from '@/store/authStore';
import { mmkvStorage } from '@/storage/mmkv';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 60 * 24 * 7, // 1 week
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 2,
    },
  },
});

const asyncStoragePersister = createAsyncStoragePersister({
  storage: mmkvStorage as any,
});

export default function App() {
  const { isConnected } = useNetInfo();
  const setOnline = useAuthStore((s: any) => s.setOnline);

  useEffect(() => {
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  console.log("Checking....")
  useEffect(() => {
    const isOnline = isConnected ?? true;
    setOnline(isOnline);
    if (isOnline) {
      SyncEngine.scheduleSync(queryClient);
    }
  }, [isConnected]);

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister: asyncStoragePersister }}
    >
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <OfflineBanner />
        <RootNavigator />
        <Toast />
      </SafeAreaProvider>
    </PersistQueryClientProvider>
  );
}

registerRootComponent(App);
