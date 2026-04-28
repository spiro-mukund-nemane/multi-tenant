import { Elysia, ValidationError } from 'elysia';
import { cors } from '@elysiajs/cors';
import { swagger } from '@elysiajs/swagger';
import { sequelize } from './db/sequelize';
import { setupRoutes } from './routes'; 

const app = new Elysia()
  .use(cors({
    methods: '*',
  }))
  .onError(({ error, code }) => {
    if (error instanceof ValidationError) {
      try {
        return { error: JSON.parse(error.message).message, code };
      } catch(e) {
        return { error: error.message, code };
      }
    } else if (error instanceof Error) {
      return { error: error.message, code };
    }
  })
  .use(swagger({
    path: 'api-docs',
    documentation: {
      info: {
        title: 'User Management API',
        description: 'Provides endpoints to manage users, including registration, authentication, role assignment, and organisation-level access control.',
        version: '1.0.0',
      },
    }
  }))
  .onStart(async () => {
    console.log('🚀 Server is starting...');
    try {
      await sequelize.authenticate();
      console.log('🟢 Database connected successfully.');

    } catch (err) {
      console.error('🔴 Database connection failed:', err);
    }
  })
  .onStop(async () => {
    console.log('🔄 Closing database connection...');
    await sequelize.close();
  })
  .listen(process.env.PORT || 5000);

  setupRoutes(app);

app.onRequest(({ request }) => {
  console.log(`Incoming request: ${request.method} ${request.url}`);
});

console.log(`✅ Server is running on http://localhost:${process.env.PORT || 5000}`);
