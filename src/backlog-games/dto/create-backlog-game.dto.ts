import { IsNumber, IsOptional, IsString } from "class-validator"

export class CreateBacklogGameDto {
    @IsOptional()
    @IsNumber()
    igdb_id?: number

    @IsOptional()
    @IsString()
    platform?: string

    @IsOptional()
    @IsString()
    game?: string

    @IsOptional()
    @IsNumber()
    priority?: number

    @IsOptional()
    @IsNumber()
    order?: number

    @IsOptional()
    @IsString()
    genre?: string

    @IsOptional()
    @IsString()
    subGenre?: string

    @IsOptional()
    @IsString()
    howLongToBeat?: string

    @IsOptional()
    @IsString()
    players?: string
}