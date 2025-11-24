import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  async requestMagicLink(email: string, redirectUri?: string) {
    // TODO: integrate with magic link provider (Clerk/Supabase)
    return { status: 'pending', email, redirectUri };
  }

  async exchangeToken(code: string, provider?: string) {
    // TODO: verify code with identity provider and issue JWT
    return {
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
      provider
    };
  }
}
