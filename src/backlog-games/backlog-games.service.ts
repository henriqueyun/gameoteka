import { Injectable } from '@nestjs/common';
import { CreateBacklogGameDto } from './dto/create-backlog-game.dto';
import { UpdateBacklogGameDto } from './dto/update-backlog-game.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { BacklogGame } from './entities/backlog-game.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BacklogGamesService {

  constructor(@InjectRepository(BacklogGame) private backlogRepository: Repository<BacklogGame>) {}

  async create(createBacklogGameDto: CreateBacklogGameDto) {
    const order = await this.backlogRepository.count({
      where: {
        user: createBacklogGameDto.user
      }
    })

    return await this.backlogRepository.save({...createBacklogGameDto, order})
  }

  async findAll() {
    return await this.backlogRepository.find()
  }

  async findOne(id: string) {
    return await this.backlogRepository.findOne({ where: { uuid: id }})
  }

  async update(id: string, updateBacklogGameDto: UpdateBacklogGameDto) {
    const originalBacklogGame = await this.backlogRepository.findOne({ where: { uuid: id }})
    const updatedBacklogGame = { ...originalBacklogGame, ...updateBacklogGameDto }
    return this.backlogRepository.save(updatedBacklogGame)
  }

  async remove(id: string) {
    return await this.backlogRepository.softDelete(id)
  }
}
