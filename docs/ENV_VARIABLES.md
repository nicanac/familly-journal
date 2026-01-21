# Environment Variables

### Local Development (.env.local)

```bash
# Supabase (Project Settings -> API)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-never-share

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Production (Vercel)

Set the same variables in Vercel Project Settings.
`NEXT_PUBLIC_APP_URL` should match the production domain.
