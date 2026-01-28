import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RankingService {
    constructor(private prisma: PrismaService) { }

    async getLeaderboard(sportGameId: string) {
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

    async updateStatsAfterMatch(matchId: string) {
        const match = await this.prisma.match.findUnique({
            where: { id: matchId },
            include: {
                challenge: {
                    include: { sportGame: true },
                },
                results: true,
            },
        });

        if (!match || match.results.length < 2) return;

        // We assume results are verified and identical if this is called for auto-verification
        // or we take the first verified result for the score
        const result = match.results[0];
        const [score1, score2] = result.score.split('-').map((s) => parseInt(s.trim()));

        const team1Id = match.challenge.challengerTeamId;
        const team2Id = match.challenge.targetTeamId!;
        const sportId = match.challenge.sportGameId;

        if (score1 > score2) {
            await this.addWin(team1Id, sportId);
            await this.addLoss(team2Id, sportId);
        } else if (score2 > score1) {
            await this.addWin(team2Id, sportId);
            await this.addLoss(team1Id, sportId);
        } else {
            await this.addDraw(team1Id, sportId);
            await this.addDraw(team2Id, sportId);
        }
    }

    private async addWin(teamId: string, sportGameId: string) {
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

    private async addLoss(teamId: string, sportGameId: string) {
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

    private async addDraw(teamId: string, sportGameId: string) {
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
}
