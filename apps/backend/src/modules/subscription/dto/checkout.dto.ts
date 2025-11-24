import { IsEnum, IsString } from 'class-validator';

export enum CheckoutProvider {
  Stripe = 'stripe',
  Razorpay = 'razorpay'
}

export class CheckoutDto {
  @IsString()
  tierId!: string;

  @IsEnum(CheckoutProvider)
  provider!: CheckoutProvider;

  @IsString()
  successUrl!: string;

  @IsString()
  cancelUrl!: string;
}
