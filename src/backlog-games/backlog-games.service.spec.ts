import { Test, TestingModule } from '@nestjs/testing';
import { BacklogGamesService } from './backlog-games.service';

describe('BacklogGamesService', () => {
  let service: BacklogGamesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BacklogGamesService],
    }).compile();

    service = module.get<BacklogGamesService>(BacklogGamesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
