import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { GameService } from './game.service';
import { AuthGuard } from '@nestjs/passport';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';

@Controller('aim-hero')
export class GameController {
    constructor(private readonly gameService: GameService) { }

    @UseGuards(OptionalJwtAuthGuard)
    @Post('start')
    async startGame(@Request() req) {
        // req.user will be populated if token is valid, otherwise null/undefined
        const userId = req.user?.id || null;
        return this.gameService.startGame(userId);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('submit')
    async submitScore(@Request() req, @Body() body: { sessionId: string; score: number }) {
        return this.gameService.submitScore(req.user.id, body.sessionId, body.score);
    }

    @Get('leaderboard')
    async getLeaderboard() {
        return this.gameService.getLeaderboard();
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('my-best')
    async getMyBest(@Request() req) {
        return this.gameService.getMyBest(req.user.id);
    }
}
