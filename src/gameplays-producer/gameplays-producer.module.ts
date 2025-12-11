import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { GameplaysProducerService } from './gameplays-producer.service';
import { GameplaysProducerController } from './gameplays-producer.controller';

@Module({
    imports: [
        ClientsModule.register([
            {
                name: 'GAMEPLAY_SERVICE',
                transport: Transport.TCP
            }
        ])
    ],
    providers: [GameplaysProducerService],
    controllers: [GameplaysProducerController]
})
export class GameplaysProducerModule {}
