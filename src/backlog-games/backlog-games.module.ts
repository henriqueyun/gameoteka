import { Module } from '@nestjs/common';
import { BacklogGamesService } from './backlog-games.service';
import { BacklogGamesController } from './backlog-games.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BacklogGame } from './entities/backlog-game.entity';

@Module({
  controllers: [BacklogGamesController],
  providers: [BacklogGamesService],
  imports: [TypeOrmModule.forFeature([BacklogGame])],
  exports: [TypeOrmModule]
})
export class BacklogGamesModule {}
