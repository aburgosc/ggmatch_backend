import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SportGameService } from './sport-game.service';
import { CreateSportGameDto } from './dto/create-sport-game.dto';
import { UpdateSportGameDto } from './dto/update-sport-game.dto';

@Controller('sport-game')
export class SportGameController {
  constructor(private readonly sportGameService: SportGameService) { }

  @Post()
  create(@Body() createSportGameDto: CreateSportGameDto) {
    return this.sportGameService.create(createSportGameDto);
  }

  @Get()
  findAll() {
    return this.sportGameService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sportGameService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSportGameDto: UpdateSportGameDto) {
    return this.sportGameService.update(id, updateSportGameDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sportGameService.remove(id);
  }
}
