import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlayerAdDto } from './dto/create-player-ad.dto';
import { UpdatePlayerAdDto } from './dto/update-player-ad.dto';

@Injectable()
export class PlayerAdService {
  constructor(private prisma: PrismaService) { }

  create(createPlayerAdDto: CreatePlayerAdDto, userId: string) {
    return this.prisma.playerAd.create({
      data: {
        ...createPlayerAdDto,
        userId,
      },
      include: {
        user: { select: { alias: true, id: true } },
        sportGame: true,
      }
    });
  }

  findAll(sportGameId?: string) {
    const where = sportGameId ? { sportGameId } : {};
    return this.prisma.playerAd.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { alias: true, id: true } },
        sportGame: true,
      }
    });
  }

  findOne(id: string) {
    return this.prisma.playerAd.findUnique({
      where: { id },
      include: {
        user: { select: { alias: true, id: true } },
        sportGame: true,
      }
    });
  }

  update(id: string, updatePlayerAdDto: UpdatePlayerAdDto) {
    return `This action updates a #${id} playerAd`; // Not needed for MVP?
  }

  async remove(id: string, userId: string) {
    const ad = await this.prisma.playerAd.findUnique({ where: { id } });
    if (!ad) throw new NotFoundException('Anuncio no encontrado');
    if (ad.userId !== userId) throw new ForbiddenException('No tienes permiso');

    return this.prisma.playerAd.delete({ where: { id } });
  }
}
