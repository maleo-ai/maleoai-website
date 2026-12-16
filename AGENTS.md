# Maleo AI website: rules for people and AI assistants

Live site: https://www.maleoai.com. `main` in `maleo-ai/maleoai-website` is the only source of the live site.

## Making a change

1. Start from the latest code: `git switch main && git pull`.
2. Work on a branch, push it, and open a pull request.
3. Check the preview link Vercel adds to the pull request.
4. Merge into `main`. Vercel puts it live by itself.

Never run `vercel deploy` or `vercel --prod`. It replaces the live site with whatever is in that folder and can bring back fixed security holes.

## Keep these working

- Every handler in `src/app/api/admin/**` except login and logout starts with `requireAdmin()`. The middleware does not protect `/api`.
- Only server code may use `SUPABASE_SERVICE_ROLE_KEY`. Tables get row level security, and no public write access.
- The lead form shows an error when no channel received the lead.
- Google Analytics is loaded only by `initGA()`. PostHog never runs on admin pages.

This repository is public: never commit passwords, API keys or `.env` files. They live in Vercel, under Environment Variables.
