// src/controllers/user.controller.ts
import type { CreateUser, UpdateUser } from '../types/user.types';
import type { User } from '../db/models/user.model';
import { UserService } from '../services/user.service';

export class UserController {
  constructor(private readonly userService: UserService) {}

  async createUser(payload: CreateUser): Promise<User> {
    return await this.userService.createUser(payload);
  }

  async updateUser(id: string, payload: UpdateUser): Promise<User> {
    return await this.userService.updateUser(id, payload);
  }

  async getUsers(query: { isActive?: boolean; includeDeleted?: boolean }): Promise<User[]> {
    return await this.userService.getUsers(query);
  }

  async getUser(id: string): Promise<User> {
    return await this.userService.getUser(id);
  }

  async deleteUser(id: string): Promise<{ message: string }> {
    return await this.userService.deleteUser(id);
  }

  async restoreUser(id: string): Promise<{ message: string }> {
    return await this.userService.restoreUser(id);
  }
}
