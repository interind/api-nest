import { Column, DataType, Model, Table } from 'sequelize-typescript';
import { Card } from './dto/card.type';

@Table
export class Cards extends Model<Card> {
  @Column({ type: DataType.TEXT, defaultValue: '' })
  name: string;

  @Column({ type: DataType.TEXT, defaultValue: '' })
  price: string;

  @Column
  nds: number;

  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  isEdit: boolean;
}
