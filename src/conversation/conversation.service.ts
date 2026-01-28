import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateConversationDto } from './dto/create-conversation.dto';
import { UpdateConversationDto } from './dto/update-conversation.dto';

@Injectable()
export class ConversationService {
  constructor(private prisma: PrismaService) { }

  async create(targetUserId: string, currentUserId: string) {
    if (targetUserId === currentUserId) throw new BadRequestException('No puedes hablar contigo mismo');

    // Check if conversation exists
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
      // If it was archived, we might want to unarchive it for both when a new chat is created?
      // Or just return. Let's just return.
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

  async findAll(userId: string, includeArchived = false) {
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

    // Add unread count for each conversation
    return Promise.all(conversations.map(async (conv) => {
      const unreadCount = await this.prisma.message.count({
        where: {
          conversationId: conv.id,
          userId: { not: userId },
          isRead: false
        }
      });

      // Simplify participants for the frontend (show the other user)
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

  async getUnreadCount(userId: string) {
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

  async markAsRead(conversationId: string, userId: string) {
    return this.prisma.message.updateMany({
      where: {
        conversationId,
        userId: { not: userId },
        isRead: false
      },
      data: { isRead: true }
    });
  }

  async archive(conversationId: string, userId: string, archived: boolean) {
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

  async findOne(id: string, userId: string) {
    const conversation = await this.prisma.conversation.findUnique({
      where: { id },
      include: {
        participants: {
          include: { user: { select: { id: true, alias: true } } }
        }
      }
    });

    if (!conversation) throw new NotFoundException('Conversación no encontrada');

    const participant = conversation.participants.find(p => p.userId === userId);
    if (!participant) throw new ForbiddenException('No tienes acceso');

    const otherParticipant = conversation.participants.find(p => p.userId !== userId);

    return {
      ...conversation,
      otherUser: otherParticipant?.user,
      isArchived: participant.isArchived
    };
  }

  async getMessages(conversationId: string, userId: string) {
    await this.findOne(conversationId, userId); // check perms
    return this.prisma.message.findMany({
      where: { conversationId },
      include: { user: { select: { id: true, alias: true } } },
      orderBy: { createdAt: 'asc' }
    });
  }

  async sendMessage(conversationId: string, userId: string, content: string) {
    await this.findOne(conversationId, userId); // check perms

    // When sending a message, unarchive for BOTH users?
    // Usually, if I send, I want to see it. If they receive, it should pop up.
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

    // Update conversation updatedAt
    await this.prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() }
    });

    return msg;
  }


  update(id: number, updateConversationDto: UpdateConversationDto) {
    return `This action updates a #${id} conversation`;
  }

  remove(id: number) {
    return `This action removes a #${id} conversation`;
  }
}
