import { IsEmail, IsOptional, IsString } from 'class-validator';

export class MagicLinkDto {
  @IsEmail()
  email!: string;

  @IsOptional()
  @IsString()
  redirectUri?: string;
}

export class TokenDto {
  @IsString()
  code!: string;

  @IsOptional()
  @IsString()
  provider: 'magic_link' | 'google' | 'apple' = 'magic_link';
}
