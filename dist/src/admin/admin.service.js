"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const ranking_service_1 = require("../ranking/ranking.service");
let AdminService = class AdminService {
    prisma;
    rankingService;
    constructor(prisma, rankingService) {
        this.prisma = prisma;
        this.rankingService = rankingService;
    }
    async onModuleInit() {
        const adminEmail = 'admin@alzatuvoz.cl';
        const existing = await this.prisma.user.findUnique({
            where: { email: adminEmail },
        });
        if (!existing) {
            const hashedPassword = await bcrypt.hash('admin-password-2026', 10);
            await this.prisma.user.create({
                data: {
                    email: adminEmail,
                    alias: 'Admin',
                    password: hashedPassword,
                    role: client_1.UserRole.ADMIN,
                },
            });
            console.log('[ADMIN] Superuser created: admin@alzatuvoz.cl');
        }
    }
    async getDashboardStats() {
        const usersCount = await this.prisma.user.count();
        const teamsCount = await this.prisma.team.count();
        const matchesCount = await this.prisma.match.count();
        const disputesCount = await this.prisma.result.count({
            where: { status: client_1.MatchResultStatus.DISPUTED },
        });
        return {
            usersCount,
            teamsCount,
            matchesCount,
            disputesCount,
        };
    }
    async getDisputedMatches() {
        return this.prisma.match.findMany({
            where: {
                results: {
                    some: { status: client_1.MatchResultStatus.DISPUTED },
                },
            },
            include: {
                challenge: {
                    include: {
                        challengerTeam: true,
                        targetTeam: true,
                        sportGame: true,
                    },
                },
                results: true,
            },
        });
    }
    async resolveMatch(matchId, winnerTeamId, finalScore) {
        const match = await this.prisma.match.findUnique({
            where: { id: matchId },
            include: { results: true },
        });
        if (!match)
            throw new common_1.NotFoundException('Match not found');
        await this.prisma.result.updateMany({
            where: { matchId },
            data: {
                status: client_1.MatchResultStatus.VERIFIED,
                score: finalScore,
            },
        });
        await this.prisma.challenge.update({
            where: { id: match.challengeId },
            data: { status: 'COMPLETED' },
        });
        await this.rankingService.updateStatsAfterMatch(matchId);
        return { message: 'Match resolved successfully', matchId, winnerTeamId };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        ranking_service_1.RankingService])
], AdminService);
//# sourceMappingURL=admin.service.js.map