import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { PrismaService } from '../prisma/prisma.service';
import { ChallengeStatus, TeamRole } from '@prisma/client';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class ChallengeService {
  constructor(
    private prisma: PrismaService,
    private notificationService: NotificationService,
  ) { }

  async create(createChallengeDto: CreateChallengeDto, userId: string) {
    // Check if user is member of the challenger team
    const member = await this.prisma.teamMember.findFirst({
      where: {
        teamId: createChallengeDto.challengerTeamId,
        userId: userId,
      },
    });

    if (!member) {
      throw new ForbiddenException('You are not a member of the challenger team');
    }

    const challenge = await this.prisma.challenge.create({
      data: {
        ...createChallengeDto,
        status: ChallengeStatus.SENT,
      },
      include: {
        challengerTeam: true,
        targetTeam: true,
        sportGame: true,
      },
    });

    if (challenge.targetTeamId) {
      const captain = await this.prisma.teamMember.findFirst({
        where: { teamId: challenge.targetTeamId, role: TeamRole.CAPTAIN },
        include: { user: true },
      });
      if (captain) {
        await this.notificationService.notifyChallengeSent(
          captain.user.email,
          challenge.challengerTeam.name,
          challenge.sportGame.name,
        );
      }
    }

    return challenge;
  }

  findAll() {
    return this.prisma.challenge.findMany({
      include: {
        challengerTeam: true,
        targetTeam: true,
        sportGame: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOpenChallenges() {
    return this.prisma.challenge.findMany({
      where: {
        targetTeamId: null,
        status: ChallengeStatus.SENT,
      },
      include: {
        challengerTeam: true,
        sportGame: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string) {
    return this.prisma.challenge.findUnique({
      where: { id },
      include: {
        challengerTeam: true,
        targetTeam: true,
        sportGame: true,
      },
    });
  }

  async applyToChallenge(id: string, targetTeamId: string, userId: string) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { id },
    });

    if (!challenge) {
      throw new NotFoundException('Challenge not found');
    }

    if (challenge.status !== ChallengeStatus.SENT) {
      throw new BadRequestException('Challenge is no longer open');
    }

    // Check if user is member of the applying team
    const member = await this.prisma.teamMember.findFirst({
      where: {
        teamId: targetTeamId,
        userId: userId,
      },
    });

    if (!member) {
      throw new ForbiddenException('You are not a member of the applying team');
    }

    if (challenge.challengerTeamId === targetTeamId) {
      throw new BadRequestException('You cannot challenge your own team');
    }

    const updatedChallenge = await this.prisma.challenge.update({
      where: { id },
      data: {
        targetTeamId: targetTeamId,
        status: ChallengeStatus.ACCEPTED,
        match: {
          create: {} // Initialize the match
        }
      },
      include: {
        challengerTeam: true,
        targetTeam: true,
        sportGame: true,
        match: true,
      },
    });

    const captain = await this.prisma.teamMember.findFirst({
      where: { teamId: updatedChallenge.challengerTeamId, role: TeamRole.CAPTAIN },
      include: { user: true },
    });

    if (captain) {
      await this.notificationService.notifyChallengeAccepted(
        captain.user.email,
        updatedChallenge.targetTeam!.name,
        updatedChallenge.sportGame.name,
      );
    }

    return updatedChallenge;
  }

  async findPendingChallenges(userId: string) {
    return this.prisma.challenge.findMany({
      where: {
        targetTeam: {
          members: {
            some: {
              userId,
              role: TeamRole.CAPTAIN,
            },
          },
        },
        status: ChallengeStatus.SENT,
      },
      include: {
        challengerTeam: true,
        targetTeam: true,
        sportGame: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async update(id: string, updateChallengeDto: UpdateChallengeDto, userId: string) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { id },
      include: {
        challengerTeam: { include: { members: true } },
        targetTeam: { include: { members: true } }
      },
    });

    if (!challenge) throw new NotFoundException('Challenge not found');

    const isChallengerCaptain = challenge.challengerTeam.members.some(m => m.userId === userId && m.role === TeamRole.CAPTAIN);
    const isTargetCaptain = challenge.targetTeam?.members.some(m => m.userId === userId && m.role === TeamRole.CAPTAIN);

    if (!isChallengerCaptain && !isTargetCaptain) {
      throw new ForbiddenException('Only captains can update the challenge');
    }

    // Additional logic: only challenger can edit fields before acceptance? 
    // For now, simplify.

    return this.prisma.challenge.update({
      where: { id },
      data: updateChallengeDto,
    });
  }

  async remove(id: string, userId: string) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { id },
      include: { challengerTeam: { include: { members: true } } },
    });

    if (!challenge) throw new NotFoundException('Challenge not found');

    const isChallengerCaptain = challenge.challengerTeam.members.some(m => m.userId === userId && m.role === TeamRole.CAPTAIN);
    if (!isChallengerCaptain) {
      throw new ForbiddenException('Only the challenger captain can cancel the challenge');
    }

    return this.prisma.challenge.delete({
      where: { id },
    });
  }

  async cancel(id: string, userId: string) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { id },
      include: {
        challengerTeam: { include: { members: true } },
        targetTeam: { include: { members: true } },
        match: true,
      },
    });

    if (!challenge) throw new NotFoundException('Challenge not found');

    if (challenge.status !== ChallengeStatus.ACCEPTED) {
      throw new BadRequestException('Solo se pueden cancelar desafíos aceptados (matches). Para borradores, usa eliminar.');
    }

    const isChallengerCaptain = challenge.challengerTeam.members.some(m => m.userId === userId && m.role === TeamRole.CAPTAIN);
    const isTargetCaptain = challenge.targetTeam?.members.some(m => m.userId === userId && m.role === TeamRole.CAPTAIN);

    if (!isChallengerCaptain && !isTargetCaptain) {
      throw new ForbiddenException('Solo los capitanes pueden cancelar el encuentro');
    }

    // Update status to CANCELLED. We keep the match record so it shows in history as cancelled.
    return this.prisma.challenge.update({
      where: { id },
      data: { status: ChallengeStatus.CANCELLED },
    });
  }

  async sendMessage(challengeId: string, userId: string, content: string) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { id: challengeId },
      include: {
        challengerTeam: { include: { members: true } },
        targetTeam: { include: { members: true } },
      }
    });

    if (!challenge) throw new NotFoundException('Challenge not found');

    const isChallengerCaptain = challenge.challengerTeam.members.some(m => m.userId === userId && m.role === TeamRole.CAPTAIN);
    const isTargetCaptain = challenge.targetTeam?.members.some(m => m.userId === userId && m.role === TeamRole.CAPTAIN);

    if (!isChallengerCaptain && !isTargetCaptain) {
      throw new ForbiddenException('Solo los capitanes pueden enviar mensajes');
    }

    return this.prisma.message.create({
      data: {
        challengeId,
        userId,
        content,
      },
      include: {
        user: {
          select: { alias: true }
        }
      }
    });
  }

  async getMessages(challengeId: string, userId: string) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { id: challengeId },
      include: {
        challengerTeam: { include: { members: true } },
        targetTeam: { include: { members: true } },
      }
    });

    if (!challenge) throw new NotFoundException('Challenge not found');

    // Allow members to read? Or just captains? "Mensajería entre capitanes"
    const isChallengerMember = challenge.challengerTeam.members.some(m => m.userId === userId);
    const isTargetMember = challenge.targetTeam?.members.some(m => m.userId === userId);

    if (!isChallengerMember && !isTargetMember) {
      throw new ForbiddenException('No tienes permiso para ver estos mensajes');
    }

    return this.prisma.message.findMany({
      where: { challengeId },
      orderBy: { createdAt: 'asc' },
      include: {
        user: {
          select: { alias: true, id: true }
        }
      }
    });
  }
}
