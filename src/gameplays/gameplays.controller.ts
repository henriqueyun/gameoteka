import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { GameplaysService } from './gameplays.service';
import { CreateGameplayDto } from './dto/create-gameplay.dto';
import { UpdateGameplayDto } from './dto/update-gameplay.dto';

@Controller('/gameplays')
export class GameplaysController {
  constructor(private readonly gameplaysService: GameplaysService) {}

  @Post()
  create(@Body() createGameplayDto: CreateGameplayDto) {
    return this.gameplaysService.create(createGameplayDto);
  }

  @Get()
  findAll() {
    return this.gameplaysService.findAll();
  } 

  // @MessagePattern('findOneGameplay')
  // findOne(@Payload() id: string) {
  //   return this.gameplaysService.findOne(id);
  // }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGameplayDto: UpdateGameplayDto) {
    return this.gameplaysService.update(id, updateGameplayDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gameplaysService.remove(id);
  }
}