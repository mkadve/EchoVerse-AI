import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';

@ApiTags('analytics')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('events')
  ingest(@Body() body: Record<string, unknown>) {
    return this.analyticsService.ingest(body);
  }

  @Get('dashboard')
  metrics() {
    return this.analyticsService.dashboard();
  }
}
