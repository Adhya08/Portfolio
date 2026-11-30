# Pending Items Requiring Adhya's Input or Environment Setup

## Completed Automatically
- Replaced Hero placeholder portraits with Adhya's color and grayscale portrait cutouts (`public/assets/portrait-color.png`, `public/assets/portrait-grayscale.png`) and set `isPlaceholder: false` in `src/data/profile.ts`.
- Copied Adhya's resume PDF to `public/assets/Adhya-Kulshreshtha-Resume.pdf` and wired `resumeUrl` in `src/data/profile.ts` (shown in Hero & Footer).
- Verified and copied 26 unique certificates from `certificates/` into `public/certificates/` and registered all 26 in `src/data/certificates.ts` (omitting 1 duplicate PNG of Internal SIH 2026 already represented by PDF).
- Added verified `Adhya08` and `CyberFocus2410` collaborative projects (`ToxiGuard`, `SecureScan AI`, `CyberRiskIQ`, `PhishLeakGuard`, `PneumoVision` as AI & Backend Developer, `HealthVault`, `TrustLedger`, `HireLoop`, `LaunchLens`, and `CRC Microbiome Analyst`) with custom visual telemetry cards in `src/components/projects/project-visual.tsx`.
- Synced `src/data/hackathons.ts`, `src/data/experience.ts` (`2026` dates), and `src/data/skills.ts` with Adhya's resume, certificates, and project contributions.
- Removed leftover schema option labels (`"Freelancing Works"`) in `src/sanity/schemas/door.ts` and `src/sanity/schemas/project.ts`.

## Still Needed for Production Deployment / Optional
- **Contact Form Email Delivery (Deployment)**: Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in production environment variables (the form falls back cleanly to `mailto:` when unset).
- **LinkedIn Profile Additions (Optional)**: LinkedIn blocks unauthenticated automated access; add any LinkedIn-only roles, honors, or exact internship month ranges if desired.
