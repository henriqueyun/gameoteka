import { PartialType } from '@nestjs/mapped-types';
import { CreateBacklogGameDto } from './create-backlog-game.dto';
import { IsOptional, IsString } from 'class-validator';

export class UpdateBacklogGameDto extends PartialType(CreateBacklogGameDto) {
    @IsOptional()
    @IsString()
    platform?: string
    @IsOptional()
    @IsString()
    priority?: number
    @IsOptional()
    @IsString()
    user?: string
}
