import { Test, TestingModule } from '@nestjs/testing';
import { GameplaysProducerService } from './gameplays-producer.service';

describe('GameplaysProducerService', () => {
  let service: GameplaysProducerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GameplaysProducerService],
    }).compile();

    service = module.get<GameplaysProducerService>(GameplaysProducerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
