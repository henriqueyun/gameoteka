import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import bcrypt from 'bcrypt'
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private usersRepository: Repository<User>) {}

    async create(createUserDto: CreateUserDto) {
        try {
            const { password, ...publicUser } = createUserDto
            const SALT_OR_ROUNDS = 10
            const hash = await bcrypt.hash(password, SALT_OR_ROUNDS)
            const user = await this.usersRepository.save({ ...publicUser, password: hash })
            return publicUser
        } catch (error) {
            console.error(error)

            const UNIQUE_CONSTRAINT_VIOLATED = 23505

            if (error.code && error.code == UNIQUE_CONSTRAINT_VIOLATED) {
                throw new ConflictException("User already registered")
            }

            throw new InternalServerErrorException("Error creating user")
        }
    }

    async update(id: string, updateUserDto: UpdateUserDto) {
        const { password: newPassword } = updateUserDto
        let hash;

        if (newPassword) {
            const SALT_OR_ROUNDS = 10
            hash = await bcrypt.hash(newPassword, SALT_OR_ROUNDS)
            updateUserDto.password = hash
        }
        
        const originalUser = this.usersRepository.findOne({ where: { uuid: id } })
        const privateUser = await this.usersRepository.save({ ...originalUser, ...updateUserDto })
        const { password , ...publicUser } = privateUser
        return publicUser
    }

    async remove(id: string) {
        return await this.usersRepository.softDelete(id)
    }

    async findOneByEmail(email: string) {
        return this.usersRepository.findOne({ where: { email }})
    }
}
