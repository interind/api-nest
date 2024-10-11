import { DataTypes } from 'sequelize';
import { Column, Model, Table } from 'sequelize-typescript';

@Table
export class Cards extends Model {
  otherPublicField;
  @Column
  name: string;

  @Column
  price: string;

  @Column
  nds: number;

  @Column({ defaultValue: false })
  isEdit: boolean;
}

Cards.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
  },
  null,
);
