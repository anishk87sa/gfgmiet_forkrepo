# GeeksforGeeks Campus Body MIET

The public website for the MIET campus body. Browse events, the team, free courses, and learning roadmaps at [gfgmiet.vercel.app](https://gfgmiet.vercel.app/). Resource bookmarks and roadmap progress are stored in the visitor’s browser.

## Local development

Use Node.js 24. The site runs without environment credentials or a database.

```sh
npm ci
npm run dev
```

Open [localhost:3100](http://localhost:3100). Verify a change with the following commands.

```sh
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
```

Playwright uses a separate Next.js development output directory. Set `BASE_URL` to test an already-running site.

## Content

Update the team in `src/content/team.ts`, events in `src/content/events.ts`, the learning catalog in `src/content/learning.ts`, and roadmaps in `src/content/roadmaps.ts`. Preserve existing learning IDs so saved progress and bookmarks continue to work.

Event details come from [the Geeks2Code content record](docs/content/geeks2code-2026.md). For campus and privacy enquiries, use [gfg.campus.body.miet@gmail.com](mailto:gfg.campus.body.miet@gmail.com).
