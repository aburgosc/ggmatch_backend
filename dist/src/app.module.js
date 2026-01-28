"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const prisma_module_1 = require("./prisma/prisma.module");
const sport_game_module_1 = require("./sport-game/sport-game.module");
const config_1 = require("@nestjs/config");
const schedule_1 = require("@nestjs/schedule");
const throttler_1 = require("@nestjs/throttler");
const core_1 = require("@nestjs/core");
const tasks_service_1 = require("./tasks/tasks.service");
const auth_module_1 = require("./auth/auth.module");
const user_module_1 = require("./user/user.module");
const team_module_1 = require("./team/team.module");
const challenge_module_1 = require("./challenge/challenge.module");
const sport_module_1 = require("./sport/sport.module");
const match_module_1 = require("./match/match.module");
const result_module_1 = require("./result/result.module");
const notification_module_1 = require("./notification/notification.module");
const admin_module_1 = require("./admin/admin.module");
const ranking_module_1 = require("./ranking/ranking.module");
const game_module_1 = require("./game/game.module");
const player_ad_module_1 = require("./player-ad/player-ad.module");
const conversation_module_1 = require("./conversation/conversation.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            schedule_1.ScheduleModule.forRoot(),
            throttler_1.ThrottlerModule.forRoot([{
                    ttl: 60000,
                    limit: 100,
                }]),
            prisma_module_1.PrismaModule,
            sport_game_module_1.SportGameModule,
            auth_module_1.AuthModule,
            user_module_1.UserModule,
            team_module_1.TeamModule,
            challenge_module_1.ChallengeModule,
            sport_module_1.SportModule,
            match_module_1.MatchModule,
            result_module_1.ResultModule,
            notification_module_1.NotificationModule,
            admin_module_1.AdminModule,
            ranking_module_1.RankingModule,
            game_module_1.GameModule,
            player_ad_module_1.PlayerAdModule,
            conversation_module_1.ConversationModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
            tasks_service_1.TasksService,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map