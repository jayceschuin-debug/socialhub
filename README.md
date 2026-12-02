# SocialHub — real Next.js starting application

This is the correct project for the Supabase/Next.js setup. It is NOT the old `index.html` demo.

## Run it on Windows

1. Install Node.js LTS from https://nodejs.org/
2. Extract this folder somewhere easy, e.g. `C:\SocialHub`.
3. Open the folder in VS Code.
4. Open Terminal > New Terminal.
5. Run:
   `npm install`
6. Copy `.env.local.example` to `.env.local`.
7. In `.env.local`, paste your Supabase Project URL and Publishable Key.
8. Run:
   `npm run dev`
9. Open `http://localhost:3000`.

## Supabase

Use the Supabase SQL Editor and run `supabase/schema.sql` to create the first real workspace table.

Never share passwords, secret keys, service-role keys, or other private credentials.

## Next production stages

- workspace/member database
- real post storage
- media storage
- scheduling worker
- official OAuth integrations
- analytics ingestion
- deployment to HTTPS hosting
- custom domain

The app is intentionally honest about these remaining external integrations; clicking Connect does not pretend that an account is connected.
