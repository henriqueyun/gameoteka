import { PartialType } from '@nestjs/mapped-types';
import { CreateGameplayDto } from './create-gameplay.dto';
import { IsBoolean, IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';

export class UpdateGameplayDto extends PartialType(CreateGameplayDto) {
    @IsUUID()
    @IsNotEmpty()
    backlogGame: string
    @IsOptional()
    @IsNumber()
    timeSpent?: number
    @IsOptional()
    @IsIn(['playing', 'paused', 'completed', 'playing with someone'])
    status?: 'playing' | 'paused' | 'completed' | 'playing with someone'
    @IsOptional()
    @IsString()
    party?: string
    @IsOptional()
    @IsString()
    emulator?: string
    @IsString()
    @IsOptional()
    deviceUuid: string
    @IsBoolean()
    @IsOptional()
    hasFullCompletion?: boolean
    @IsOptional()
    @IsBoolean()
    hasPlatinum?: boolean
    @IsString()
    @IsOptional()
    completionRequirement?: string
    @IsNumber()
    @IsOptional()
    @Max(10)
    @Min(1)
    rating?: number
    @IsString()
    @IsOptional()
    additionalInfo?: string
    @IsString()
    user: string
}
