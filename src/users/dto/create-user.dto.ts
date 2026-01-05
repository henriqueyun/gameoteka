import { IsEmail, IsOptional, IsString, IsStrongPassword, isStrongPassword } from "class-validator"

export class CreateUserDto {
    @IsString()
    @IsOptional()
    fullName: string
    @IsString()
    username: string
    @IsEmail()
    email: string
    @IsStrongPassword()
    password: string
}