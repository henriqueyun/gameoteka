import { Injectable } from '@nestjs/common';
import { CreateGameplayDto } from './dto/create-gameplay.dto';
import { UpdateGameplayDto } from './dto/update-gameplay.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Gameplay } from './entities/gameplay.entity';
import { Repository } from 'typeorm';

@Injectable()
export class GameplaysService {
  constructor(@InjectRepository(Gameplay) private gameplaysRepository: Repository<Gameplay>) {}

  async create(createGameplayDto: CreateGameplayDto) {
    const count = await this.gameplaysRepository.count({
      where: {
        user: createGameplayDto.user
      }
    })

    const order = count + 1

    return await this.gameplaysRepository.save({ ...createGameplayDto, order })
  }

  async findAll() {
    return await this.gameplaysRepository.find()
  }

  async update(id: string, updateGameplayDto: UpdateGameplayDto) {
    const originalGameplay = await this.gameplaysRepository.findOne({ where: { uuid: id }});
    const updatedGameplay = await this.gameplaysRepository.merge(originalGameplay, updateGameplayDto)
    return await this.gameplaysRepository.save(updatedGameplay)
  }

  async remove(id: string) {
    return await this.gameplaysRepository.softDelete({ uuid: id })
  }
}
