import {
  Table,
  Column,
  Model,
  PrimaryKey,
  DataType,
  Default,
  Unique,
  HasMany,
  Scopes,
} from 'sequelize-typescript';
import { User } from './user.model';

@Scopes(() => ({
  defaultScope: {
    attributes: { exclude: ['deletedAt'] },
  },
  withAll: {
    attributes: { include: ['deletedAt'] },
  },
}))
@Table({
  timestamps: true,
  paranoid: true,
  tableName: 'organisations',
})
export class Organisation extends Model<Organisation> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Unique
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare name: string;

  @HasMany(() => User)
  declare users: User[];
}
