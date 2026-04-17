import { createContext, useContext } from 'react';
import { AuthStore } from './AuthStore';

export class RootStore {
  authStore: AuthStore;

  constructor() {
    this.authStore = new AuthStore();
  }
}

export const rootStore = new RootStore();

const StoreContext = createContext<RootStore>(rootStore);

export const StoreProvider = StoreContext.Provider;

export function useStore(): RootStore {
  return useContext(StoreContext);
}

export function useAuthStore(): AuthStore {
  return useStore().authStore;
}
