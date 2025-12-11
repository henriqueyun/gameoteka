import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, Req, Res } from '@nestjs/common';
import { CreateGameplayDto } from 'src/gameplays/dto/create-gameplay.dto';
import { UpdateGameplayDto } from 'src/gameplays/dto/update-gameplay.dto';
import { GameplaysProducerService } from './gameplays-producer.service';

@Controller('gameplays-producer')
export class GameplaysProducerController {

    constructor(@Inject() private gameplayProducerService: GameplaysProducerService) {}

    @Post()
    async create(@Body() createGameplayDto: CreateGameplayDto) {
        return this.gameplayProducerService.create(createGameplayDto)
    }

    @Get()
    async findAll() {
        return this.gameplayProducerService.find()
    }

    // @Get('/:id')
    // async findOne(@Param('id') id: string) {
    //     return this.gameplayProducerService.findOne(id)
    // }

    @Patch('/:id')
    async update(@Body() updateGameplayDto: UpdateGameplayDto, @Param('id') id: string) {
        return this.gameplayProducerService.update(id, updateGameplayDto)
    }

    @Delete('/:id')
    async remove(@Param('id') id: string) {
        return this.gameplayProducerService.remove(id)
    }
}
