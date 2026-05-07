export const mmkv = {
  set: (key: string, value: string) => localStorage.setItem(key, value),
  getString: (key: string) => localStorage.getItem(key) || undefined,
  delete: (key: string) => localStorage.removeItem(key),
} as any;

export const mmkvStorage = {
  setItem: (key: string, value: string) => {
    mmkv.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key: string) => {
    const value = mmkv.getString(key);
    return Promise.resolve(value ?? null);
  },
  removeItem: (key: string) => {
    mmkv.delete(key);
    return Promise.resolve();
  },
};
