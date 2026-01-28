"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let TeamService = class TeamService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createTeamDto, userId) {
        const existing = await this.prisma.team.findUnique({
            where: { name: createTeamDto.name },
        });
        if (existing) {
            throw new common_1.ConflictException('Team name already taken');
        }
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
                        role: client_1.TeamRole.CAPTAIN,
                    },
                },
            },
            include: {
                members: true,
            },
        });
    }
    async joinTeam(inviteCode, userId) {
        const team = await this.prisma.team.findUnique({
            where: { inviteCode },
        });
        if (!team) {
            throw new common_1.NotFoundException('Team not found with that invite code');
        }
        const existingMember = await this.prisma.teamMember.findFirst({
            where: {
                teamId: team.id,
                userId: userId,
            },
        });
        if (existingMember) {
            throw new common_1.BadRequestException('You are already a member of this team');
        }
        return this.prisma.teamMember.create({
            data: {
                teamId: team.id,
                userId: userId,
                role: client_1.TeamRole.MEMBER,
            },
        });
    }
    async findMyTeams(userId) {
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
    findOne(id) {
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
    async updateSports(id, userId, sportIds) {
        const team = await this.prisma.team.findUnique({
            where: { id },
            include: { members: true },
        });
        if (!team)
            throw new common_1.NotFoundException('Team not found');
        const captain = team.members.find(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        if (!captain)
            throw new common_1.BadRequestException('Only captains can update sports');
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
    async update(id, updateTeamDto, userId) {
        const team = await this.prisma.team.findUnique({
            where: { id },
            include: { members: true },
        });
        if (!team)
            throw new common_1.NotFoundException('Team not found');
        const captain = team.members.find(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        if (!captain)
            throw new common_1.ForbiddenException('Only captains can update team info');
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
                throw new common_1.ConflictException('Nombre o Tag ya están en uso por otro equipo');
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
    async remove(id, userId) {
        const team = await this.prisma.team.findUnique({
            where: { id },
            include: { members: true },
        });
        if (!team)
            throw new common_1.NotFoundException('Team not found');
        const captain = team.members.find(m => m.userId === userId && m.role === client_1.TeamRole.CAPTAIN);
        if (!captain)
            throw new common_1.ForbiddenException('Only captains can delete the team');
        return this.prisma.team.delete({
            where: { id },
        });
    }
    async removeMember(teamId, memberUserId, requesterUserId) {
        const team = await this.prisma.team.findUnique({
            where: { id: teamId },
            include: { members: true },
        });
        if (!team)
            throw new common_1.NotFoundException('Team not found');
        const captain = team.members.find(m => m.userId === requesterUserId && m.role === client_1.TeamRole.CAPTAIN);
        if (!captain) {
            if (memberUserId !== requesterUserId) {
                throw new common_1.ForbiddenException('Only captains can remove other members');
            }
        }
        return this.prisma.teamMember.delete({
            where: {
                userId_teamId: {
                    userId: memberUserId,
                    teamId: teamId,
                },
            },
        });
    }
};
exports.TeamService = TeamService;
exports.TeamService = TeamService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TeamService);
//# sourceMappingURL=team.service.js.map