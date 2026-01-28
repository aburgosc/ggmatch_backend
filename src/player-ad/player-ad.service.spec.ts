import { Test, TestingModule } from '@nestjs/testing';
import { PlayerAdService } from './player-ad.service';

describe('PlayerAdService', () => {
  let service: PlayerAdService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlayerAdService],
    }).compile();

    service = module.get<PlayerAdService>(PlayerAdService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
