import { Injectable } from '@nestjs/common';
import { CreateBacklogGameDto } from './dto/create-backlog-game.dto';
import { UpdateBacklogGameDto } from './dto/update-backlog-game.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { BacklogGame } from './entities/backlog-game.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BacklogGamesService {

  constructor(@InjectRepository(BacklogGame) private backlogRepository: Repository<BacklogGame>) {}

  async create(userId: string, createBacklogGameDto: CreateBacklogGameDto) {
    const order = await this.getOrder(userId)
    return await this.backlogRepository.save({ ...createBacklogGameDto, order, userUuid: userId })
  }

  async findAll(userId: string) {
    return await this.backlogRepository.find({ where: { userUuid: userId }})
  }

  async findOne(id: string, userId: string) {
    return await this.backlogRepository.findOne({ where: { uuid: id, userUuid: userId }})
  }

  async update(id: string, updateBacklogGameDto: UpdateBacklogGameDto, userId: string) {
    const originalBacklogGame = await this.backlogRepository.findOne({ where: { uuid: id, userUuid: userId }})
    const updatedBacklogGame = { ...originalBacklogGame, ...updateBacklogGameDto }
    return this.backlogRepository.save(updatedBacklogGame)
  }

  async remove(id: string, userId: string) {
    return await this.backlogRepository.softDelete({ uuid: id, userUuid: userId })
  }

  async getOrder(userId: string) {
    const count = await this.backlogRepository.count({
      where: { userUuid: userId }
    })
    const order = count + 1 
    return order
  }
  
}
