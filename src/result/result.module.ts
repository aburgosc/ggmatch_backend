import { Module } from '@nestjs/common';
import { ResultService } from './result.service';
import { ResultController } from './result.controller';
import { NotificationModule } from '../notification/notification.module';
import { RankingModule } from '../ranking/ranking.module';

@Module({
  imports: [NotificationModule, RankingModule],
  controllers: [ResultController],
  providers: [ResultService],
})
export class ResultModule { }
