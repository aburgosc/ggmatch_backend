import { GameService } from './game.service';
export declare class GameController {
    private readonly gameService;
    constructor(gameService: GameService);
    startGame(req: any): Promise<{
        sessionId: string;
    }>;
    submitScore(req: any, body: {
        sessionId: string;
        score: number;
    }): Promise<{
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
    getMyBest(req: any): Promise<{
        id: string;
        userId: string;
        playedAt: Date;
        score: number;
    } | null>;
}
