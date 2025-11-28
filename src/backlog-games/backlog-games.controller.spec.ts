import { Test, TestingModule } from '@nestjs/testing';
import { BacklogGamesController } from './backlog-games.controller';
import { BacklogGamesService } from './backlog-games.service';

describe('BacklogGamesController', () => {
  let controller: BacklogGamesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BacklogGamesController],
      providers: [BacklogGamesService],
    }).compile();

    controller = module.get<BacklogGamesController>(BacklogGamesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
