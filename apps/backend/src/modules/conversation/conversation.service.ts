import { Injectable } from '@nestjs/common';
import { AudioService } from '../audio/audio.service';
import { ProcessAudioDto } from '../audio/dto/process-audio.dto';

@Injectable()
export class ConversationService {
  private readonly store = new Map<string, unknown>();

  constructor(private readonly audioService: AudioService) {}

  async createTurn(dto: ProcessAudioDto) {
    const response = await this.audioService.processTurn(dto);
    this.store.set(dto.conversationId ?? 'demo', response);
    return response;
  }

  getThread(id: string) {
    return this.store.get(id) ?? { turns: [] };
  }
}
