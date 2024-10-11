import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Cards } from './cards.model';
import { CardsController } from './cards.controller';
import { CardsService } from './cards.service';

@Module({
  imports: [SequelizeModule.forFeature([Cards])],
  providers: [CardsService],
  controllers: [CardsController],
})
export class CardsModule {}
