import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { SportGameModule } from './sport-game/sport-game.module';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { TasksService } from './tasks/tasks.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { TeamModule } from './team/team.module';
import { ChallengeModule } from './challenge/challenge.module';
import { SportModule } from './sport/sport.module';
import { MatchModule } from './match/match.module';
import { ResultModule } from './result/result.module';
import { NotificationModule } from './notification/notification.module';
import { AdminModule } from './admin/admin.module';
import { RankingModule } from './ranking/ranking.module';
import { GameModule } from './game/game.module';
import { PlayerAdModule } from './player-ad/player-ad.module';
import { ConversationModule } from './conversation/conversation.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),
    PrismaModule,
    SportGameModule,
    AuthModule,
    UserModule,
    TeamModule,
    ChallengeModule,
    SportModule,
    MatchModule,
    ResultModule,
    NotificationModule,
    AdminModule,
    RankingModule,
    GameModule,
    PlayerAdModule,
    ConversationModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    TasksService,
  ],
})
export class AppModule { }
