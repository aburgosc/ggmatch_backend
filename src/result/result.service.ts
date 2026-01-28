import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateResultDto } from './dto/create-result.dto';
import { UpdateResultDto } from './dto/update-result.dto';
import { PrismaService } from '../prisma/prisma.service';
import { MatchResultStatus, TeamRole } from '@prisma/client';
import { NotificationService } from '../notification/notification.service';
import { RankingService } from '../ranking/ranking.service';

@Injectable()
export class ResultService {
  constructor(
    private prisma: PrismaService,
    private notificationService: NotificationService,
    private rankingService: RankingService,
  ) { }

  async create(createResultDto: CreateResultDto, userId: string) {
    const { matchId, reporterTeamId, score } = createResultDto;

    // 1. Get match and teams involved
    const match = await this.prisma.match.findUnique({
      where: { id: matchId },
      include: {
        challenge: true,
        results: true,
      },
    });

    if (!match) {
      throw new NotFoundException('Match not found');
    }

    // 2. verify if reporterTeamId is part of the match
    if (match.challenge.challengerTeamId !== reporterTeamId && match.challenge.targetTeamId !== reporterTeamId) {
      throw new ForbiddenException('Your team is not part of this match');
    }

    // 3. Verify if user is captain of the reporter team
    const member = await this.prisma.teamMember.findFirst({
      where: {
        teamId: reporterTeamId,
        userId: userId,
        role: TeamRole.CAPTAIN,
      },
    });

    if (!member) {
      throw new ForbiddenException('Only the team captain can report results');
    }

    // 4. Check if team already reported
    const existingResult = match.results.find(r => r.reporterTeamId === reporterTeamId);
    if (existingResult) {
      throw new BadRequestException('Your team has already reported the result');
    }

    // 5. Create the result
    const result = await this.prisma.result.create({
      data: {
        matchId,
        reporterTeamId,
        score,
        evidenceUrl: createResultDto.evidenceUrl,
      },
    });

    // Notify the other team's captain
    const otherTeamId = match.challenge.challengerTeamId === reporterTeamId
      ? match.challenge.targetTeamId
      : match.challenge.challengerTeamId;

    if (otherTeamId) {
      const otherCaptain = await this.prisma.teamMember.findFirst({
        where: { teamId: otherTeamId, role: TeamRole.CAPTAIN },
        include: { user: true, team: true },
      });
      if (otherCaptain) {
        const reporterTeam = await this.prisma.team.findUnique({ where: { id: reporterTeamId } });
        await this.notificationService.notifyScoreReported(
          otherCaptain.user.email,
          reporterTeam?.name || 'El rival',
          score,
        );
      }
    }

    // 6. Check for auto-verification
    const otherResult = match.results.find(r => r.reporterTeamId !== reporterTeamId);
    if (otherResult) {
      if (otherResult.score === score) {
        // MATCH! Verify both
        await this.prisma.result.updateMany({
          where: { matchId },
          data: { status: MatchResultStatus.VERIFIED },
        });

        // Update challenge status
        await this.prisma.challenge.update({
          where: { id: match.challengeId },
          data: { status: 'COMPLETED' },
        });

        // 6.5 Update Rankings
        await this.rankingService.updateStatsAfterMatch(matchId);

        // 7. Reputation logic: participants get +1 fair play
        const participants = await this.prisma.teamMember.findMany({
          where: {
            teamId: { in: [match.challenge.challengerTeamId, match.challenge.targetTeamId!] },
          },
        });

        await this.prisma.reputationEvent.createMany({
          data: participants.map((p) => ({
            userId: p.userId,
            type: 'FAIR_PLAY',
            score: 1,
          })),
        });
      } else {
        // DISPUTE!
        await this.prisma.result.updateMany({
          where: { matchId },
          data: { status: MatchResultStatus.DISPUTED },
        });
      }
    }

    return result;
  }

  findAll() {
    return this.prisma.result.findMany({
      include: {
        match: {
          include: {
            challenge: {
              include: {
                challengerTeam: true,
                targetTeam: true,
                sportGame: true,
              }
            }
          }
        }
      }
    });
  }

  findOne(id: string) {
    return this.prisma.result.findUnique({
      where: { id },
    });
  }

  update(id: string, updateResultDto: UpdateResultDto) {
    return this.prisma.result.update({
      where: { id },
      data: updateResultDto,
    });
  }

  remove(id: string) {
    return this.prisma.result.delete({
      where: { id },
    });
  }
}
