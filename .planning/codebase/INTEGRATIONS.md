# External Integrations

**Analysis Date:** 2026-03-27

## APIs & External Services

**External APIs:**
- None detected. The application currently operates as a standalone frontend with static curriculum data.
- Built-in types suggest future support for `audioUrl` and `transcript` for curriculum slides, which may involve external media hosting.

## Data Storage

**Databases:**
- None (currently no server-side database).

**Persistence / Caching:**
- **localStorage** - Used for user progress and profile persistence.
  - Key: `dojo-storage`
  - Managed by: Zustand `persist` middleware in `src/store/useDojoStore.ts`.
  - Data stored: User XP, level, streak, and completed module IDs.

## Authentication & Identity

**Auth Provider:**
- None. The application currently uses a local-only profile stored in `localStorage`.
- No login/signup flow detected.

## Monitoring & Observability

**Error Tracking:**
- None detected (no Sentry or similar).

**Analytics:**
- None detected.

## CI/CD & Deployment

**Hosting:**
- GitHub Pages (based on the repo name `phani1516/devops-dojo` and static nature).
- Potential for Vercel/Netlify deployment.

**CI Pipeline:**
- None detected in root (no `.github/workflows`).

## Environment Configuration

**Development:**
- No sensitive environment variables required for local development.
- Dependencies installed via `npm install`.

**Production:**
- Static build output via `npm run build` (Vite).

---

*Integration audit: 2026-03-27*
*Update when adding/removing external services*
