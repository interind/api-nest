import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Cards } from './cards.model';
import { Card } from './dto/card.type';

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

  async createCard(card: Card): Promise<Cards> {
    return this.cardsModel.create(card);
  }
  async deleteCard(id: number): Promise<number> {
    return this.cardsModel.destroy({ where: { id } });
  }
}
