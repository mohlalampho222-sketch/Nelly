# Nelly V2 — starter codebase

Nelly is Workflow Digital's AI website creation platform. This repository contains the first frontend foundation; it is not production-ready and has not been deployed.

## Included in this initial commit
- React + TypeScript + Vite application scaffold
- Responsive dark Nelly workspace shell
- Supabase email/password sign-in and sign-up entry points
- Basic dashboard query for the signed-in user's `website_projects`
- Browser client configured to use only the Supabase publishable key
- `.env.example` with placeholders only
- A review-only SQL migration for creating profiles after sign-up

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env`.
3. Add the existing Supabase project URL and **publishable** key.
4. Run `npm install`, then `npm run dev`.

## Important safety and status notes
- This is a starting scaffold, not a complete website builder. The visual editor, page management, version history, image generation, research, approvals, and full generation workflow still need implementation and testing.
- No AI provider was called. No paid API calls, database changes, migrations, Edge Function deployments, or public deployments were performed.
- Never put Supabase `service_role`, database passwords, Grok keys, fal.ai keys, or SMTP credentials in frontend environment variables.
- The SQL file under `supabase/migrations` is for review only. It has NOT been applied. Apply it only after review and explicit approval.
- The repository is currently public. Change it to private in GitHub Settings before adding non-public product code or any sensitive project material.
- This build still needs dependency installation, a successful production build, live auth/RLS testing, and end-to-end testing.
