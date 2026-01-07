import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { GameplaysService } from './gameplays.service';
import { CreateGameplayDto } from './dto/create-gameplay.dto';
import { UpdateGameplayDto } from './dto/update-gameplay.dto';
import { User } from 'src/auth/auth.decorator';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('/gameplays')
@UseGuards(AuthGuard)
export class GameplaysController {
  constructor(private readonly gameplaysService: GameplaysService) {}

  @Post()
  create(@User('uuid') userId: string, @Body() createGameplayDto: CreateGameplayDto) {
    return this.gameplaysService.create(createGameplayDto, userId);
  }

  @Get()
  findAll(@User('uuid') userId: string) {
    return this.gameplaysService.findAll(userId);
  } 

  // @MessagePattern('findOneGameplay')
  // findOne(@Payload() id: string) {
  //   return this.gameplaysService.findOne(id);
  // }

  @Patch(':id')
  update(@User('uuid') userId: string, @Param('id') id: string, @Body() updateGameplayDto: UpdateGameplayDto) {
    return this.gameplaysService.update(id, updateGameplayDto, userId);
  }

  @Delete(':id')
  remove(@User('uuid') userId: string, @Param('id') id: string) {
    return this.gameplaysService.remove(id, userId);
  }
}