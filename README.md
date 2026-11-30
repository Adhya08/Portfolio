# Adhya Kulshreshtha — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion using the **Obsidian and Champagne** theme.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_SITE_URL` (and `RESEND_API_KEY` if you want direct contact form delivery):
   ```bash
   cp .env.example .env.local
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Editing Content

All personal data is centralized in typed files under `src/data/`:

- `src/data/profile.ts` — Name, degree, college, bio, rotating hero roles, social links, portrait & resume paths
- `src/data/projects.ts` — Projects, summaries, tech stack, repository links, and research notices
- `src/data/doors-data.ts` — Domain doors (`AI / ML`, `Health AI`, `Web Apps`, `Cybersecurity`)
- `src/data/skills.ts` — Categorized skills & tools
- `src/data/experience.ts` — Internships and job simulations
- `src/data/hackathons.ts` — Hackathon participation and placements
- `src/data/certificates.ts` — Certificate registry (place files in `public/certificates/` and register them here)
- `src/data/story.ts` — Timeline milestones for `/my-story`

## Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploying

Deploy to Vercel or any Node.js hosting platform:
1. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
2. Optionally set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` for server-side contact form delivery (without `RESEND_API_KEY`, the form falls back to a `mailto:` link).
3. Run `npm run build` and `npm start`.
