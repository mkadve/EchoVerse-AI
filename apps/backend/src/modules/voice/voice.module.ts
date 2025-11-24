import { Module } from '@nestjs/common';
import { VoiceService } from './voice.service';
import { VoiceController } from './voice.controller';
import { VoiceEngine } from './voiceEngine';

@Module({
  controllers: [VoiceController],
  providers: [VoiceService, VoiceEngine],
  exports: [VoiceService]
})
export class VoiceModule {}
