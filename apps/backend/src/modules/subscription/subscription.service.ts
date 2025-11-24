import { Injectable } from '@nestjs/common';
import { CheckoutDto } from './dto/checkout.dto';

@Injectable()
export class SubscriptionService {
  listTiers() {
    return [
      { id: 'free', price: 0, features: ['Daily 5 min', 'Core voices'] },
      { id: 'pro', price: 9.99, features: ['Unlimited chats', 'XP boost'] },
      { id: 'diamond', price: 19.99, features: ['Custom characters', 'AI calls', 'Story worlds'] }
    ];
  }

  createCheckout(dto: CheckoutDto) {
    // TODO: integrate Stripe + Razorpay SDKs
    return {
      provider: dto.provider,
      tierId: dto.tierId,
      url: `https://payments.echoverse.ai/${dto.provider}/session/mock`,
      sessionId: `session_${Date.now()}`
    };
  }
}
