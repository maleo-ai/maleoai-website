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
- Nothing tracks a visitor before they accept cookies. `src/lib/consent.js` is the only place that starts Google Analytics and PostHog. PostHog never runs on admin pages.
- A new tracking tool, form field or outside service also goes into `src/app/[locale]/privacy/page.js`.

This repository is public: never commit passwords, API keys or `.env` files. They live in Vercel, under Environment Variables. The PostHog project token in `consent.js` is the exception: it is write-only and every visitor's browser sees it anyway.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
