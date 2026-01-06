import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateGameplayDto } from './dto/create-gameplay.dto';
import { UpdateGameplayDto } from './dto/update-gameplay.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Gameplay } from './entities/gameplay.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class GameplaysService {
  constructor(@InjectRepository(Gameplay) private gameplaysRepository: Repository<Gameplay>) {}

  async create(createGameplayDto: CreateGameplayDto) {
    const count = await this.gameplaysRepository.count({})

    const order = count + 1
    try {
      return await this.gameplaysRepository.save({ ...createGameplayDto, order })
    } catch (error) {
      console.error(error)
      
      const errorName = 'Error creating gameplay'

      const FK_VIOLATION = 23503
      if (error?.code == FK_VIOLATION) {
        throw new BadRequestException(errorName)
      }

      throw new InternalServerErrorException(errorName)
    }
  }

  async findAll() {

    return await this.gameplaysRepository.find({
       relations: ['backlogGame', 'device'],
       where: {
          device: In(['2a2b20df-89e7-4b2c-9060-f136ff94be73'])
       }
    })
  }

  async update(id: string, updateGameplayDto: UpdateGameplayDto) {
    const originalGameplay = await this.gameplaysRepository.findOne({ where: { uuid: id }});
    const updatedGameplay = await this.gameplaysRepository.merge(originalGameplay, updateGameplayDto)
    
    try {
      return await this.gameplaysRepository.save(updatedGameplay)
    } catch (error) {
      console.error(error)
      const errorName = 'Error updating gameplay'

      const FK_VIOLATION = 23503
      if (error?.code == FK_VIOLATION) {
        throw new BadRequestException(errorName)
      }

      throw new InternalServerErrorException(errorName)
    }
  }

  async remove(id: string) {
    return await this.gameplaysRepository.softDelete({ uuid: id })
  }
}
