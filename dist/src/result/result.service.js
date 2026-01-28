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
exports.ResultService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const notification_service_1 = require("../notification/notification.service");
const ranking_service_1 = require("../ranking/ranking.service");
let ResultService = class ResultService {
    prisma;
    notificationService;
    rankingService;
    constructor(prisma, notificationService, rankingService) {
        this.prisma = prisma;
        this.notificationService = notificationService;
        this.rankingService = rankingService;
    }
    async create(createResultDto, userId) {
        const { matchId, reporterTeamId, score } = createResultDto;
        const match = await this.prisma.match.findUnique({
            where: { id: matchId },
            include: {
                challenge: true,
                results: true,
            },
        });
        if (!match) {
            throw new common_1.NotFoundException('Match not found');
        }
        if (match.challenge.challengerTeamId !== reporterTeamId && match.challenge.targetTeamId !== reporterTeamId) {
            throw new common_1.ForbiddenException('Your team is not part of this match');
        }
        const member = await this.prisma.teamMember.findFirst({
            where: {
                teamId: reporterTeamId,
                userId: userId,
                role: client_1.TeamRole.CAPTAIN,
            },
        });
        if (!member) {
            throw new common_1.ForbiddenException('Only the team captain can report results');
        }
        const existingResult = match.results.find(r => r.reporterTeamId === reporterTeamId);
        if (existingResult) {
            throw new common_1.BadRequestException('Your team has already reported the result');
        }
        const result = await this.prisma.result.create({
            data: {
                matchId,
                reporterTeamId,
                score,
                evidenceUrl: createResultDto.evidenceUrl,
            },
        });
        const otherTeamId = match.challenge.challengerTeamId === reporterTeamId
            ? match.challenge.targetTeamId
            : match.challenge.challengerTeamId;
        if (otherTeamId) {
            const otherCaptain = await this.prisma.teamMember.findFirst({
                where: { teamId: otherTeamId, role: client_1.TeamRole.CAPTAIN },
                include: { user: true, team: true },
            });
            if (otherCaptain) {
                const reporterTeam = await this.prisma.team.findUnique({ where: { id: reporterTeamId } });
                await this.notificationService.notifyScoreReported(otherCaptain.user.email, reporterTeam?.name || 'El rival', score);
            }
        }
        const otherResult = match.results.find(r => r.reporterTeamId !== reporterTeamId);
        if (otherResult) {
            if (otherResult.score === score) {
                await this.prisma.result.updateMany({
                    where: { matchId },
                    data: { status: client_1.MatchResultStatus.VERIFIED },
                });
                await this.prisma.challenge.update({
                    where: { id: match.challengeId },
                    data: { status: 'COMPLETED' },
                });
                await this.rankingService.updateStatsAfterMatch(matchId);
                const participants = await this.prisma.teamMember.findMany({
                    where: {
                        teamId: { in: [match.challenge.challengerTeamId, match.challenge.targetTeamId] },
                    },
                });
                await this.prisma.reputationEvent.createMany({
                    data: participants.map((p) => ({
                        userId: p.userId,
                        type: 'FAIR_PLAY',
                        score: 1,
                    })),
                });
            }
            else {
                await this.prisma.result.updateMany({
                    where: { matchId },
                    data: { status: client_1.MatchResultStatus.DISPUTED },
                });
            }
        }
        return result;
    }
    findAll() {
        return this.prisma.result.findMany({
            include: {
                match: {
                    include: {
                        challenge: {
                            include: {
                                challengerTeam: true,
                                targetTeam: true,
                                sportGame: true,
                            }
                        }
                    }
                }
            }
        });
    }
    findOne(id) {
        return this.prisma.result.findUnique({
            where: { id },
        });
    }
    update(id, updateResultDto) {
        return this.prisma.result.update({
            where: { id },
            data: updateResultDto,
        });
    }
    remove(id) {
        return this.prisma.result.delete({
            where: { id },
        });
    }
};
exports.ResultService = ResultService;
exports.ResultService = ResultService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notification_service_1.NotificationService,
        ranking_service_1.RankingService])
], ResultService);
//# sourceMappingURL=result.service.js.map