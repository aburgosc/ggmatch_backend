import { Module } from '@nestjs/common';
import { SportGameService } from './sport-game.service';
import { SportGameController } from './sport-game.controller';

@Module({
  controllers: [SportGameController],
  providers: [SportGameService],
})
export class SportGameModule {}
