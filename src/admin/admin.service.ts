import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MatchResultStatus, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { RankingService } from '../ranking/ranking.service';

@Injectable()
export class AdminService implements OnModuleInit {
    constructor(
        private prisma: PrismaService,
        private rankingService: RankingService,
    ) { }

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
                    role: UserRole.ADMIN,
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
            where: { status: MatchResultStatus.DISPUTED },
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
                    some: { status: MatchResultStatus.DISPUTED },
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

    async resolveMatch(matchId: string, winnerTeamId: string, finalScore: string) {
        const match = await this.prisma.match.findUnique({
            where: { id: matchId },
            include: { results: true },
        });

        if (!match) throw new NotFoundException('Match not found');

        // 1. Update all results to VERIFIED
        await this.prisma.result.updateMany({
            where: { matchId },
            data: {
                status: MatchResultStatus.VERIFIED,
                score: finalScore,
            },
        });

        // 2. Complete the challenge
        await this.prisma.challenge.update({
            where: { id: match.challengeId },
            data: { status: 'COMPLETED' },
        });

        // 3. Update Rankings
        await this.rankingService.updateStatsAfterMatch(matchId);

        return { message: 'Match resolved successfully', matchId, winnerTeamId };
    }
}
