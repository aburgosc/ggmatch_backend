import { Module } from '@nestjs/common';
import { PlayerAdService } from './player-ad.service';
import { PlayerAdController } from './player-ad.controller';

@Module({
  controllers: [PlayerAdController],
  providers: [PlayerAdService],
})
export class PlayerAdModule {}
