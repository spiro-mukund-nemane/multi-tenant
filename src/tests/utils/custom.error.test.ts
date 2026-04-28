import { CustomError } from '../../utils/CustomError';

describe('CustomError', () => {
  it('should create an instance with correct message and status', () => {
    const error = new CustomError('Something went wrong', 400);

    expect(error).toBeInstanceOf(CustomError);
    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('CustomError');
    expect(error.message).toBe('Something went wrong');
    expect(error.status).toBe(400);
  });

  it('should preserve stack trace', () => {
    const error = new CustomError('Failure', 500);
    expect(error.stack).toBeDefined();
  });
});
