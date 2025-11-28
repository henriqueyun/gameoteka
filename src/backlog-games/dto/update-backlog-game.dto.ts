import { PartialType } from '@nestjs/mapped-types';
import { CreateBacklogGameDto } from './create-backlog-game.dto';

export class UpdateBacklogGameDto extends PartialType(CreateBacklogGameDto) {
    platform?: string
    priority?: number
    user?: string
}
