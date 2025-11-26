import { Controller, Get, Param, Query } from '@nestjs/common';
import { GamesService } from './games.service';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get('search')
  findByName(@Query('name') name: string) {
    return this.gamesService.findByName(name);
  }

  @Get(':id')
  findOneById(@Param('id') id: string) {
    return this.gamesService.findOneById(+id);
  }

}
