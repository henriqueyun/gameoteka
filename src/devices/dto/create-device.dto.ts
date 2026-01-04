import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator"

export class CreateDeviceDto {
    @IsString()
    @IsNotEmpty()
    description: string

    @IsBoolean()
    @IsOptional()
    handheld?: boolean

    @IsString()
    @IsOptional()
    nativeSystem?: string
}