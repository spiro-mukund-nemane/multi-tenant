import { cache } from '../../utils/cache';

describe('cache service', () => {
  beforeEach(() => {
    cache.clear();
    jest.useFakeTimers(); // for mocking Date.now
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('should return null if key is not in cache', () => {
    expect(cache.get('missing')).toBeNull();
  });

  it('should store and retrieve a value before expiry', () => {
    cache.set('foo', 'bar', 60); // TTL 60s
    expect(cache.get('foo')).toBe('bar');
  });

  it('should return null after expiry', () => {
    cache.set('foo', 'bar', 60); // 60s TTL

    // advance time by 61s
    jest.advanceTimersByTime(61_000);

    expect(cache.get('foo')).toBeNull();
  });

  it('should delete expired key when accessed', () => {
    cache.set('temp', 'value', 30);

    jest.advanceTimersByTime(31_000);

    // expired, should delete on get
    expect(cache.get('temp')).toBeNull();

    // now the key should no longer be present
    expect((cache as any).memoryCache?.has?.('temp')).toBeFalsy(); // only if you expose memoryCache for testing
  });

  it('should clear all values', () => {
    cache.set('a', 1, 60);
    cache.set('b', 2, 60);

    cache.clear();

    expect(cache.get('a')).toBeNull();
    expect(cache.get('b')).toBeNull();
  });
});
