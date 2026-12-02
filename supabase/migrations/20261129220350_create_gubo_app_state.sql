/*
# Create GuBo shared demo application state

1. New Tables
- `gubo_app_state`
- `id` (text, primary key): stable state document key for the MVP.
- `payload` (jsonb, not null): shared demo bookings, payment reports, departures, and fleet records.
- `updated_at` (timestamptz): last write time.

2. Modified Tables
- None.

3. Security
- Row level security is enabled.
- The MVP intentionally uses a shared demo workspace, so anonymous and authenticated visitors may read and update the single state document.
- Separate SELECT, INSERT, UPDATE, and DELETE policies are provided.
- Data API privileges are granted only for the CRUD operations used by the client.

4. Important Notes
- The state document is a durable demo store for the operator and traveler flows.
- The client keeps a local fallback so the interface remains usable if the network is temporarily unavailable.
*/

CREATE TABLE IF NOT EXISTS public.gubo_app_state (
  id text PRIMARY KEY,
  payload jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.gubo_app_state ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.gubo_app_state TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read GuBo state" ON public.gubo_app_state;
CREATE POLICY "Public can read GuBo state"
ON public.gubo_app_state FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public can create GuBo state" ON public.gubo_app_state;
CREATE POLICY "Public can create GuBo state"
ON public.gubo_app_state FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public can update GuBo state" ON public.gubo_app_state;
CREATE POLICY "Public can update GuBo state"
ON public.gubo_app_state FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Public can delete GuBo state" ON public.gubo_app_state;
CREATE POLICY "Public can delete GuBo state"
ON public.gubo_app_state FOR DELETE
TO anon, authenticated
USING (true);
