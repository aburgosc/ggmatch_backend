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
exports.ChallengeService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const notification_service_1 = require("../notification/notification.service");
let ChallengeService = class ChallengeService {
    prisma;
    notificationService;
    constructor(prisma, notificationService) {
        this.prisma = prisma;
        this.notificationService = notificationService;
    }
    async create(createChallengeDto, userId) {
        const member = await this.prisma.teamMember.findFirst({
            where: {
                teamId: createChallengeDto.challengerTeamId,
                userId: userId,
            },
        });
        if (!member) {
            throw new common_1.ForbiddenException('You are not a member of the challenger team');
        }
        const challenge = await this.prisma.challenge.create({
            data: {
                ...createChallengeDto,
                status: client_1.ChallengeStatus.SENT,
            },
            include: {
                challengerTeam: true,
                targetTeam: true,
                sportGame: true,
            },
        });
        if (challenge.targetTeamId) {
            const captain = await this.prisma.teamMember.findFirst({
                where: { teamId: challenge.targetTeamId, role: client_1.TeamRole.CAPTAIN },
                include: { user: true },
            });
            if (captain) {
                await this.notificationService.notifyChallengeSent(captain.user.email, challenge.challengerTeam.name, challenge.sportGame.name);
            }
        }
        return challenge;
    }
    findAll() {
        return this.prisma.challenge.findMany({
            include: {
                challengerTeam: true,
                targetTeam: true,
                sportGame: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }
    async findOpenChallenges() {
        return this.prisma.challenge.findMany({
            where: {
                targetTeamId: null,
                status: client_1.ChallengeStatus.SENT,
            },
            include: {
                challengerTeam: true,
                sportGame: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }
    findOne(id) {
        return this.prisma.challenge.findUnique({
            where: { id },
            include: {
                challengerTeam: true,
                targetTeam: true,
                sportGame: true,
            },
        });
    }
    async applyToChallenge(id, targetTeamId, userId) {
        const challenge = await this.prisma.challenge.findUnique({
            where: { id },
        });
        if (!challenge) {
            throw new common_1.NotFoundException('Challenge not found');
        }
        if (challenge.status !== client_1.ChallengeStatus.SENT) {
            throw new common_1.BadRequestException('Challenge is no longer open');
        }
        const member = await this.prisma.teamMember.findFirst({
            where: {
                teamId: targetTeamId,
                userId: userId,
            },
        });
        if (!member) {
            throw new common_1.ForbiddenException('You are not a member of the applying team');
        }
        if (challenge.challengerTeamId === targetTeamId) {
            throw new common_1.BadRequestException('You cannot challenge your own team');
        }
        const updatedChallenge = await this.prisma.challenge.update({
            where: { id },
            data: {
                targetTeamId: targetTeamId,
                status: client_1.ChallengeStatus.ACCEPTED,
                match: {
                    create: {}
                }
            },
            include: {
                challengerTeam: true,
                targetTeam: true,
                sportGame: true,
                match: true,
            },
        });
        const captain = await this.prisma.teamMember.findFirst({
            where: { teamId: updatedChallenge.challengerTeamId, role: client_1.TeamRole.CAPTAIN },
            include: { user: true },
        });
        if (captain) {
            await this.notificationService.notifyChallengeAccepted(captain.user.email, updatedChallenge.targetTeam.name, updatedChallenge.sportGame.name);
        }
        return updatedChallenge;
    }
    async findPendingChallenges(userId) {
        return this.prisma.challenge.findMany({
            where: {
                targetTeam: {
                    members: {
                        some: {
                            userId,
                            role: client_1.TeamRole.CAPTAIN,
                        },
                    },
                },
                status: client_1.ChallengeStatus.SENT,
            },
            include: {
                challengerTeam: true,
                targetTeam: true,
                sportGame: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }
    async update(id, updateChallengeDto, userId) {
        const challenge = await this.prisma.challenge.findUnique({
            where: { id },
            include: {
                challengerTeam: { include: { members: true } },
                targetTeam: { include: { members: true } }
            },
        });
        if (!challenge)
            throw new common_1.NotFoundException('Challenge not found');
        const isChallengerCaptain = challenge.challengerTeam.members.some(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        const isTargetCaptain = challenge.targetTeam?.members.some(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        if (!isChallengerCaptain && !isTargetCaptain) {
            throw new common_1.ForbiddenException('Only captains can update the challenge');
        }
        return this.prisma.challenge.update({
            where: { id },
            data: updateChallengeDto,
        });
    }
    async remove(id, userId) {
        const challenge = await this.prisma.challenge.findUnique({
            where: { id },
            include: { challengerTeam: { include: { members: true } } },
        });
        if (!challenge)
            throw new common_1.NotFoundException('Challenge not found');
        const isChallengerCaptain = challenge.challengerTeam.members.some(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        if (!isChallengerCaptain) {
            throw new common_1.ForbiddenException('Only the challenger captain can cancel the challenge');
        }
        return this.prisma.challenge.delete({
            where: { id },
        });
    }
    async cancel(id, userId) {
        const challenge = await this.prisma.challenge.findUnique({
            where: { id },
            include: {
                challengerTeam: { include: { members: true } },
                targetTeam: { include: { members: true } },
                match: true,
            },
        });
        if (!challenge)
            throw new common_1.NotFoundException('Challenge not found');
        if (challenge.status !== client_1.ChallengeStatus.ACCEPTED) {
            throw new common_1.BadRequestException('Solo se pueden cancelar desafíos aceptados (matches). Para borradores, usa eliminar.');
        }
        const isChallengerCaptain = challenge.challengerTeam.members.some(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        const isTargetCaptain = challenge.targetTeam?.members.some(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        if (!isChallengerCaptain && !isTargetCaptain) {
            throw new common_1.ForbiddenException('Solo los capitanes pueden cancelar el encuentro');
        }
        return this.prisma.challenge.update({
            where: { id },
            data: { status: client_1.ChallengeStatus.CANCELLED },
        });
    }
    async sendMessage(challengeId, userId, content) {
        const challenge = await this.prisma.challenge.findUnique({
            where: { id: challengeId },
            include: {
                challengerTeam: { include: { members: true } },
                targetTeam: { include: { members: true } },
            }
        });
        if (!challenge)
            throw new common_1.NotFoundException('Challenge not found');
        const isChallengerCaptain = challenge.challengerTeam.members.some(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        const isTargetCaptain = challenge.targetTeam?.members.some(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        if (!isChallengerCaptain && !isTargetCaptain) {
            throw new common_1.ForbiddenException('Solo los capitanes pueden enviar mensajes');
        }
        return this.prisma.message.create({
            data: {
                challengeId,
                userId,
                content,
            },
            include: {
                user: {
                    select: { alias: true }
                }
            }
        });
    }
    async getMessages(challengeId, userId) {
        const challenge = await this.prisma.challenge.findUnique({
            where: { id: challengeId },
            include: {
                challengerTeam: { include: { members: true } },
                targetTeam: { include: { members: true } },
            }
        });
        if (!challenge)
            throw new common_1.NotFoundException('Challenge not found');
        const isChallengerMember = challenge.challengerTeam.members.some(m => m.userId === userId);
        const isTargetMember = challenge.targetTeam?.members.some(m => m.userId === userId);
        if (!isChallengerMember && !isTargetMember) {
            throw new common_1.ForbiddenException('No tienes permiso para ver estos mensajes');
        }
        return this.prisma.message.findMany({
            where: { challengeId },
            orderBy: { createdAt: 'asc' },
            include: {
                user: {
                    select: { alias: true, id: true }
                }
            }
        });
    }
};
exports.ChallengeService = ChallengeService;
exports.ChallengeService = ChallengeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notification_service_1.NotificationService])
], ChallengeService);
//# sourceMappingURL=challenge.service.js.map