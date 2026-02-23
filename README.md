# NovaPanel

A dashboard I built for managing admin stuff. Uses Next.js 14 with the new app router.

## What is this?

Basically a clean admin panel with some nice animations and dark mode. Started this as a side project to learn the new Next.js patterns.

## Features

- Dark/light theme (uses next-themes)
- Fake login (just stores token in localStorage, don't use in prod lol)
- Dashboard with some charts and KPI cards
- User table with sorting/filtering
- Settings page
- Command palette (Cmd+K)

## Stack

- Next.js 14
- TypeScript
- Tailwind
- shadcn/ui
- Framer Motion
- Recharts
- TanStack Table

## Setup

```bash
npm install
npm run dev
```

Then go to http://localhost:3000

## Login

Just type anything for email/password, it's fake auth.

## Structure

```
app/          - pages
components/   - react components
lib/          - utils and mock data
hooks/        - custom hooks
store/        - zustand store
```

## Notes

- All data is mocked in `lib/mock.ts`
- Auth is fake, just for demo
- Animations respect prefers-reduced-motion

## TODO

- [ ] Add real API integration
- [ ] Implement actual auth
- [ ] Add more pages
- [ ] Write tests
- [ ] Better error handling

## License

MIT - see LICENSE file

## Disclaimer

This is just a demo project with fake data. Not affiliated with any company.
