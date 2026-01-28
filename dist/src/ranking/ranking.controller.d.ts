import { RankingService } from './ranking.service';
export declare class RankingController {
    private readonly rankingService;
    constructor(rankingService: RankingService);
    getLeaderboard(sportId: string): Promise<({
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
}
