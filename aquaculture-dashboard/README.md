# Aquaculture Dashboard

Stack: Next.js (App Router) + Tailwind + TypeScript + lightweight shadcn-like UI.

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000/dashboard

## API Integration

Data currently uses mock provider in `src/lib/mock.ts` through `src/lib/api.ts`.

To switch to your API later:
- Provide `NEXT_PUBLIC_API_URL` in `.env.local`
- Replace logic inside `fetchDashboardData()` to call your endpoints.

## Structure
- `src/app/(dashboard)/dashboard/page.tsx`: main dashboard
- `src/components/dashboard/*`: dashboard widgets
- `src/components/ui/*`: minimal UI primitives
- `src/lib/types.ts`: domain types
- `src/lib/mock.ts`: mock data & basic advisories
- `src/lib/api.ts`: API adapter