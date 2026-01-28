import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ConversationService } from './conversation.service';
import { CreateConversationDto } from './dto/create-conversation.dto';
import { UpdateConversationDto } from './dto/update-conversation.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('conversation')
@UseGuards(AuthGuard('jwt'))
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) { }

  @Post()
  create(@Body() body: any, @Request() req: any) {
    return this.conversationService.create(body.targetUserId, req.user.id);
  }

  @Get('unread')
  getUnreadCount(@Request() req: any) {
    return this.conversationService.getUnreadCount(req.user.id);
  }

  @Get()
  findAll(@Request() req: any, @Query('includeArchived') includeArchived?: string) {
    return this.conversationService.findAll(req.user.id, includeArchived === 'true');
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: any) {
    return this.conversationService.findOne(id, req.user.id);
  }

  @Get(':id/messages')
  getMessages(@Param('id') id: string, @Request() req: any) {
    return this.conversationService.getMessages(id, req.user.id);
  }

  @Post(':id/messages')
  sendMessage(@Param('id') id: string, @Body() body: any, @Request() req: any) {
    return this.conversationService.sendMessage(id, req.user.id, body.content);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateConversationDto: UpdateConversationDto) {
    return this.conversationService.update(+id, updateConversationDto);
  }

  @Patch(':id/read')
  markAsRead(@Param('id') id: string, @Request() req: any) {
    return this.conversationService.markAsRead(id, req.user.id);
  }

  @Post(':id/archive')
  archive(@Param('id') id: string, @Body() body: any, @Request() req: any) {
    return this.conversationService.archive(id, req.user.id, body.archived);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.conversationService.remove(+id);
  }
}
