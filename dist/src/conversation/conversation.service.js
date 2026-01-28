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
exports.ConversationService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ConversationService = class ConversationService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(targetUserId, currentUserId) {
        if (targetUserId === currentUserId)
            throw new common_1.BadRequestException('No puedes hablar contigo mismo');
        const existing = await this.prisma.conversation.findFirst({
            where: {
                AND: [
                    { participants: { some: { userId: currentUserId } } },
                    { participants: { some: { userId: targetUserId } } }
                ]
            },
            include: {
                participants: {
                    include: { user: { select: { id: true, alias: true } } }
                }
            }
        });
        if (existing) {
            return existing;
        }
        return this.prisma.conversation.create({
            data: {
                participants: {
                    create: [
                        { userId: currentUserId },
                        { userId: targetUserId }
                    ]
                }
            },
            include: {
                participants: {
                    include: { user: { select: { id: true, alias: true } } }
                }
            }
        });
    }
    async findAll(userId, includeArchived = false) {
        const conversations = await this.prisma.conversation.findMany({
            where: {
                participants: {
                    some: {
                        userId: userId,
                        isArchived: includeArchived ? undefined : false
                    }
                }
            },
            include: {
                participants: {
                    include: { user: { select: { id: true, alias: true } } }
                },
                messages: {
                    orderBy: { createdAt: 'desc' },
                    take: 1
                }
            },
            orderBy: { updatedAt: 'desc' }
        });
        return Promise.all(conversations.map(async (conv) => {
            const unreadCount = await this.prisma.message.count({
                where: {
                    conversationId: conv.id,
                    userId: { not: userId },
                    isRead: false
                }
            });
            const otherParticipant = conv.participants.find(p => p.userId !== userId);
            const myStatus = conv.participants.find(p => p.userId === userId);
            return {
                ...conv,
                unreadCount,
                otherUser: otherParticipant?.user,
                isArchived: myStatus?.isArchived
            };
        }));
    }
    async getUnreadCount(userId) {
        return this.prisma.message.count({
            where: {
                conversation: {
                    participants: { some: { userId: userId } }
                },
                userId: { not: userId },
                isRead: false
            }
        });
    }
    async markAsRead(conversationId, userId) {
        return this.prisma.message.updateMany({
            where: {
                conversationId,
                userId: { not: userId },
                isRead: false
            },
            data: { isRead: true }
        });
    }
    async archive(conversationId, userId, archived) {
        return this.prisma.conversationParticipant.update({
            where: {
                userId_conversationId: {
                    userId,
                    conversationId
                }
            },
            data: { isArchived: archived }
        });
    }
    async findOne(id, userId) {
        const conversation = await this.prisma.conversation.findUnique({
            where: { id },
            include: {
                participants: {
                    include: { user: { select: { id: true, alias: true } } }
                }
            }
        });
        if (!conversation)
            throw new common_1.NotFoundException('Conversación no encontrada');
        const participant = conversation.participants.find(p => p.userId === userId);
        if (!participant)
            throw new common_1.ForbiddenException('No tienes acceso');
        const otherParticipant = conversation.participants.find(p => p.userId !== userId);
        return {
            ...conversation,
            otherUser: otherParticipant?.user,
            isArchived: participant.isArchived
        };
    }
    async getMessages(conversationId, userId) {
        await this.findOne(conversationId, userId);
        return this.prisma.message.findMany({
            where: { conversationId },
            include: { user: { select: { id: true, alias: true } } },
            orderBy: { createdAt: 'asc' }
        });
    }
    async sendMessage(conversationId, userId, content) {
        await this.findOne(conversationId, userId);
        await this.prisma.conversationParticipant.updateMany({
            where: { conversationId },
            data: { isArchived: false }
        });
        const msg = await this.prisma.message.create({
            data: {
                conversationId,
                userId,
                content
            },
            include: { user: { select: { id: true, alias: true } } }
        });
        await this.prisma.conversation.update({
            where: { id: conversationId },
            data: { updatedAt: new Date() }
        });
        return msg;
    }
    update(id, updateConversationDto) {
        return `This action updates a #${id} conversation`;
    }
    remove(id) {
        return `This action removes a #${id} conversation`;
    }
};
exports.ConversationService = ConversationService;
exports.ConversationService = ConversationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ConversationService);
//# sourceMappingURL=conversation.service.js.map