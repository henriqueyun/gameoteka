import { PartialType } from '@nestjs/mapped-types';
import { CreateGameplayDto } from './create-gameplay.dto';

export class UpdateGameplayDto extends PartialType(CreateGameplayDto) {
    backlogGame: string
    timeSpent?: number
    status?: 'playing' | 'paused' | 'completed' | 'playing with someone'
    party?: string
    emulator?: string
    device?: string
    hasFullCompletion?: boolean
    hasPlatinum?: boolean
    completionRequirement?: string
    rating?: number
    additionalInfo?: string
    user: string
}
