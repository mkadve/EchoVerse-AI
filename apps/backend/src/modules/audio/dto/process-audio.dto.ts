import { IsNumber, IsOptional, IsString } from 'class-validator';

export class ProcessAudioDto {
  @IsString()
  audioUrl!: string;

  @IsString()
  voiceId!: string;

  @IsOptional()
  @IsString()
  conversationId?: string;

  @IsOptional()
  @IsNumber()
  durationSeconds?: number;
}
