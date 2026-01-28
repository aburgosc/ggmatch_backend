import { PrismaService } from '../prisma/prisma.service';
export declare class GameService {
    private prisma;
    constructor(prisma: PrismaService);
    startGame(userId: string): Promise<{
        sessionId: string;
    }>;
    submitScore(userId: string, sessionId: string, score: number): Promise<{
        success: boolean;
        message: string;
    }>;
    getLeaderboard(): Promise<({
        user: {
            alias: string;
        };
    } & {
        id: string;
        userId: string;
        playedAt: Date;
        score: number;
    })[]>;
    getMyBest(userId: string): Promise<{
        id: string;
        userId: string;
        playedAt: Date;
        score: number;
    } | null>;
}
