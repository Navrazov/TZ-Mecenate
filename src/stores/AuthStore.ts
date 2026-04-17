import { makeAutoObservable, runInAction } from 'mobx';
import { getOrCreateUuid } from '../utils/uuid';
import { setAuthToken } from '../api/client';

export class AuthStore {
  token: string | null = null;
  isReady = false;

  constructor() {
    makeAutoObservable(this);
  }

  async init(): Promise<void> {
    try {
      const override = process.env.EXPO_PUBLIC_DEV_TOKEN;
      const token = override && override.length > 0 ? override : await getOrCreateUuid();
      setAuthToken(token);
      runInAction(() => {
        this.token = token;
      });
    } finally {
      runInAction(() => {
        this.isReady = true;
      });
    }
  }
}
