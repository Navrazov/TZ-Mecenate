import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const TOKEN_KEY = '@mecenate/token';

export async function getOrCreateUuid(): Promise<string> {
  const existing = await AsyncStorage.getItem(TOKEN_KEY);
  if (existing) return existing;
  const fresh = Crypto.randomUUID();
  await AsyncStorage.setItem(TOKEN_KEY, fresh);
  return fresh;
}
