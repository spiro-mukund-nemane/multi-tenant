import { UserRole } from '../common/constants';

export interface CreateUserInterface {
  fullName: string;
  email: string;
  password: string;
  role?: UserRole;
  organisationId?: string;
  isActive?: boolean;
}

export type CreateUser = CreateUserInterface;

export interface UpdateUserInterface {
  fullName?: string;
  email?: string;
  password?: string;
  role?: UserRole;
  organisationId?: string;
  isActive?: boolean;
}

export type UpdateUser = UpdateUserInterface;
