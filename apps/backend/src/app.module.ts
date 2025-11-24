import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { SubscriptionModule } from './modules/subscription/subscription.module';
import { AudioModule } from './modules/audio/audio.module';
import { MemoryModule } from './modules/memory/memory.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { VoiceModule } from './modules/voice/voice.module';
import { ConversationModule } from './modules/conversation/conversation.module';
import { ExperimentModule } from './modules/experiment/experiment.module';
import { CampaignModule } from './modules/campaign/campaign.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    SubscriptionModule,
    AudioModule,
    MemoryModule,
    AnalyticsModule,
    VoiceModule,
    ConversationModule,
    ExperimentModule,
    CampaignModule
  ]
})
export class AppModule {}
