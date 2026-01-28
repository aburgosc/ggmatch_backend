import { Injectable } from '@nestjs/common';
import { CreateSportGameDto } from './dto/create-sport-game.dto';
import { UpdateSportGameDto } from './dto/update-sport-game.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SportGameService {
  constructor(private prisma: PrismaService) { }

  create(createSportGameDto: CreateSportGameDto) {
    return 'This action adds a new sportGame';
  }

  findAll() {
    return this.prisma.sportGame.findMany();
  }

  findOne(id: string) {
    return this.prisma.sportGame.findUnique({
      where: { id },
    });
  }

  update(id: string, updateSportGameDto: UpdateSportGameDto) {
    return `This action updates a #${id} sportGame`;
  }

  remove(id: string) {
    return `This action removes a #${id} sportGame`;
  }
}
