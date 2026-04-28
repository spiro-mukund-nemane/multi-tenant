const memoryCache = new Map<string, { data: any; expires: number }>();

export const cache = {
  get(key: string) {
    const item = memoryCache.get(key);
    if (item && Date.now() < item.expires) {
      return item.data;
    }
    memoryCache.delete(key);
    return null;
  },

  set(key: string, data: any, ttlSeconds: number) {
    memoryCache.set(key, {
      data,
      expires: Date.now() + ttlSeconds * 1000,
    });
  },

  clear() {
    memoryCache.clear();
  }
};
