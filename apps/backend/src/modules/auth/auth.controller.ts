import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { MagicLinkDto, TokenDto } from './dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('magic-link')
  requestMagicLink(@Body() body: MagicLinkDto) {
    return this.authService.requestMagicLink(body.email, body.redirectUri);
  }

  @Post('token')
  exchangeToken(@Body() body: TokenDto) {
    return this.authService.exchangeToken(body.code, body.provider);
  }
}
