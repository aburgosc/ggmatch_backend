import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { PlayerAdService } from './player-ad.service';
import { CreatePlayerAdDto } from './dto/create-player-ad.dto';
import { UpdatePlayerAdDto } from './dto/update-player-ad.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('player-ad')
export class PlayerAdController {
  constructor(private readonly playerAdService: PlayerAdService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createPlayerAdDto: CreatePlayerAdDto, @Request() req: any) {
    return this.playerAdService.create(createPlayerAdDto, req.user.id);
  }

  @Get()
  findAll(@Query('sportGameId') sportGameId: string) {
    return this.playerAdService.findAll(sportGameId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.playerAdService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePlayerAdDto: UpdatePlayerAdDto) {
    return this.playerAdService.update(id, updatePlayerAdDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  remove(@Param('id') id: string, @Request() req: any) {
    return this.playerAdService.remove(id, req.user.id);
  }
}
