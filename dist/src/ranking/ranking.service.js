"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RankingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let RankingService = class RankingService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getLeaderboard(sportGameId) {
        return this.prisma.teamSportStats.findMany({
            where: { sportGameId },
            include: {
                team: true,
            },
            orderBy: {
                points: 'desc',
            },
            take: 50,
        });
    }
    async updateStatsAfterMatch(matchId) {
        const match = await this.prisma.match.findUnique({
            where: { id: matchId },
            include: {
                challenge: {
                    include: { sportGame: true },
                },
                results: true,
            },
        });
        if (!match || match.results.length < 2)
            return;
        const result = match.results[0];
        const [score1, score2] = result.score.split('-').map((s) => parseInt(s.trim()));
        const team1Id = match.challenge.challengerTeamId;
        const team2Id = match.challenge.targetTeamId;
        const sportId = match.challenge.sportGameId;
        if (score1 > score2) {
            await this.addWin(team1Id, sportId);
            await this.addLoss(team2Id, sportId);
        }
        else if (score2 > score1) {
            await this.addWin(team2Id, sportId);
            await this.addLoss(team1Id, sportId);
        }
        else {
            await this.addDraw(team1Id, sportId);
            await this.addDraw(team2Id, sportId);
        }
    }
    async addWin(teamId, sportGameId) {
        await this.prisma.teamSportStats.upsert({
            where: { teamId_sportGameId: { teamId, sportGameId } },
            update: {
                wins: { increment: 1 },
                points: { increment: 3 },
            },
            create: {
                teamId,
                sportGameId,
                wins: 1,
                points: 3,
            },
        });
    }
    async addLoss(teamId, sportGameId) {
        await this.prisma.teamSportStats.upsert({
            where: { teamId_sportGameId: { teamId, sportGameId } },
            update: {
                losses: { increment: 1 },
            },
            create: {
                teamId,
                sportGameId,
                losses: 1,
                points: 0,
            },
        });
    }
    async addDraw(teamId, sportGameId) {
        await this.prisma.teamSportStats.upsert({
            where: { teamId_sportGameId: { teamId, sportGameId } },
            update: {
                draws: { increment: 1 },
                points: { increment: 1 },
            },
            create: {
                teamId,
                sportGameId,
                draws: 1,
                points: 1,
            },
        });
    }
};
exports.RankingService = RankingService;
exports.RankingService = RankingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RankingService);
//# sourceMappingURL=ranking.service.js.map