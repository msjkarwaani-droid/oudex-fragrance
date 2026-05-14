# Oudex Supabase Setup

1. Create a new Supabase project.
2. Open Supabase SQL Editor.
3. Paste and run `supabase/schema.sql`.
4. Open Project Settings > API and copy:
   - Project URL
   - anon public key
   - service_role key
5. Put those values in `.env.local` locally and Vercel Environment Variables later.

The app uses server API routes for admin product writes. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only and never expose it with `NEXT_PUBLIC_`.
