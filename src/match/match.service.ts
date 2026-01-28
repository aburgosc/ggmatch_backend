import { Injectable } from '@nestjs/common';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchService {
  constructor(private prisma: PrismaService) { }

  create(createMatchDto: CreateMatchDto) {
    return 'This action adds a new match';
  }

  async findMyMatches(userId: string) {
    return this.prisma.match.findMany({
      where: {
        challenge: {
          OR: [
            {
              challengerTeam: {
                members: {
                  some: { userId }
                }
              }
            },
            {
              targetTeam: {
                members: {
                  some: { userId }
                }
              }
            }
          ]
        }
      },
      include: {
        challenge: {
          include: {
            challengerTeam: {
              include: {
                members: true,
              },
            },
            targetTeam: {
              include: {
                members: true,
              },
            },
            sportGame: true,
          }
        },
        results: true,
      },
      orderBy: {
        challenge: {
          createdAt: 'desc'
        }
      }
    });
  }

  findAll() {
    return this.prisma.match.findMany();
  }

  findOne(id: string) {
    return this.prisma.match.findUnique({
      where: { id },
      include: {
        challenge: {
          include: {
            challengerTeam: {
              include: {
                members: {
                  include: {
                    user: {
                      select: { alias: true, email: true }
                    }
                  }
                }
              }
            },
            targetTeam: {
              include: {
                members: {
                  include: {
                    user: {
                      select: { alias: true, email: true }
                    }
                  }
                }
              }
            },
            sportGame: true,
          }
        },
        results: true,
      }
    });
  }

  update(id: string, updateMatchDto: UpdateMatchDto) {
    return this.prisma.match.update({
      where: { id },
      data: updateMatchDto,
    });
  }

  remove(id: string) {
    return this.prisma.match.delete({
      where: { id },
    });
  }
}
