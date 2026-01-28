import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('admin')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
    constructor(private readonly adminService: AdminService) { }

    @Get('stats')
    getStats() {
        return this.adminService.getDashboardStats();
    }

    @Get('disputes')
    getDisputes() {
        return this.adminService.getDisputedMatches();
    }

    @Post('resolve-match')
    resolveMatch(@Body() body: { matchId: string; winnerTeamId: string; finalScore: string }) {
        return this.adminService.resolveMatch(body.matchId, body.winnerTeamId, body.finalScore);
    }
}
