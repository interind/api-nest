import { Body, Controller, Delete, Get, Post, Query } from '@nestjs/common';
import { CardsService } from './cards.service';
import { Card } from './dto/card.type';

@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Get()
  getCards() {
    return this.cardsService.findAll();
  }
  @Post()
  createCard(@Body() card: Card) {
    return this.cardsService.createCard(card);
  }
  @Delete()
  deleteCard(@Query() { id }: { id: number }) {
    return this.cardsService.deleteCard(id);
  }
}
