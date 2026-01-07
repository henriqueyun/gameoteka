import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { UserAuthDto } from './dto/user-auth.dto';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../users/dto/create-user.dto';
import bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
    constructor (
        private jwtService: JwtService,
        private usersService: UsersService
    ) {}

    async signIn({ email, password }: UserAuthDto): Promise<{ access_token: string }> {
        const user = await this.usersService.findOneByEmail(email)

        if (!user) {
            throw new UnauthorizedException('Invalid credentials')
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials')
        }

        const payload = { 
            sub: user.uuid,
            uuid: user.uuid,
            email: user.email,
            name: user.fullName
        }

        return { access_token: await this.jwtService.signAsync(payload) }
    }

    async signUp(createUserDto: CreateUserDto) {
        return await this.usersService.create(createUserDto)
    }
}