# EchoVerse AI Architecture

## System Overview
EchoVerse AI delivers a voice-first, emotionally adaptive role-play experience. The platform is composed of four primary surfaces:
1. **Mobile App (React Native + Expo)** for end-user voice interactions and subscriptions.
2. **Admin Web App (Next.js + Tailwind)** for operational controls, experimentation, and analytics.
3. **Marketing Landing Site** to drive acquisition and conversion.
4. **Backend Platform (NestJS, PostgreSQL, Redis, S3, FCM)** orchestrating auth, subscriptions, audio/LLM workflows, memory, analytics, and push delivery.

## High-Level Diagram
```mermaid
flowchart TD
  subgraph Client Surfaces
    A[React Native App]
    B[Admin Next.js]
    C[Marketing Site]
  end

  subgraph Edge
    CDN[CDN + Edge Caching]
    APIGW[API Gateway / GraphQL]
  end

  subgraph Core Services
    Auth[Auth Service]
    Sub[Subscription & Billing]
    Audio[Audio Processing Pipeline]
    LLM[LLM Orchestration]
    Voice[Voice Generation Engine]
    Memory[Memory Graph Service]
    Analytics[Analytics & A/B Testing]
    Push[Notification Service]
  end

  subgraph Data Layer
    PG[(PostgreSQL)]
    Redis[(Redis Cache)]
    S3[(S3/Cloud Storage)]
  end

  subgraph Integrations
    Stripe[Stripe]
    Razorpay[Razorpay]
    FCM[Firebase Cloud Messaging]
    TTS[ElevenLabs / Azure TTS / PlayHT]
    STT[Whisper / Deepgram]
  end

  A -->|HTTPS| CDN --> APIGW --> Auth
  B -->|HTTPS| CDN
  C -->|HTTPS| CDN

  APIGW --> Sub
  APIGW --> Audio
  APIGW --> Memory
  APIGW --> Analytics
  Audio --> STT
  Audio --> LLM --> Voice --> TTS
  Voice --> S3
  Audio --> S3
  Sub --> Stripe
  Sub --> Razorpay
  Push --> FCM
  Analytics --> PG
  Auth --> PG
  Memory --> PG
  Memory --> Redis
  AllServices:::service --> PG

  classDef service fill:#14233B,stroke:#5C6CFF,color:#fff;
```

## Data Flow (Happy Path)
1. User records voice note in mobile app → uploaded securely to S3 via signed URL.
2. Backend triggers **Audio Processing Pipeline**:
   - Speech-to-text transcription (Whisper/Deepgram)
   - Emotion/prosody analysis feeding the **Emotional Mirror Engine™**
3. Conversation context + memory graph feed NestJS LLM orchestrator → calls GPT-4/GPT-4o or Sonnet.
4. Response text plus emotional intent sent to Voice Engine (ElevenLabs/Azure/PlayHT) → audio generated + stored in S3.
5. Backend returns response payload (audio URL, transcript, emotion tag, XP/mood updates) to mobile client.
6. Push notifications scheduled via FCM for streak reminders, AI calls, or story world drops.

## Core Services
- **Auth Service:** Magic link + OAuth (Google/Apple). Issues JWT/Session tokens.
- **Subscription Service:** Manages plans, entitlements, voice pack purchases, and payment provider webhooks.
- **Audio Processing:** Handles uploads, STT, emotion detection, safety & abuse classifiers.
- **LLM & Memory:** Multi-turn context store, Memory-Driven Personality Growth engine, emotional state machine.
- **Voice Engine:** Proxy layer to external TTS vendors + internal caching of voice renders.
- **Analytics & A/B Testing:** Real-time event ingestion, cohort metrics, experiment toggles.
- **Admin Controls:** Manage voices, prompts, audits, abuse moderation, campaigns.

## Scaling & Reliability
- Stateless NestJS services deployed on container orchestrator (ECS/Kubernetes) with horizontal scaling.
- Redis used for session cache, rate limits, emotional state ephemeral data.
- PostgreSQL w/ read replicas for analytics queries.
- S3 lifecycle policies for audio retention + CDN for low-latency streaming.
- Feature flags + kill switches via Config service to gate experimental voices.
- Observability via OpenTelemetry, Prometheus metrics, and structured logging to ELK/Datadog.

## Security & Compliance
- Signed URLs for media uploads/downloads.
- PII encryption at rest (Postgres column-level + KMS-managed keys).
- Abuse detection pipeline with automated quarantine + manual admin review.
- GDPR/CCPA support: data export/deletion APIs.

## Deployment Strategy
- Monorepo managed via npm workspaces + Turborepo-compatible scripts.
- CI/CD pipeline runs lint/tests/build for each app, then deploys via feature environments.
- Infrastructure codified via Terraform (not included here) referencing AWS resources (ECS, RDS, Redis, S3, CloudFront).
