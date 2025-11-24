# EchoVerse AI Monorepo

Industry-grade scaffolding for EchoVerse AI — a voice-first, emotionally adaptive AI role-play platform.

## Apps
- `apps/mobile`: React Native + Expo client with voice chat, onboarding, and Diamond paywall flows.
- `apps/admin`: Next.js + Tailwind control tower featuring dashboards, voice management, experiments, campaigns, and audit logs.
- `apps/landing`: Marketing site with hero, USP highlights, and tiered pricing.
- `apps/backend`: NestJS API covering auth, subscriptions, conversations, memory, and voice generation.

## Docs
- `docs/architecture.md`: System diagram + data flow.
- `docs/api/openapi.yaml`: REST contract.
- `docs/database/schema.sql`: PostgreSQL schema.
- `docs/mockups/*.json`: Figma-style mockups for mobile + admin.
- `docs/branding.md`: Brand identity + motion cues.
- `docs/voice-engine-sample.md`: ElevenLabs/Azure TTS integration outline.

## Getting Started
```bash
npm install          # installs all workspace deps
npm run dev:mobile   # Expo app
npm run dev:admin    # Admin dashboard
npm run dev:landing  # Marketing site
npm run dev:backend  # NestJS API
```

Use `.env` files per package for secrets (Stripe, Razorpay, ElevenLabs, Firebase, Postgres, Redis). See `docs/architecture.md` for deployment notes.