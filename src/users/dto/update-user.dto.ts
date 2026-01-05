import { PartialType } from "@nestjs/mapped-types";
import { CreateUserDto } from "./create-user.dto";
import { IsOptional, IsString, IsUUID } from "class-validator";
import { Exclude } from "class-transformer";

export class UpdateUserDto extends PartialType(CreateUserDto) {
        @Exclude()
        uuid: string
        @IsString()
        @IsOptional()
        fullName?: string
        @IsString()
        @IsOptional()
        username?: string
        @Exclude()
        email?: string
        @IsString()
        @IsOptional()
        password?: string
}