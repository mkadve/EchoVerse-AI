import { Injectable } from '@nestjs/common';

@Injectable()
export class CampaignService {
  private readonly items: Array<Record<string, unknown>> = [];

  list() {
    return this.items;
  }

  schedule(body: Record<string, unknown>) {
    const campaign = { id: `cmp_${Date.now()}`, status: 'scheduled', ...body };
    this.items.push(campaign);
    return campaign;
  }
}
