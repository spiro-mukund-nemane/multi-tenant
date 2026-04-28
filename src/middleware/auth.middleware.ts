import type { Context } from 'elysia';

export const authMiddleware = ({ headers }: Context) => {
    const token = headers['authorization'];
    if (!token || token !== 'Bearer secret') {
        throw new Error('Unauthorized');
    }
};
