import { Test, TestingModule } from '@nestjs/testing';
import { GameplaysProducerController } from './gameplays-producer.controller';

describe('GameplaysProducerController', () => {
  let controller: GameplaysProducerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GameplaysProducerController],
    }).compile();

    controller = module.get<GameplaysProducerController>(GameplaysProducerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
