import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GamesModule } from './games/games.module';
import { GamesService } from './games/games.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BacklogGamesModule } from './backlog-games/backlog-games.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { DevicesModule } from './devices/devices.module';
import { DevicesService } from './devices/devices.service';
import { GameplaysModule } from './gameplays/gameplays.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
                                                              
@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env.local' }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USER'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),  
        entities: [
          // "src/**/entities/*.entity{.ts,.js}",
          "dist/**/entities/*.entity{.ts,.js}",
        ],
        synchronize: false,
      }),
      dataSourceFactory: async (options) => {
        const dataSource = await new DataSource(options).initialize();
        return dataSource;
      },
    }),
    GamesModule,
    BacklogGamesModule,
    DevicesModule,
    GameplaysModule,
    AuthModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService, GamesService, DevicesService],

})
export class AppModule {}
