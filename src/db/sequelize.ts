import { Sequelize } from 'sequelize-typescript';
import { appConfig } from '../config/app.config';
import {
  User,
  Organisation,
} from './models';

export const sequelize = new Sequelize({
  dialect: 'postgres',
  host: appConfig().get('DB_HOST'),
  port: appConfig().get('DB_PORT'),
  username: appConfig().get('DB_USER'),
  password: appConfig().get('DB_PASSWORD'),
  database: appConfig().get('DB_NAME'),
  models: [
    User,
    Organisation,
  ],
  logging: false,
});

if(appConfig().get('ENVIRONMENT') === 'developement') {
  await sequelize.sync();
}
