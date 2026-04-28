export class ConflictException extends Error {
  status = 409;
  constructor(message: string) {
    super(message);
    this.name = 'ConflictException';
  }
}

export class BadRequestException extends Error {
  status = 400;
  constructor(message: string) {
    super(message);
    this.name = 'BadRequestException';
  }
}
