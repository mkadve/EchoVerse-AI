import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { VoiceService } from './voice.service';

@ApiTags('voices')
@Controller('voices')
export class VoiceController {
  constructor(private readonly voiceService: VoiceService) {}

  @Get()
  list() {
    return this.voiceService.listVoices();
  }

  @Post('render')
  render(@Body() body: { voiceId: string; prompt: string; emotion?: string }) {
    return this.voiceService.generateReply(body);
  }
}
