import { Injectable } from '@nestjs/common';

@Injectable()
export class AnalyticsService {
  ingest(event: Record<string, unknown>) {
    // TODO: push to Kafka/Segment
    return { status: 'accepted', event };
  }

  dashboard() {
    return {
      dau: 182000,
      retention: 0.42,
      diamondPenetration: 0.18
    };
  }
}
