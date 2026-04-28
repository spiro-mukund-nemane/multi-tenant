// src/routes/user.route.ts
import { Elysia, t } from 'elysia';
import { UserService } from '../services/user.service';
import { UserController } from '../controllers/user.controller';
import {
  CreateUserSchema,
  DeleteUserResponseSchema,
  GetUsersQuerySchema,
  RestoreUserResponseSchema,
  UpdateUserSchema,
  UserResponseSchema,
} from '../dtos/user.dto';
import {
  ConflictResponse,
  BadRequestResponse,
  InternalServerErrorResponse,
  NotFoundResponse
} from '../dtos/error.dto';
import { UUIDParamSchema } from '../dtos/common.dto';

export const UserRoute = (app: Elysia) => {
  const userService = new UserService();
  const userController = new UserController(userService);

  return app.group('/users', (app) =>
    app
      .post(
        '',
        ({ body }) => userController.createUser(body),
        {
          body: CreateUserSchema,
          response: {
            200: UserResponseSchema,
            400: BadRequestResponse,
            409: ConflictResponse,
            500: InternalServerErrorResponse,
          },
          detail: {
            summary: 'Create User',
            tags: ['User'],
          }
        }
      )
      .get(
        '',
        ({ query }) => userController.getUsers(query),
        {
          query: GetUsersQuerySchema,
          response: {
            200: t.Array(UserResponseSchema),
            500: InternalServerErrorResponse,
          },
          detail: {
            summary: 'Fetch All Users',
            tags: ['User'],
          }
        }
      )
      .put(
        '/:id',
        ({ params, body }) => userController.updateUser(params.id, body),
        {
          params: UUIDParamSchema,
          body: UpdateUserSchema,
          response: {
            200: UserResponseSchema,
            400: BadRequestResponse,
            404: NotFoundResponse,
            409: ConflictResponse,
            500: InternalServerErrorResponse,
          },
          detail: {
            summary: 'Update User',
            tags: ['User'],
          }
        }
      )
      .get(
        '/:id',
        ({ params }) => {
          return userController.getUser(params.id);
        },
        {
          params: UUIDParamSchema,
          response: {
            200: UserResponseSchema,
            404: NotFoundResponse,
            500: InternalServerErrorResponse,
          },
          detail: {
            summary: 'Fetch user',
            tags: ['User'],
          }
        }
      )
      .delete(
        '/:id',
        ({ params }) => userController.deleteUser(params.id),
        {
          params: UUIDParamSchema,
          response: {
            200: DeleteUserResponseSchema,
            404: NotFoundResponse,
            500: InternalServerErrorResponse
          },
          detail: {
            summary: 'Delete User',
            tags: ['User'],
          }
        }
      )
      .patch(
        '/restore/:id',
        ({ params }) => userController.restoreUser(params.id),
        {
          params: UUIDParamSchema,
          response: {
            200: RestoreUserResponseSchema,
            404: NotFoundResponse,
            500: InternalServerErrorResponse
          },
          detail: {
            summary: 'Restore User',
            tags: ['User'],
          }
        }
      )
  );
};
