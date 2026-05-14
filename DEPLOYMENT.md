# Oudex Deployment Checklist

## Local Supabase Connection

Create `.env.local` from `.env.example`:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
OUDEX_ADMIN_PASSWORD=choose-a-strong-password
OUDEX_RECOVERY_CODE=choose-a-private-recovery-code
```

Then run:

```powershell
npm install
npm run dev
```

## Vercel

1. Push the project to GitHub.
2. Import the GitHub repo in Vercel.
3. Add the same environment variables in Vercel Project Settings > Environment Variables.
4. Deploy.

Use a strong `OUDEX_ADMIN_PASSWORD` before production.

## Backend Routes

- `GET /api/products`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `GET /api/orders`
- `POST /api/orders`
- `GET /api/brand`
- `PUT /api/brand`
- `POST /api/admin/login`
- `POST /api/admin/recover`
- `POST /api/upload`
