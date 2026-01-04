import { IsOptional, IsString } from "class-validator"

export class CreateBacklogGameDto {
    @IsOptional()
    @IsString()
    platform?: string
    @IsOptional()
    @IsString()
    priority?: number
    @IsOptional()
    @IsString()
    igdb_id: number
    @IsOptional()
    @IsString()
    user?: string
}