import { Module } from '@nestjs/common';
import { AudioService } from './audio.service';
import { AudioController } from './audio.controller';
import { VoiceModule } from '../voice/voice.module';
import { MemoryModule } from '../memory/memory.module';

@Module({
  imports: [VoiceModule, MemoryModule],
  controllers: [AudioController],
  providers: [AudioService]
})
export class AudioModule {}
