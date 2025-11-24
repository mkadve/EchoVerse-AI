import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CampaignService } from './campaign.service';

@ApiTags('campaigns')
@Controller('campaigns')
export class CampaignController {
  constructor(private readonly campaignService: CampaignService) {}

  @Get()
  list() {
    return this.campaignService.list();
  }

  @Post()
  schedule(@Body() body: Record<string, unknown>) {
    return this.campaignService.schedule(body);
  }
}
