import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AudioService } from './audio.service';
import { ProcessAudioDto } from './dto/process-audio.dto';

@ApiTags('audio')
@Controller('audio')
export class AudioController {
  constructor(private readonly audioService: AudioService) {}

  @Post('process')
  processTurn(@Body() dto: ProcessAudioDto) {
    return this.audioService.processTurn(dto);
  }
}
