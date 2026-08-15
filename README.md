# HIC Membership — Rebuild (15 August 2026)

## Why this exists

The original hic-membership-preview build was lost when its session became
unresponsive with no connected git repository — the code existed only in
that session's sandbox, never version-controlled. Neither Vercel (no
exposed API to download deployment source) nor Sanity (project provisioned
but empty — no schema, no data) had a recoverable copy. This is a fresh
rebuild from documented behaviour (the live routes, and prior session
transcripts describing what `/weekly-review` and `/api/content-draft` did),
not a restore. Implementation details the transcripts didn't specify —
exact auth mechanism, exact data storage, exact AI Gateway wiring — are
this rebuild's own reconstruction and need Roger's review before being
treated as equivalent to the original.

## What's the same

- Routes: `/`, `/account`, `/brain`, `/modules`, `/privacy`, `/weekly-review`,
  plus `/api/content-draft`.
- `/weekly-review` asks the same four questions, reads the member's Brain,
  and produces one content idea; a companion tool then drafts it for a
  chosen channel (Instagram, Facebook, email, YouTube outline).
- The two system prompts (`lib/prompts.ts`) are wired from day one with the
  Marketing Rhythm chapter compression and the AI-visibility fold-in agreed
  15 August 2026 — this was the actual point of the rebuild, not just a
  recovery.

## What's different / needs your review

- **Auth**: placeholder, email-only, no password (`lib/auth.ts`,
  `/api/sign-in`). Fine for testing and demoing, not for real members yet.
- **Data storage**: wired to the "HIC Membership" Sanity project
  (`nqdfk8nf` / `production`), which was already provisioned but had no
  schema. Deploy the schema in `sanity/schema.ts` before this will actually
  read or write member Brains. This is new — the original's storage
  mechanism wasn't recoverable, so this may not match how it worked before.
- **AI Gateway call** (`lib/ai.ts`): calls
  `https://ai-gateway.vercel.sh/v1/chat/completions` with
  `AI_GATEWAY_MODEL` (default `anthropic/claude-sonnet-4-5`) and
  `AI_GATEWAY_API_KEY` from environment variables. Needs a real key set in
  Vercel project settings, and the model name should be checked against
  whatever HIC's actual AI Gateway account has configured.
- **Privacy page**: intentionally left as a placeholder rather than
  inventing legal text.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in `SANITY_API_TOKEN` and
   `AI_GATEWAY_API_KEY`.
3. Deploy the Sanity schema: see `sanity/schema.ts`.
4. `npm run dev`

## Deployment

This was pushed live directly to the existing `hic-membership-preview`
Vercel project via the Vercel API (no git required for that step). Once
this repo is connected to that Vercel project (Settings → Git → Connect
Git Repository), future deploys happen on push instead.
