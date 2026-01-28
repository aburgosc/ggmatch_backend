import { Injectable, ConflictException, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { PrismaService } from '../prisma/prisma.service';
import { TeamRole } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TeamService {
  constructor(private prisma: PrismaService) { }

  async create(createTeamDto: CreateTeamDto, userId: string) {
    const existing = await this.prisma.team.findUnique({
      where: { name: createTeamDto.name },
    });

    if (existing) {
      throw new ConflictException('Team name already taken');
    }

    // Generate a simple 6-char invite code
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    return this.prisma.team.create({
      data: {
        name: createTeamDto.name,
        tag: createTeamDto.tag.toUpperCase(),
        region: createTeamDto.region,
        country: createTeamDto.country,
        city: createTeamDto.city,
        description: createTeamDto.description,
        website: createTeamDto.website,
        inviteCode,
        members: {
          create: {
            userId: userId,
            role: TeamRole.CAPTAIN,
          },
        },
      },
      include: {
        members: true,
      },
    });
  }

  async joinTeam(inviteCode: string, userId: string) {
    const team = await this.prisma.team.findUnique({
      where: { inviteCode },
    });

    if (!team) {
      throw new NotFoundException('Team not found with that invite code');
    }

    const existingMember = await this.prisma.teamMember.findFirst({
      where: {
        teamId: team.id,
        userId: userId,
      },
    });

    if (existingMember) {
      throw new BadRequestException('You are already a member of this team');
    }

    return this.prisma.teamMember.create({
      data: {
        teamId: team.id,
        userId: userId,
        role: TeamRole.MEMBER,
      },
    });
  }

  async findMyTeams(userId: string) {
    return this.prisma.team.findMany({
      where: {
        members: {
          some: {
            userId,
          },
        },
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                alias: true,
              },
            },
          },
        },
        sports: true,
      },
    });
  }

  findAll() {
    return this.prisma.team.findMany({
      include: {
        members: true,
        sports: true,
      }
    });
  }

  findOne(id: string) {
    return this.prisma.team.findUnique({
      where: { id },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                alias: true,
                email: true,
              }
            }
          }
        },
        sports: true,
      },
    });
  }

  async updateSports(id: string, userId: string, sportIds: string[]) {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: { members: true },
    });

    if (!team) throw new NotFoundException('Team not found');

    const captain = team.members.find(m => m.userId === userId && m.role === TeamRole.CAPTAIN);
    if (!captain) throw new BadRequestException('Only captains can update sports');

    return this.prisma.team.update({
      where: { id },
      data: {
        sports: {
          set: sportIds.map(id => ({ id })),
        },
      },
      include: { sports: true },
    });
  }

  async update(id: string, updateTeamDto: UpdateTeamDto, userId: string) {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: { members: true },
    });

    if (!team) throw new NotFoundException('Team not found');

    const captain = team.members.find(m => m.userId === userId && m.role === TeamRole.CAPTAIN);
    if (!captain) throw new ForbiddenException('Only captains can update team info');

    // Check if name/tag is taken by another team
    if (updateTeamDto.name || updateTeamDto.tag) {
      const existing = await this.prisma.team.findFirst({
        where: {
          OR: [
            { name: updateTeamDto.name },
            { tag: updateTeamDto.tag?.toUpperCase() }
          ],
          NOT: { id }
        }
      });

      if (existing) {
        throw new ConflictException('Nombre o Tag ya están en uso por otro equipo');
      }
    }

    return this.prisma.team.update({
      where: { id },
      data: {
        ...updateTeamDto,
        tag: updateTeamDto.tag?.toUpperCase()
      },
    });
  }

  async remove(id: string, userId: string) {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: { members: true },
    });

    if (!team) throw new NotFoundException('Team not found');

    const captain = team.members.find(m => m.userId === userId && m.role === TeamRole.CAPTAIN);
    if (!captain) throw new ForbiddenException('Only captains can delete the team');

    return this.prisma.team.delete({
      where: { id },
    });
  }

  async removeMember(teamId: string, memberUserId: string, requesterUserId: string) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      include: { members: true },
    });

    if (!team) throw new NotFoundException('Team not found');

    const captain = team.members.find(m => m.userId === requesterUserId && m.role === TeamRole.CAPTAIN);
    if (!captain) {
      // User can remove themselves, but not others unless they are captain
      if (memberUserId !== requesterUserId) {
        throw new ForbiddenException('Only captains can remove other members');
      }
    }

    // Don't allow captain to leave if they are the last member or without promoting someone else?
    // For now, simplify: if captain leaves, team remains but captain-less (bad) or delete?
    // Let's just allow it for now but warn in UI.

    return this.prisma.teamMember.delete({
      where: {
        userId_teamId: {
          userId: memberUserId,
          teamId: teamId,
        },
      },
    });
  }
}
