import { IsEmail, IsNotEmpty } from "class-validator"

export class UserAuthDto {
    @IsEmail()
    email: string
    @IsNotEmpty()
    password: string
}