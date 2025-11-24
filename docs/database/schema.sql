-- EchoVerse AI relational schema (PostgreSQL)

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email CITEXT UNIQUE NOT NULL,
  auth_provider TEXT NOT NULL,
  tier TEXT NOT NULL DEFAULT 'free',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  streak_days INT DEFAULT 0,
  xp BIGINT DEFAULT 0,
  mood_meter JSONB DEFAULT '{"status":"neutral"}'::jsonb,
  unlocked_traits TEXT[] DEFAULT '{}'
);

CREATE TABLE subscription_plans (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price_cents INT NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  tier TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'
);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  plan_id TEXT REFERENCES subscription_plans(id),
  provider TEXT NOT NULL,
  status TEXT NOT NULL,
  current_period_end TIMESTAMPTZ,
  entitlement JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE voice_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  tier TEXT NOT NULL,
  traits TEXT[] NOT NULL,
  sample_url TEXT,
  tts_config JSONB,
  status TEXT NOT NULL DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE custom_characters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  backstory TEXT,
  speaking_style JSONB,
  memory_state JSONB,
  visibility TEXT NOT NULL DEFAULT 'private',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE audio_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  conversation_id UUID,
  s3_key TEXT NOT NULL,
  duration_seconds NUMERIC,
  waveform JSONB,
  type TEXT NOT NULL CHECK (type IN ('user_input','ai_response')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  roleplay_mode TEXT NOT NULL,
  active_voice UUID REFERENCES voice_profiles(id),
  mood_snapshot JSONB,
  story_world JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE conversation_turns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  user_transcript TEXT,
  ai_transcript TEXT,
  ai_emotion TEXT,
  xp_awarded INT DEFAULT 0,
  traits_unlocked TEXT[] DEFAULT '{}',
  user_audio UUID REFERENCES audio_assets(id),
  ai_audio UUID REFERENCES audio_assets(id),
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE memory_traits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  trait TEXT NOT NULL,
  weight NUMERIC NOT NULL DEFAULT 0,
  last_reinforced TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE experiments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  hypothesis TEXT,
  config JSONB NOT NULL,
  status TEXT NOT NULL,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE experiment_assignments (
  experiment_id UUID REFERENCES experiments(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  variant TEXT NOT NULL,
  PRIMARY KEY (experiment_id, user_id)
);

CREATE TABLE events (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID,
  type TEXT NOT NULL,
  payload JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE abuse_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_turn_id UUID REFERENCES conversation_turns(id),
  reason TEXT,
  severity TEXT,
  status TEXT DEFAULT 'open',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE push_campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  targeting JSONB,
  send_at TIMESTAMPTZ,
  created_by UUID REFERENCES users(id),
  status TEXT DEFAULT 'scheduled'
);
