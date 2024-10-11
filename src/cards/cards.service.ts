import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Cards } from './cards.model';

@Injectable()
export class CardsService {
  constructor(
    @InjectModel(Cards)
    private cardsModel: typeof Cards,
  ) {}

  async findAll(): Promise<Cards[]> {
    return this.cardsModel.findAll();
  }

  findOne(id: string): Promise<Cards> {
    return this.cardsModel.findOne({
      where: {
        id,
      },
    });
  }

  async createCards(card: Cards): Promise<Cards> {
    return this.cardsModel.create(card);
  }
}
