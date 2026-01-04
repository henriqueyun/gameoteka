import { PartialType } from '@nestjs/mapped-types';
import { CreateDeviceDto } from './create-device.dto';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateDeviceDto extends PartialType(CreateDeviceDto) {
    @IsString()
    description?: string
    @IsBoolean()
    @IsOptional()
    handheld?: boolean
    @IsString()
    @IsOptional()
    nativeSystem?: string
}
