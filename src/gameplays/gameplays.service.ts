import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateGameplayDto } from './dto/create-gameplay.dto';
import { UpdateGameplayDto } from './dto/update-gameplay.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Gameplay } from './entities/gameplay.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class GameplaysService {
  constructor(@InjectRepository(Gameplay) private gameplaysRepository: Repository<Gameplay>) {}

  async create(createGameplayDto: CreateGameplayDto, userId: string) {
    const count = await this.gameplaysRepository.count({
      where: {
        userUuid: userId
      }
    })

    const order = count + 1
    try {
      return await this.gameplaysRepository.save({ ...createGameplayDto, order, userUuid: userId })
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

  async findAll(userId: string) {

    return await this.gameplaysRepository.find({
       relations: ['backlogGame', 'device'],
       where: { userUuid: userId }
    })
  }

  async update(id: string, updateGameplayDto: UpdateGameplayDto, userId: string) {
    const originalGameplay = await this.gameplaysRepository.findOne({ where: { uuid: id }});
    const updatedGameplay = await this.gameplaysRepository.merge(originalGameplay, { ...updateGameplayDto, userUuid: userId })
    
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

  async remove(id: string, userId: string) {
    return await this.gameplaysRepository.delete({ uuid: id, userUuid: userId })
  }
}
