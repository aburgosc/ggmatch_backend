import { Test, TestingModule } from '@nestjs/testing';
import { PlayerAdController } from './player-ad.controller';
import { PlayerAdService } from './player-ad.service';

describe('PlayerAdController', () => {
  let controller: PlayerAdController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlayerAdController],
      providers: [PlayerAdService],
    }).compile();

    controller = module.get<PlayerAdController>(PlayerAdController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
