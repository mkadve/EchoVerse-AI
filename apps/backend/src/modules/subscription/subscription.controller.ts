import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SubscriptionService } from './subscription.service';
import { CheckoutDto } from './dto/checkout.dto';

@ApiTags('subscriptions')
@Controller('subscriptions')
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @Get('tiers')
  listTiers() {
    return this.subscriptionService.listTiers();
  }

  @Post('checkout')
  createCheckout(@Body() dto: CheckoutDto) {
    return this.subscriptionService.createCheckout(dto);
  }
}
