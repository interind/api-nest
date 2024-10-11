import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CardsController } from './cards/cards.controller';
import { CardsModule } from './cards/cards.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule } from '@nestjs/config';

ConfigModule.forRoot();
const baseName = process?.env?.BASE_NAME;
const userName = process?.env?.USER_NAME;
const password = process?.env?.PASSWORD;

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      database: baseName,
      username: userName,
      password,
      autoLoadModels: true,
      synchronize: true,
    }),
    CardsModule,
  ],
  controllers: [AppController, CardsController],
  providers: [AppService],
})
export class AppModule {}
