import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationService } from '../notification/notification.service';
export declare class ChallengeService {
    private prisma;
    private notificationService;
    constructor(prisma: PrismaService, notificationService: NotificationService);
    create(createChallengeDto: CreateChallengeDto, userId: string): Promise<{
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
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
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
    })[]>;
    findOpenChallenges(): Promise<({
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
    })[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__ChallengeClient<({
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
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    applyToChallenge(id: string, targetTeamId: string, userId: string): Promise<{
        match: {
            id: string;
            playedAt: Date | null;
            confirmedAt: Date | null;
            challengeId: string;
        } | null;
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
    }>;
    findPendingChallenges(userId: string): Promise<({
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
    })[]>;
    update(id: string, updateChallengeDto: UpdateChallengeDto, userId: string): Promise<{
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
    }>;
    remove(id: string, userId: string): Promise<{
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
    }>;
    cancel(id: string, userId: string): Promise<{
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
    }>;
    sendMessage(challengeId: string, userId: string, content: string): Promise<{
        user: {
            alias: string;
        };
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        content: string;
        isRead: boolean;
        challengeId: string | null;
        conversationId: string | null;
    }>;
    getMessages(challengeId: string, userId: string): Promise<({
        user: {
            id: string;
            alias: string;
        };
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        content: string;
        isRead: boolean;
        challengeId: string | null;
        conversationId: string | null;
    })[]>;
}
