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
exports.GameService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GameService = class GameService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async startGame(userId) {
        const session = await this.prisma.gameSession.create({
            data: {
                userId: userId || null,
                startedAt: new Date(),
            },
        });
        return { sessionId: session.id };
    }
    async submitScore(userId, sessionId, score) {
        const session = await this.prisma.gameSession.findUnique({
            where: { id: sessionId },
        });
        if (!session) {
            throw new common_1.BadRequestException('Sesión inválida');
        }
        if (session.used) {
            throw new common_1.BadRequestException('Esta sesión ya fue utilizada');
        }
        if (session.userId && session.userId !== userId) {
            throw new common_1.BadRequestException('La sesión no corresponde al usuario');
        }
        const now = new Date();
        const durationSeconds = (now.getTime() - session.startedAt.getTime()) / 1000;
        const maxPossibleScore = Math.ceil(durationSeconds * 2000) + 5000;
        if (score > maxPossibleScore) {
            console.warn(`[ANTI-CHEAT] User ${userId} flagged. Score: ${score}, Duration: ${durationSeconds}s. Max Possible: ${maxPossibleScore}`);
            await this.prisma.gameSession.update({
                where: { id: sessionId },
                data: { used: true },
            });
            throw new common_1.BadRequestException('Puntuación anómala detectada. Resultado rechazado.');
        }
        await this.prisma.$transaction([
            this.prisma.aimHeroScore.create({
                data: {
                    userId,
                    score,
                },
            }),
            this.prisma.gameSession.update({
                where: { id: sessionId },
                data: { used: true },
            }),
        ]);
        return { success: true, message: 'Puntuación guardada' };
    }
    async getLeaderboard() {
        return this.prisma.aimHeroScore.findMany({
            take: 10,
            orderBy: {
                score: 'desc',
            },
            include: {
                user: {
                    select: {
                        alias: true,
                    },
                },
            },
        });
    }
    async getMyBest(userId) {
        return this.prisma.aimHeroScore.findFirst({
            where: { userId },
            orderBy: { score: 'desc' },
        });
    }
};
exports.GameService = GameService;
exports.GameService = GameService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GameService);
//# sourceMappingURL=game.service.js.map