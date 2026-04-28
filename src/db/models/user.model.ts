import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  AllowNull,
  Unique,
  ForeignKey,
  BelongsTo,
  BeforeCreate,
  BeforeUpdate,
  Scopes,
} from 'sequelize-typescript';
import * as bcrypt from 'bcryptjs';
import { Organisation } from './organisation.model';
import { UserRole } from '../../common/constants';

@Scopes(() => ({
  defaultScope: {
    attributes: { exclude: ['password', 'deletedAt'] },
  },
  withAll: {
    attributes: { include: ['password', 'deletedAt'] },
  },
}))
@Table({
  tableName: 'users',
  timestamps: true,
  paranoid: true,
})
export class User extends Model<User> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare fullName: string;

  @AllowNull(false)
  @Unique
  @Column({
    type: DataType.STRING,
    validate: {
      isEmail: true,
    },
  })
  declare email: string;

  @AllowNull(false)
  @Column({
    type: DataType.STRING,
    validate: {
      isStrongPassword(value: string) {
        const passwordRegex =
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        if (!passwordRegex.test(value)) {
          throw new Error(
            'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
          );
        }
      },
    },
  })
  declare password: string;

  @AllowNull(false)
  @Column({
    type: DataType.ENUM(...Object.values(UserRole)),
    defaultValue: UserRole.USER,
    validate: {
      isIn: {
        args: [[...Object.values(UserRole)]],
        msg: 'Role must be one of the allowed values',
      },
    },
  })
  declare role: UserRole;

  @AllowNull(true)
  @ForeignKey(() => Organisation)
  @Column(DataType.UUID)
  declare organisationId: string;

  @BelongsTo(() => Organisation)
  declare organisationDetails?: Organisation;

  @Default(false)
  @Column(DataType.BOOLEAN)
  declare isActive: boolean;

  @BeforeCreate
  @BeforeUpdate
  static async hashPassword(instance: User) {
    if (instance.changed('password')) {
      const salt = await bcrypt.genSalt(10);
      instance.password = await bcrypt.hash(instance.password, salt);
    }
  }
}
