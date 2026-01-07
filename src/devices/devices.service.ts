import {  Injectable } from '@nestjs/common';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Device } from './entities/device.entity';
import { Repository } from 'typeorm';
import { UserAuthDto } from 'src/auth/dto/user-auth.dto';

@Injectable()
export class DevicesService {
  constructor(@InjectRepository(Device) private deviceRepository: Repository<Device>) {}

  async create(createDeviceDto: CreateDeviceDto, userId: string) {
    return await this.deviceRepository.save({ ...createDeviceDto, userUuid: userId })
  }

  async findAll(userId: string) {
    return await this.deviceRepository.find({ where: { userUuid: userId }})
  }

  async findOne(id: string, userId: string) {
    return await this.deviceRepository.findOne({ where: { uuid: id, userUuid: userId }})
  }

  async update(id: string, updateDeviceDto: UpdateDeviceDto, userId: string) {
    const originalDevice = await this.deviceRepository.findOne({ where: { uuid: id, userUuid: userId }})
    const updatedDevice = { ...originalDevice, ...updateDeviceDto }
    return this.deviceRepository.save(updatedDevice)
  }

  async remove(id: string, userId: string) {
    return await this.deviceRepository.delete({ uuid: id, userUuid: userId })
  }
}
