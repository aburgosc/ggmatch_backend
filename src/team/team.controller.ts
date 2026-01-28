import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { TeamService } from './team.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('team')
export class TeamController {
  constructor(private readonly teamService: TeamService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createTeamDto: CreateTeamDto, @Request() req: any) {
    return this.teamService.create(createTeamDto, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('my-teams')
  findMyTeams(@Request() req: any) {
    return this.teamService.findMyTeams(req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/sports')
  updateSports(@Param('id') id: string, @Body('sportIds') sportIds: string[], @Request() req: any) {
    return this.teamService.updateSports(id, req.user.id, sportIds);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('join')
  joinTeam(@Body('inviteCode') inviteCode: string, @Request() req: any) {
    return this.teamService.joinTeam(inviteCode, req.user.id);
  }

  @Get()
  findAll() {
    return this.teamService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.teamService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTeamDto: UpdateTeamDto, @Request() req: any) {
    return this.teamService.update(id, updateTeamDto, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: any) {
    return this.teamService.remove(id, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id/member/:userId')
  removeMember(
    @Param('id') teamId: string,
    @Param('userId') memberUserId: string,
    @Request() req: any
  ) {
    return this.teamService.removeMember(teamId, memberUserId, req.user.id);
  }
}
