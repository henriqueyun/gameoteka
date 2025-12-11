import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { GameplaysService } from './gameplays.service';
import { CreateGameplayDto } from './dto/create-gameplay.dto';
import { UpdateGameplayDto } from './dto/update-gameplay.dto';

@Controller()
export class GameplaysController {
  constructor(private readonly gameplaysService: GameplaysService) {}

  @MessagePattern('createGameplay')
  create(@Payload() createGameplayDto: CreateGameplayDto) {
    return this.gameplaysService.create(createGameplayDto);
  }

  @MessagePattern('findGameplay')
  findAll() {
    return this.gameplaysService.findAll();
  }

  // @MessagePattern('findOneGameplay')
  // findOne(@Payload() id: string) {
  //   return this.gameplaysService.findOne(id);
  // }

  @MessagePattern('updateGameplay')
  update(@Payload() data: { id: string, updateGameplayDto: UpdateGameplayDto}) {
    return this.gameplaysService.update(data.id, data.updateGameplayDto);
  }

  @MessagePattern('removeGameplay')
  remove(@Payload() id: string) {
    return this.gameplaysService.remove(id);
  }
}
