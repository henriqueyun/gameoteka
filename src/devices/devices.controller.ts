import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { User } from 'src/auth/auth.decorator';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('devices')
@UseGuards(AuthGuard)
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @Post()
  create(@User('uuid') userId: string, @Body() createDeviceDto: CreateDeviceDto) {
    return this.devicesService.create(createDeviceDto, userId);
  }

  @Get()
  findAll(@User('uuid') userId: string) {
    return this.devicesService.findAll(userId);
  }

  @Get(':id')
  findOne(@User('uuid') userId: string, @Param('id') id: string) {
    return this.devicesService.findOne(id, userId);
  }

  @Patch(':id')
  update(@User('uuid') userId: string, @Param('id') id: string, @Body() updateDeviceDto: UpdateDeviceDto) {
    return this.devicesService.update(id, updateDeviceDto, userId);
  }

  @Delete(':id')
  remove(@User('uuid') userId: string, @Param('id') id: string) {
    return this.devicesService.remove(id, userId);
  }
}
