import { MatchService } from './match.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
export declare class MatchController {
    private readonly matchService;
    constructor(matchService: MatchService);
    create(createMatchDto: CreateMatchDto): string;
    findMy(req: any): Promise<({
        challenge: {
            sportGame: {
                id: string;
                name: string;
                type: import("@prisma/client").$Enums.SportType;
                formats: import("@prisma/client/runtime/client").JsonValue;
                levels: import("@prisma/client/runtime/client").JsonValue;
                platforms: import("@prisma/client/runtime/client").JsonValue | null;
                regions: import("@prisma/client/runtime/client").JsonValue | null;
            };
            challengerTeam: {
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
            };
            targetTeam: ({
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
            }) | null;
        } & {
            id: string;
            location: string | null;
            createdAt: Date;
            updatedAt: Date;
            challengerTeamId: string;
            targetTeamId: string | null;
            sportGameId: string;
            format: string;
            level: string | null;
            scheduledDate: Date | null;
            notes: string | null;
            status: import("@prisma/client").$Enums.ChallengeStatus;
        };
        results: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.MatchResultStatus;
            matchId: string;
            reporterTeamId: string;
            score: string;
            evidenceUrl: string | null;
        }[];
    } & {
        id: string;
        playedAt: Date | null;
        confirmedAt: Date | null;
        challengeId: string;
    })[]>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        playedAt: Date | null;
        confirmedAt: Date | null;
        challengeId: string;
    }[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__MatchClient<({
        challenge: {
            sportGame: {
                id: string;
                name: string;
                type: import("@prisma/client").$Enums.SportType;
                formats: import("@prisma/client/runtime/client").JsonValue;
                levels: import("@prisma/client/runtime/client").JsonValue;
                platforms: import("@prisma/client/runtime/client").JsonValue | null;
                regions: import("@prisma/client/runtime/client").JsonValue | null;
            };
            challengerTeam: {
                members: ({
                    user: {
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
            };
            targetTeam: ({
                members: ({
                    user: {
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
            }) | null;
        } & {
            id: string;
            location: string | null;
            createdAt: Date;
            updatedAt: Date;
            challengerTeamId: string;
            targetTeamId: string | null;
            sportGameId: string;
            format: string;
            level: string | null;
            scheduledDate: Date | null;
            notes: string | null;
            status: import("@prisma/client").$Enums.ChallengeStatus;
        };
        results: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.MatchResultStatus;
            matchId: string;
            reporterTeamId: string;
            score: string;
            evidenceUrl: string | null;
        }[];
    } & {
        id: string;
        playedAt: Date | null;
        confirmedAt: Date | null;
        challengeId: string;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateMatchDto: UpdateMatchDto): import("@prisma/client").Prisma.Prisma__MatchClient<{
        id: string;
        playedAt: Date | null;
        confirmedAt: Date | null;
        challengeId: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__MatchClient<{
        id: string;
        playedAt: Date | null;
        confirmedAt: Date | null;
        challengeId: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
