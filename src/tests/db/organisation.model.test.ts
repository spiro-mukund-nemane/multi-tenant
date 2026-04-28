// organisation.model.test.ts
import { Sequelize } from 'sequelize-typescript';
import { Organisation } from '../../db/models/organisation.model';
import { User } from '../../db/models/user.model';
import type { CreationAttributes } from 'sequelize';

describe('Organisation Model', () => {
  let sequelize: Sequelize;

  beforeAll(async () => {
    sequelize = new Sequelize({
      dialect: 'sqlite',
      storage: ':memory:',
      logging: false,
    });
    sequelize.addModels([Organisation, User]);
    await sequelize.sync();
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should require name field', async () => {
    const org = Organisation.build({} as CreationAttributes<Organisation>);
    await expect(org.validate()).rejects.toThrow(/notNull/);
  });

  it('should apply defaultScope', async () => {
    const org = await Organisation.create({ name: 'TestOrg' } as CreationAttributes<Organisation>);
    const result = await Organisation.scope('defaultScope').findByPk(org.id);
    expect(result?.toJSON()).not.toHaveProperty('deletedAt');
  });

  it('should apply withAll scope', async () => {
    const org = await Organisation.create({ name: 'TestOrg2' } as CreationAttributes<Organisation>);
    const result = await Organisation.scope('withAll').findByPk(org.id);
    expect(result?.toJSON()).toHaveProperty('deletedAt');
  });

  it('should have hasMany association with User', () => {
    const associations = Organisation.associations;
    expect(associations).toHaveProperty('users');
    expect(associations.users.associationType).toBe('HasMany');
  });
});
