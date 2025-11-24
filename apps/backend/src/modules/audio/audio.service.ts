import { Injectable } from '@nestjs/common';
import { ProcessAudioDto } from './dto/process-audio.dto';
import { VoiceService } from '../voice/voice.service';
import { MemoryService } from '../memory/memory.service';

@Injectable()
export class AudioService {
  constructor(
    private readonly voiceService: VoiceService,
    private readonly memoryService: MemoryService
  ) {}

  async processTurn(dto: ProcessAudioDto) {
    const transcription = await this.transcribe(dto.audioUrl);
    const emotionalVector = await this.analyzeEmotion(dto.audioUrl);
    await this.memoryService.captureTurn({
      conversationId: dto.conversationId,
      transcript: transcription,
      emotion: emotionalVector.label
    });

    const voice = await this.voiceService.generateReply({
      voiceId: dto.voiceId,
      prompt: transcription,
      emotion: emotionalVector.label
    });

    return {
      transcript: transcription,
      emotion: emotionalVector,
      response: voice
    };
  }

  private async transcribe(audioUrl: string) {
    // TODO: connect to Whisper/Deepgram
    return `Transcription placeholder for ${audioUrl}`;
  }

  private async analyzeEmotion(audioUrl: string) {
    return { label: 'Calm', confidence: 0.87 };
  }
}
