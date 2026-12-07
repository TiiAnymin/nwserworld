-- NSWERworld account data schema for CloudBase PostgreSQL.
-- Run this whole file once in CloudBase Console > Database > SQL Editor.
-- No service-role/API key is used by the browser. All user-owned tables use RLS.

CREATE TABLE IF NOT EXISTS public.profiles (
  owner_id    varchar(64) PRIMARY KEY DEFAULT (current_setting('request.jwt.claims', true)::json->>'sub'),
  nickname    varchar(32) NOT NULL,
  signature   varchar(120) NOT NULL DEFAULT '',
  avatar_key  varchar(32) NOT NULL DEFAULT 'avatar-01',
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Nicknames are unique without case sensitivity or surrounding spaces.
CREATE UNIQUE INDEX IF NOT EXISTS profiles_nickname_unique_ci
  ON public.profiles (lower(btrim(nickname)));

CREATE TABLE IF NOT EXISTS public.favorites (
  id          bigserial PRIMARY KEY,
  owner_id    varchar(64) NOT NULL DEFAULT (current_setting('request.jwt.claims', true)::json->>'sub'),
  item_type   varchar(12) NOT NULL CHECK (item_type IN ('photo', 'video')),
  item_id     varchar(120) NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT favorites_owner_item_unique UNIQUE (owner_id, item_type, item_id)
);
CREATE INDEX IF NOT EXISTS favorites_owner_created_idx
  ON public.favorites (owner_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.notifications (
  id          bigserial PRIMARY KEY,
  owner_id    varchar(64) NOT NULL DEFAULT (current_setting('request.jwt.claims', true)::json->>'sub'),
  kind        varchar(24) NOT NULL DEFAULT 'system',
  title       varchar(120) NOT NULL,
  body        varchar(600) NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now(),
  expires_at  timestamptz NOT NULL DEFAULT (now() + interval '7 days'),
  CONSTRAINT notifications_expiry_window CHECK (expires_at <= created_at + interval '7 days')
);
CREATE INDEX IF NOT EXISTS notifications_owner_created_idx
  ON public.notifications (owner_id, created_at DESC);

-- RLS: profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
DROP POLICY IF EXISTS profiles_select_own ON public.profiles;
CREATE POLICY profiles_select_own ON public.profiles
  FOR SELECT TO authenticated
  USING (owner_id = (current_setting('request.jwt.claims', true)::json->>'sub'));
DROP POLICY IF EXISTS profiles_insert_own ON public.profiles;
CREATE POLICY profiles_insert_own ON public.profiles
  FOR INSERT TO authenticated
  WITH CHECK (owner_id = (current_setting('request.jwt.claims', true)::json->>'sub'));
DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE TO authenticated
  USING (owner_id = (current_setting('request.jwt.claims', true)::json->>'sub'))
  WITH CHECK (owner_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

-- RLS: favorites
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, DELETE ON public.favorites TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE public.favorites_id_seq TO authenticated;
DROP POLICY IF EXISTS favorites_select_own ON public.favorites;
CREATE POLICY favorites_select_own ON public.favorites
  FOR SELECT TO authenticated
  USING (owner_id = (current_setting('request.jwt.claims', true)::json->>'sub'));
DROP POLICY IF EXISTS favorites_insert_own ON public.favorites;
CREATE POLICY favorites_insert_own ON public.favorites
  FOR INSERT TO authenticated
  WITH CHECK (owner_id = (current_setting('request.jwt.claims', true)::json->>'sub'));
DROP POLICY IF EXISTS favorites_delete_own ON public.favorites;
CREATE POLICY favorites_delete_own ON public.favorites
  FOR DELETE TO authenticated
  USING (owner_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

-- RLS: notifications. Expired messages are invisible after seven days.
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, DELETE ON public.notifications TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE public.notifications_id_seq TO authenticated;
DROP POLICY IF EXISTS notifications_select_own_unexpired ON public.notifications;
CREATE POLICY notifications_select_own_unexpired ON public.notifications
  FOR SELECT TO authenticated
  USING (
    owner_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    AND expires_at > now()
  );
DROP POLICY IF EXISTS notifications_insert_own ON public.notifications;
CREATE POLICY notifications_insert_own ON public.notifications
  FOR INSERT TO authenticated
  WITH CHECK (
    owner_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    AND expires_at <= now() + interval '7 days'
    AND expires_at > now()
  );
DROP POLICY IF EXISTS notifications_delete_own ON public.notifications;
CREATE POLICY notifications_delete_own ON public.notifications
  FOR DELETE TO authenticated
  USING (owner_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

-- The website removes the current user's expired rows whenever the notification
-- page is opened. Expired rows are already hidden by RLS even before cleanup.
