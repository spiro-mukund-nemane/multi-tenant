// src/services/user.service.ts
import { User } from '../db/models/user.model';
import {
  UniqueConstraintError,
  ValidationError,
  type CreationAttributes,
  ForeignKeyConstraintError,
} from 'sequelize';
import type { CreateUser, UpdateUser } from '../types/user.types';
import { InternalServerError, NotFoundError } from 'elysia';
import { BadRequestException, ConflictException } from '../common/custom.error';

export class UserService {
  async createUser(payload: CreateUser): Promise<User> {
    try {
      return await User.create(payload as CreationAttributes<User>);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException('Email is already in use');
      }
      if (error instanceof ValidationError) {
        const messages = error.errors.map((e) => e.message).join(', ');
        throw new BadRequestException(`Validation failed: ${messages}`);
      }
      if (error instanceof ForeignKeyConstraintError) {
        throw new BadRequestException(`Insert on table \"users\" violates foreign key constraint`);
      }
      throw new InternalServerError('Failed to create user: ' + error);
    }
  }

  async updateUser(id: string, payload: UpdateUser): Promise<User> {
    const user = await User.findByPk(id, {paranoid: false});
    if (!user) throw new NotFoundError('User not found');

    try {
      return await user.update(payload as Partial<CreationAttributes<User>>);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException('Email is already in use');
      }
      if (error instanceof ValidationError) {
        const messages = error.errors.map((e) => e.message).join(', ');
        throw new BadRequestException(`Validation failed: ${messages}`);
      }
      if (error instanceof ForeignKeyConstraintError) {
        throw new BadRequestException(`Update on table \"users\" violates foreign key constraint`);
      }

      throw new InternalServerError('Failed to update user: ' + error);
    }
  }

  async getUsers(query: { isActive?: boolean; includeDeleted?: boolean }) {
    const whereClause: any = {};

    if (query.isActive !== undefined) {
      whereClause.isActive = query.isActive;
    }

    return await User.scope('withAll').findAll({
      where: whereClause,
      paranoid: !query.includeDeleted,
    });
  }

  async getUser(id: string): Promise<User> {
    const user = await User.scope('withAll').findByPk(id, {paranoid: false});
    if (!user) throw new NotFoundError('User not found');
    return user;
  }

  async deleteUser(id: string): Promise<{message: string}> {
    const user = await User.findByPk(id);
    if (!user) throw new NotFoundError('User not found');
    await user.destroy();
    return { message: 'User deleted successfully' };
  }

  async restoreUser(id: string): Promise<{message: string}> {
    const user = await User.findByPk(id, { paranoid: false });
    if (!user) throw new NotFoundError('User not found');
    await user.restore();
    return { message: 'User restored successfully' };
  }
}
