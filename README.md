# Nelly V2 — starter codebase

Nelly is an AI website creation platform. This is an early frontend foundation, not a deployed or production-ready platform.

## Included
- React + TypeScript + Vite
- Responsive Nelly workspace and Supabase email/password authentication
- Dashboard connected to `website_projects`
- Project workspace with a website brief
- Page manager with create, edit, delete, page URL paths, content preview and Supabase persistence
- Version checkpoint history connected to the existing save-version Edge Function
- Safe two-step generation flow: create a queued job first, then explicitly confirm before calling the Grok-backed generation function
- Supabase client uses the public publishable key; provider secrets stay server-side

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env`.
3. Add the existing Supabase project URL and **publishable** key.
4. Run `npm install`, then `npm run dev`.

## Important integration notes
- The frontend expects the existing Supabase Edge Functions `create-generation-job` and `generate-website-draft`. Confirm their deployed request/response shapes before production use.
- The AI generation action may incur Grok API charges and is separated behind a confirmation step. Do not click it until the provider secret and billing are understood.
- No AI provider was called while building this starter. No database changes, migrations, function deployments, or public deployments were performed.
- Never put Supabase `service_role`, database passwords, Grok keys, fal.ai keys, or SMTP credentials in frontend environment variables.
- The page editor is wired to the existing `save_website_page` and `delete_website_page` database RPCs. Version history uses the existing `save-website-version` Edge Function. The profile-on-signup migration is included as a review-only file and has NOT been applied.
- The database currently has no Auth-user profile creation trigger. Apply the migration only after reviewing it and explicitly approving the database change.
- This build still needs dependency installation, a successful production build, live auth/RLS testing, provider configuration checks, and end-to-end editor testing.
