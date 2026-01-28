import { PrismaService } from '../prisma/prisma.service';
import { UpdateConversationDto } from './dto/update-conversation.dto';
export declare class ConversationService {
    private prisma;
    constructor(prisma: PrismaService);
    create(targetUserId: string, currentUserId: string): Promise<{
        participants: ({
            user: {
                id: string;
                alias: string;
            };
        } & {
            id: string;
            userId: string;
            conversationId: string;
            isArchived: boolean;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(userId: string, includeArchived?: boolean): Promise<{
        unreadCount: number;
        otherUser: {
            id: string;
            alias: string;
        } | undefined;
        isArchived: boolean | undefined;
        messages: {
            id: string;
            createdAt: Date;
            userId: string;
            content: string;
            isRead: boolean;
            challengeId: string | null;
            conversationId: string | null;
        }[];
        participants: ({
            user: {
                id: string;
                alias: string;
            };
        } & {
            id: string;
            userId: string;
            conversationId: string;
            isArchived: boolean;
        })[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getUnreadCount(userId: string): Promise<number>;
    markAsRead(conversationId: string, userId: string): Promise<import("@prisma/client").Prisma.BatchPayload>;
    archive(conversationId: string, userId: string, archived: boolean): Promise<{
        id: string;
        userId: string;
        conversationId: string;
        isArchived: boolean;
    }>;
    findOne(id: string, userId: string): Promise<{
        otherUser: {
            id: string;
            alias: string;
        } | undefined;
        isArchived: boolean;
        participants: ({
            user: {
                id: string;
                alias: string;
            };
        } & {
            id: string;
            userId: string;
            conversationId: string;
            isArchived: boolean;
        })[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getMessages(conversationId: string, userId: string): Promise<({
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
    sendMessage(conversationId: string, userId: string, content: string): Promise<{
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
    }>;
    update(id: number, updateConversationDto: UpdateConversationDto): string;
    remove(id: number): string;
}
