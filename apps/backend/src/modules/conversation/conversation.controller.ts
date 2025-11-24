import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ConversationService } from './conversation.service';
import { ProcessAudioDto } from '../audio/dto/process-audio.dto';

@ApiTags('conversations')
@Controller('conversations')
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) {}

  @Post()
  createTurn(@Body() dto: ProcessAudioDto) {
    return this.conversationService.createTurn(dto);
  }

  @Get(':id')
  getThread(@Param('id') id: string) {
    return this.conversationService.getThread(id);
  }
}
