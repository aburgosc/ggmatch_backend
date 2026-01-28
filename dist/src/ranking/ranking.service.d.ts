import { PrismaService } from '../prisma/prisma.service';
export declare class RankingService {
    private prisma;
    constructor(prisma: PrismaService);
    getLeaderboard(sportGameId: string): Promise<({
        team: {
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
    } & {
        id: string;
        teamId: string;
        sportGameId: string;
        points: number;
        wins: number;
        losses: number;
        draws: number;
    })[]>;
    updateStatsAfterMatch(matchId: string): Promise<void>;
    private addWin;
    private addLoss;
    private addDraw;
}
