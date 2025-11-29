import { Inject, Injectable } from '@nestjs/common';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { Repository } from 'typeorm';
import { Device } from './entities/device.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class DevicesService {
  constructor(@InjectRepository(Device) private deviceRepository: Repository<Device>) {}

  async create(createDeviceDto: CreateDeviceDto) {
    return await this.deviceRepository.save(createDeviceDto)
  }

  async findAll() {
    return await this.deviceRepository.find()
  }

  async findOne(id: string) {
    return await this.deviceRepository.findOne({ where: { uuid: id }})
  }

  async update(id: string, updateDeviceDto: UpdateDeviceDto) {
    const originalDevice = await this.deviceRepository.findOne({ where: { uuid: id }})
    const updatedDevice = { ...originalDevice, ...updateDeviceDto }
    return this.deviceRepository.save(updatedDevice)
  }

  async remove(id: string) {
    return await this.deviceRepository.delete(id)
  }
}
