import { isBoolean, IsBoolean, IsEnum, IsIn, IsNotEmpty, IsNumber, isNumber, IsOptional, IsString, IsUUID, Max, Min } from "class-validator"

export class CreateGameplayDto {
    @IsUUID()
    @IsNotEmpty()
    backlogGame: string
    @IsNumber()
    @IsOptional()
    timeSpent?: number
    @IsIn(['playing', 'paused', 'completed' , 'playing with someone'])
    status?: 'playing' | 'paused' | 'completed' | 'playing with someone'
    @IsString()
    @IsOptional()
    party?: string
    @IsString()
    @IsOptional()
    emulator?: string
    @IsString()
    @IsOptional()
    deviceUuid: string
    @IsBoolean()
    @IsOptional()
    hasFullCompletion?: boolean
    @IsBoolean()
    @IsOptional()
    hasPlatinum?: boolean
    @IsString()
    @IsOptional()
    completionRequirement?: string
    @IsNumber()
    @Max(10)
    @Min(1)
    @IsOptional()
    rating?: number
    @IsString()
    @IsOptional()
    additionalInfo?: string
    @IsString()
    @IsNotEmpty()
    user: string
}
