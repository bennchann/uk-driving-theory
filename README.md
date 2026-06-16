# UK Driving Theory Test — Practice App

An installable, offline-first web app (PWA) for revising the **UK Driving Theory Test**.
Study by topic, take timed mock exams, learn road signs, and practise hazard perception —
all on your phone or in the browser, with your progress stored privately on your device.

> **Honesty note:** The official DVSA exam questions are copyrighted and have not been
> published since 2012, so this app does **not** reproduce them. All questions, explanations
> and sign meanings are original material written from **The Highway Code** (© Crown
> copyright, [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/)).
> It is an independent study aid, not affiliated with or endorsed by the DVSA.

## Features

- **Learn by topic** — all 14 official DVSA categories, each answer with an explanation and
  the relevant Highway Code rule.
- **Practice** — random drills or a smart **weak-area** mode driven by spaced repetition.
- **Mock test** — 50 questions, 57-minute timer, 43/50 pass mark, flag & review, full
  answer review at the end.
- **Traffic signs library** — searchable, filterable road signs drawn as crisp SVG.
- **Hazard perception** — canvas-animated clips with the real 5→1 sliding-window scoring and
  anti-spam guard. Add your own video clips too.
- **Progress tracking** — per-topic mastery, test-readiness and mock history, saved locally.
- **PWA** — installable to the home screen, works fully offline, light/dark themes.

## Tech stack

Vite · React · TypeScript · Tailwind CSS · React Router · Zustand (persisted to
`localStorage`) · vite-plugin-pwa · Vitest + Testing Library.

## Getting started

```bash
npm install        # install dependencies
npm run dev        # start the dev server (http://localhost:5173)
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build locally
npm test           # run the unit/component tests
npm run typecheck  # type-check only
```

Requires Node 18+ (developed on Node 24).

## Project structure

```
src/
  components/   UI: Layout/Nav, QuizRunner, QuestionView, SignGraphic, HazardPlayer, ...
  routes/       Pages: Dashboard, Learn, Practice, Mock, Signs, Hazard, Progress, Settings
  data/
    topics.ts           the 14 categories
    questions/<topic>.ts the question bank (one file per topic) + index.ts aggregator
    signs/              road-sign data (SVG drawn by components/SignGraphic.tsx)
    hazard/             canvas scenarios + renderers + user-clip loader
  lib/          pure logic: scoring, spacedRepetition, hazardScoring, prepareQuestions, stats
  store/        progress.ts (Zustand + persist)
tests/          Vitest specs for the logic and the quiz flow
public/icons/   app icons (SVG)
public/clips/   optional user-supplied hazard videos + clips.json
```

## Adding content

**Questions** — open `src/data/questions/<topic>.ts` and add an object:

```ts
{
  id: 'rules-013',                 // unique, kebab id
  topicId: 'rules-of-the-road',
  question: 'Your question text?',
  options: ['A', 'B', 'C', 'D'],
  correctIndices: [1],             // index/indices of the correct option(s)
  explanation: 'Why this is correct.',
  highwayCodeRefs: ['Rule 123'],   // optional
  signId: 'stop',                  // optional: show a sign with the question
}
```

The `tests/data.test.ts` spec validates unique ids and correct-index ranges.

**Signs** — add an entry to `src/data/signs/index.ts` and a matching `case` in
`src/components/SignGraphic.tsx`.

**Hazard clips** — see `public/clips/README.md`. Drop an `.mp4` into `public/clips/` and add
an entry to `public/clips/clips.json`. Only use footage you are legally allowed to use.

## Deployment

It's a static site — `npm run build` outputs `dist/`, deployable free to Netlify, Vercel or
GitHub Pages. The app uses `HashRouter` and a relative base, so it works from any sub-path
without server rewrites.

## Licensing & attribution

- Question content, explanations and sign meanings: original work derived from
  **The Highway Code**, © Crown copyright, Open Government Licence v3.0.
- Road-sign and app artwork: original SVG created for this project.
- This project does not include or reproduce the official DVSA/TSO question bank or the
  official hazard perception clips.

Always confirm current rules against the latest [Highway Code](https://www.gov.uk/guidance/the-highway-code).
