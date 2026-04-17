import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { observer } from 'mobx-react-lite';
import { rootStore, StoreProvider } from './src/stores/RootStore';
import { FeedScreen } from './src/screens/FeedScreen';
import { LoadingState } from './src/components/LoadingState';
import { View } from 'react-native';
import { colors } from './src/theme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

const Root = observer(() => {
  useEffect(() => {
    rootStore.authStore.init();
  }, []);

  if (!rootStore.authStore.isReady) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <LoadingState />
      </View>
    );
  }

  return <FeedScreen />;
});

export default function App() {
  return (
    <SafeAreaProvider>
      <StoreProvider value={rootStore}>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="dark" />
          <Root />
        </QueryClientProvider>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
