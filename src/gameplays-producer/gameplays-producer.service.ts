import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateGameplayDto } from 'src/gameplays/dto/create-gameplay.dto';
import { UpdateGameplayDto } from 'src/gameplays/dto/update-gameplay.dto';

@Injectable()
export class GameplaysProducerService {

    constructor(@Inject('GAMEPLAY_SERVICE') private client: ClientProxy) {}

    async create(createGameplayDto: CreateGameplayDto) {
        return this.client.send('createGameplay', createGameplayDto)
    }

    async find() {
        return this.client.send('findGameplay', {})
    }

    async update(id: string, updateGameplayDto: UpdateGameplayDto) {
        return this.client.send('updateGameplay', { id, updateGameplayDto })
    } 

    async remove(id: string, ) {
        return this.client.send('removeGameplay', id)
    }
}
