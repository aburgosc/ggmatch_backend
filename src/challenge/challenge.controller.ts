import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ChallengeService } from './challenge.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('challenge')
export class ChallengeController {
  constructor(private readonly challengeService: ChallengeService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createChallengeDto: CreateChallengeDto, @Request() req: any) {
    return this.challengeService.create(createChallengeDto, req.user.id);
  }

  @Get('open')
  findOpen() {
    return this.challengeService.findOpenChallenges();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('pending')
  findPending(@Request() req: any) {
    return this.challengeService.findPendingChallenges(req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/apply')
  apply(@Param('id') id: string, @Body('teamId') teamId: string, @Request() req: any) {
    return this.challengeService.applyToChallenge(id, teamId, req.user.id);
  }

  @Get()
  findAll() {
    return this.challengeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.challengeService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateChallengeDto: UpdateChallengeDto, @Request() req: any) {
    return this.challengeService.update(id, updateChallengeDto, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: any) {
    return this.challengeService.remove(id, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/cancel')
  cancel(@Param('id') id: string, @Request() req: any) {
    return this.challengeService.cancel(id, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/messages')
  sendMessage(@Param('id') id: string, @Body('content') content: string, @Request() req: any) {
    return this.challengeService.sendMessage(id, req.user.id, content);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id/messages')
  getMessages(@Param('id') id: string, @Request() req: any) {
    return this.challengeService.getMessages(id, req.user.id);
  }
}
