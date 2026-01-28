import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class TeamService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createTeamDto: CreateTeamDto, userId: string): Promise<{
        members: {
            id: string;
            role: import("@prisma/client").$Enums.TeamRole;
            joinedAt: Date;
            userId: string;
            teamId: string;
        }[];
    } & {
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
    }>;
    joinTeam(inviteCode: string, userId: string): Promise<{
        id: string;
        role: import("@prisma/client").$Enums.TeamRole;
        joinedAt: Date;
        userId: string;
        teamId: string;
    }>;
    findMyTeams(userId: string): Promise<({
        members: ({
            user: {
                id: string;
                alias: string;
            };
        } & {
            id: string;
            role: import("@prisma/client").$Enums.TeamRole;
            joinedAt: Date;
            userId: string;
            teamId: string;
        })[];
        sports: {
            id: string;
            name: string;
            type: import("@prisma/client").$Enums.SportType;
            formats: import("@prisma/client/runtime/client").JsonValue;
            levels: import("@prisma/client/runtime/client").JsonValue;
            platforms: import("@prisma/client/runtime/client").JsonValue | null;
            regions: import("@prisma/client/runtime/client").JsonValue | null;
        }[];
    } & {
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
    })[]>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        members: {
            id: string;
            role: import("@prisma/client").$Enums.TeamRole;
            joinedAt: Date;
            userId: string;
            teamId: string;
        }[];
        sports: {
            id: string;
            name: string;
            type: import("@prisma/client").$Enums.SportType;
            formats: import("@prisma/client/runtime/client").JsonValue;
            levels: import("@prisma/client/runtime/client").JsonValue;
            platforms: import("@prisma/client/runtime/client").JsonValue | null;
            regions: import("@prisma/client/runtime/client").JsonValue | null;
        }[];
    } & {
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
    })[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__TeamClient<({
        members: ({
            user: {
                id: string;
                email: string;
                alias: string;
            };
        } & {
            id: string;
            role: import("@prisma/client").$Enums.TeamRole;
            joinedAt: Date;
            userId: string;
            teamId: string;
        })[];
        sports: {
            id: string;
            name: string;
            type: import("@prisma/client").$Enums.SportType;
            formats: import("@prisma/client/runtime/client").JsonValue;
            levels: import("@prisma/client/runtime/client").JsonValue;
            platforms: import("@prisma/client/runtime/client").JsonValue | null;
            regions: import("@prisma/client/runtime/client").JsonValue | null;
        }[];
    } & {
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
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    updateSports(id: string, userId: string, sportIds: string[]): Promise<{
        sports: {
            id: string;
            name: string;
            type: import("@prisma/client").$Enums.SportType;
            formats: import("@prisma/client/runtime/client").JsonValue;
            levels: import("@prisma/client/runtime/client").JsonValue;
            platforms: import("@prisma/client/runtime/client").JsonValue | null;
            regions: import("@prisma/client/runtime/client").JsonValue | null;
        }[];
    } & {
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
    }>;
    update(id: string, updateTeamDto: UpdateTeamDto, userId: string): Promise<{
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
    }>;
    remove(id: string, userId: string): Promise<{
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
    }>;
    removeMember(teamId: string, memberUserId: string, requesterUserId: string): Promise<{
        id: string;
        role: import("@prisma/client").$Enums.TeamRole;
        joinedAt: Date;
        userId: string;
        teamId: string;
    }>;
}
