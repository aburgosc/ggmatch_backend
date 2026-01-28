import { OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RankingService } from '../ranking/ranking.service';
export declare class AdminService implements OnModuleInit {
    private prisma;
    private rankingService;
    constructor(prisma: PrismaService, rankingService: RankingService);
    onModuleInit(): Promise<void>;
    getDashboardStats(): Promise<{
        usersCount: number;
        teamsCount: number;
        matchesCount: number;
        disputesCount: number;
    }>;
    getDisputedMatches(): Promise<({
        challenge: {
            sportGame: {
                id: string;
                name: string;
                type: import("@prisma/client").$Enums.SportType;
                formats: import("@prisma/client/runtime/client").JsonValue;
                levels: import("@prisma/client/runtime/client").JsonValue;
                platforms: import("@prisma/client/runtime/client").JsonValue | null;
                regions: import("@prisma/client/runtime/client").JsonValue | null;
            };
            challengerTeam: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                tag: string;
                region: string | null;
                description: string | null;
                country: string | null;
                city: string | null;
                website: string | null;
                inviteCode: string | null;
                openToChallenges: boolean;
                logoUrl: string | null;
                bannerUrl: string | null;
                socials: import("@prisma/client/runtime/client").JsonValue | null;
            };
            targetTeam: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                tag: string;
                region: string | null;
                description: string | null;
                country: string | null;
                city: string | null;
                website: string | null;
                inviteCode: string | null;
                openToChallenges: boolean;
                logoUrl: string | null;
                bannerUrl: string | null;
                socials: import("@prisma/client/runtime/client").JsonValue | null;
            } | null;
        } & {
            id: string;
            location: string | null;
            createdAt: Date;
            updatedAt: Date;
            challengerTeamId: string;
            targetTeamId: string | null;
            sportGameId: string;
            format: string;
            level: string | null;
            scheduledDate: Date | null;
            notes: string | null;
            status: import("@prisma/client").$Enums.ChallengeStatus;
        };
        results: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.MatchResultStatus;
            matchId: string;
            reporterTeamId: string;
            score: string;
            evidenceUrl: string | null;
        }[];
    } & {
        id: string;
        playedAt: Date | null;
        confirmedAt: Date | null;
        challengeId: string;
    })[]>;
    resolveMatch(matchId: string, winnerTeamId: string, finalScore: string): Promise<{
        message: string;
        matchId: string;
        winnerTeamId: string;
    }>;
}
