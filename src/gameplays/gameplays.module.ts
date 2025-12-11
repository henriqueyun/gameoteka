import { Module } from '@nestjs/common';
import { GameplaysService } from './gameplays.service';
import { GameplaysController } from './gameplays.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Gameplay } from './entities/gameplay.entity';

@Module({
  controllers: [GameplaysController],
  providers: [GameplaysService],
  imports: [TypeOrmModule.forFeature([Gameplay])],
  exports: [TypeOrmModule]
})
export class GameplaysModule {}
