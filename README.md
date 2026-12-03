# Encodra Digital — landing page options

Two redesigned landing pages for Encodra Digital, built with Next.js, Tailwind CSS v4, GSAP and Lenis.

| Route | Option |
|-------|--------|
| `/`   | Version 1 — dark |
| `/v2` | Version 2 — light |
| `/auth` | Log in / register, Version 1 style |
| `/v2/auth` | Log in / register, Version 2 style |

A floating switch at the bottom of each page jumps between the two.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/v2.

## Notes

- Login, register and info links point to the production app's routes (`/auth`, `/about`, …). In this preview they show a "part of the full app" page.
- Complan figures (activation price, referral bonus, invite tiers, payout window) live in `src/components/site.ts`. In production they come from `app_settings`.
- The practice widget checks answers client-side for the preview; production should use `/api/practice`.
- `VersionSwitch` is preview-only — remove it when the chosen design goes live.
