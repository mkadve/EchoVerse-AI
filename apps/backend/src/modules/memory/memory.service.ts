import { Injectable } from '@nestjs/common';

interface MemoryTurnInput {
  conversationId?: string;
  transcript: string;
  emotion: string;
}

@Injectable()
export class MemoryService {
  async captureTurn(input: MemoryTurnInput) {
    // TODO: persist trait graph updates in Postgres/Redis
    return { status: 'stored', ...input };
  }

  async fetchTraits(userId: string) {
    // TODO: query memory graph
    return [{ trait: 'night owl', weight: 0.7 }];
  }
}
