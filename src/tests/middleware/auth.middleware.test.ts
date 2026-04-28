import { authMiddleware } from "../../middleware/auth.middleware";

describe('authMiddleware', () => {
  it('should allow request with valid token', () => {
    const ctx = {
      headers: {
        authorization: 'Bearer secret'
      }
    } as any;

    expect(() => authMiddleware(ctx)).not.toThrow();
  });

  it('should throw error if token is missing', () => {
    const ctx = {
      headers: {}
    } as any;

    expect(() => authMiddleware(ctx)).toThrow('Unauthorized');
  });

  it('should throw error if token is invalid', () => {
    const ctx = {
      headers: {
        authorization: 'Bearer invalid'
      }
    } as any;

    expect(() => authMiddleware(ctx)).toThrow('Unauthorized');
  });
});
