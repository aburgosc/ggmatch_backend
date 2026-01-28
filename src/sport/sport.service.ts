import { Injectable } from '@nestjs/common';
import { CreateSportDto } from './dto/create-sport.dto';
import { UpdateSportDto } from './dto/update-sport.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SportService {
  constructor(private prisma: PrismaService) { }

  create(createSportDto: CreateSportDto) {
    return 'This action adds a new sport';
  }

  findAll() {
    return this.prisma.sportGame.findMany();
  }

  findOne(id: string) {
    return this.prisma.sportGame.findUnique({
      where: { id },
    });
  }

  update(id: string, updateSportDto: UpdateSportDto) {
    return `This action updates a #${id} sport`;
  }

  remove(id: string) {
    return `This action removes a #${id} sport`;
  }
}
