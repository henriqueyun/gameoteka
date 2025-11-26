import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GamesModule } from './games/games.module';
import { GamesService } from './games/games.service';
import { GamesController } from './games/games.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env.local' }),
    GamesModule
  ],
  controllers: [AppController, GamesController],
  providers: [AppService, GamesService],

})
export class AppModule {}
