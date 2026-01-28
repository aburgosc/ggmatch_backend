import { TeamService } from './team.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
export declare class TeamController {
    private readonly teamService;
    constructor(teamService: TeamService);
    create(createTeamDto: CreateTeamDto, req: any): Promise<{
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
    findMyTeams(req: any): Promise<({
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
    updateSports(id: string, sportIds: string[], req: any): Promise<{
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
    joinTeam(inviteCode: string, req: any): Promise<{
        id: string;
        role: import("@prisma/client").$Enums.TeamRole;
        joinedAt: Date;
        userId: string;
        teamId: string;
    }>;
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
    update(id: string, updateTeamDto: UpdateTeamDto, req: any): Promise<{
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
    remove(id: string, req: any): Promise<{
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
    removeMember(teamId: string, memberUserId: string, req: any): Promise<{
        id: string;
        role: import("@prisma/client").$Enums.TeamRole;
        joinedAt: Date;
        userId: string;
        teamId: string;
    }>;
}
