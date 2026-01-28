import { ConversationService } from './conversation.service';
import { UpdateConversationDto } from './dto/update-conversation.dto';
export declare class ConversationController {
    private readonly conversationService;
    constructor(conversationService: ConversationService);
    create(body: any, req: any): Promise<{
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
    getUnreadCount(req: any): Promise<number>;
    findAll(req: any, includeArchived?: string): Promise<{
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
    findOne(id: string, req: any): Promise<{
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
    getMessages(id: string, req: any): Promise<({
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
    sendMessage(id: string, body: any, req: any): Promise<{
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
    update(id: string, updateConversationDto: UpdateConversationDto): string;
    markAsRead(id: string, req: any): Promise<import("@prisma/client").Prisma.BatchPayload>;
    archive(id: string, body: any, req: any): Promise<{
        id: string;
        userId: string;
        conversationId: string;
        isArchived: boolean;
    }>;
    remove(id: string): string;
}
