import { Controller, Get, Query } from '@nestjs/common';
import { RankingService } from './ranking.service';

@Controller('ranking')
export class RankingController {
    constructor(private readonly rankingService: RankingService) { }

    @Get()
    getLeaderboard(@Query('sportId') sportId: string) {
        return this.rankingService.getLeaderboard(sportId);
    }
}
