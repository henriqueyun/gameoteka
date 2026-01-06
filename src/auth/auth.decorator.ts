import { createParamDecorator, ExecutionContext, InternalServerErrorException } from '@nestjs/common';

export const User = createParamDecorator((property: string, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest()
    const user = request.user

    console.log('hm')
    console.log(property)
    console.log(property in user)

    try {
        if (property && !(property in user)) {
            throw new Error('Invalid user property at decorator')
        }
    } catch (error) {
        console.error(error)
        throw new InternalServerErrorException() // not passing error info
    }

    return property ? user[property] : user
})