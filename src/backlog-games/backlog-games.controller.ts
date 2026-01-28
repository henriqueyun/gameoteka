import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { BacklogGamesService } from './backlog-games.service';
import { CreateBacklogGameDto } from './dto/create-backlog-game.dto';
import { UpdateBacklogGameDto } from './dto/update-backlog-game.dto';
import { User } from 'src/auth/auth.decorator';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('backlog-games')
@UseGuards(AuthGuard)
export class BacklogGamesController {
  constructor(private readonly backlogGamesService: BacklogGamesService) {}

  @Get('/order')
  async getOrder(@User('uuid') userId) {
    const order = await this.backlogGamesService.getOrder(userId);
    return { order }
  }

  @Post()
  create(@User('uuid') userId, @Body() createBacklogGameDto: CreateBacklogGameDto) {
    return this.backlogGamesService.create(userId, createBacklogGameDto);
  }

  @Get()
  findAll(@User('uuid') userId) {
    return this.backlogGamesService.findAll(userId);
  }

  @Get(':id')
  findOne(@User('uuid') userId, @Param('id') id: string) {
    return this.backlogGamesService.findOne(id, userId);
  }

  @Patch(':id')
  update(@User('uuid') userId, @Param('id') id: string, @Body() updateBacklogGameDto: UpdateBacklogGameDto) {
    return this.backlogGamesService.update(id, updateBacklogGameDto, userId);
  }

  @Delete(':id')
  remove(@User('uuid') userId, @Param('id') id: string) {
    return this.backlogGamesService.remove(id, userId)
  }

}
