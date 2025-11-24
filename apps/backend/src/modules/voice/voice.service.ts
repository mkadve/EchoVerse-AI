import { Injectable } from '@nestjs/common';
import { VoiceEngine } from './voiceEngine';

interface GenerateReplyInput {
  voiceId: string;
  prompt: string;
  emotion?: string;
}

@Injectable()
export class VoiceService {
  constructor(private readonly engine: VoiceEngine) {}

  async listVoices() {
    return [
      { id: 'romantic_nova', tier: 'diamond', traits: ['romantic', 'friendly'] },
      { id: 'therapist_oren', tier: 'pro', traits: ['calm', 'supportive'] }
    ];
  }

  async generateReply(input: GenerateReplyInput) {
    const script = this.buildPrompt(input.prompt, input.emotion);
    return this.engine.render({ script, voiceId: input.voiceId, emotion: input.emotion });
  }

  private buildPrompt(prompt: string, emotion?: string) {
    return `Emotion: ${emotion ?? 'balanced'}\nReply: ${prompt}`;
  }
}
