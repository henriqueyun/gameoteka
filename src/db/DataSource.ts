// This is for using Migration Generation of TypeORM, eventually should be move for a ConfigService
import dotenv from "dotenv"
import { DataSource } from "typeorm"

dotenv.config(process.env.NODE_ENV == 'production' ? {} : { path: '.env.local'})

const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: +process.env.DB_PORT || 5432,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: ['src/**/entities/*.entity.*','dist/**/entities/*.entity.*',],
    migrations: ['src/db/migrations/*.ts', 'dist/db/migrations/*.ts']
})

export default AppDataSource