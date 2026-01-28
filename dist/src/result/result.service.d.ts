import { CreateResultDto } from './dto/create-result.dto';
import { UpdateResultDto } from './dto/update-result.dto';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationService } from '../notification/notification.service';
import { RankingService } from '../ranking/ranking.service';
export declare class ResultService {
    private prisma;
    private notificationService;
    private rankingService;
    constructor(prisma: PrismaService, notificationService: NotificationService, rankingService: RankingService);
    create(createResultDto: CreateResultDto, userId: string): Promise<{
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.MatchResultStatus;
        matchId: string;
        reporterTeamId: string;
        score: string;
        evidenceUrl: string | null;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        match: {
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
                targetTeam: {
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
                } | null;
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
        } & {
            id: string;
            playedAt: Date | null;
            confirmedAt: Date | null;
            challengeId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.MatchResultStatus;
        matchId: string;
        reporterTeamId: string;
        score: string;
        evidenceUrl: string | null;
    })[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__ResultClient<{
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.MatchResultStatus;
        matchId: string;
        reporterTeamId: string;
        score: string;
        evidenceUrl: string | null;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateResultDto: UpdateResultDto): import("@prisma/client").Prisma.Prisma__ResultClient<{
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.MatchResultStatus;
        matchId: string;
        reporterTeamId: string;
        score: string;
        evidenceUrl: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__ResultClient<{
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.MatchResultStatus;
        matchId: string;
        reporterTeamId: string;
        score: string;
        evidenceUrl: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
