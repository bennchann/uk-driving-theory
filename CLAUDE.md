# CLAUDE.md — project context & session handoff

> Read this first. It tells a new session where the project stands so the user doesn't
> have to re-explain. For full feature/architecture detail see [README.md](README.md).

## What this is

An installable **PWA for revising the UK Driving Theory Test** — learn by topic, timed mock
exams, traffic-signs library, and hazard perception. React + TypeScript + Vite, Tailwind,
Zustand (persisted to `localStorage`). Progress is **on-device only — no backend, no
accounts**.

## Status (as of 2026-06-16): COMPLETE, PUSHED, DEPLOYED

- ✅ Full app built — all 4 modes, all routes, PWA offline support, light/dark themes.
- ✅ **~152 original questions** across all **14 DVSA topics** (`src/data/questions/<topic>.ts`).
- ✅ Quality gates pass: `npm run typecheck` clean, `npm run build` OK, **22 Vitest tests pass**.
- ✅ Git repo initialised; pushed to GitHub: **https://github.com/bennchann/uk-driving-theory** (public, `main`).
- ✅ **Deployed to the user's Alibaba Cloud (ECS) server** as a static site (built `dist/` served by nginx).

The app is finished. Future work is enhancement, not completion.

## Hard constraint — question content & copyright

The official DVSA exam question bank is **copyrighted and not republished since 2012**. This
app must **never reproduce it**. All questions/explanations/sign meanings are **original work
derived from The Highway Code** (Crown copyright, Open Government Licence v3.0). Keep any new
content original and Highway-Code-based. This is an independent study aid, not DVSA-affiliated.

## Commands

```bash
npm run dev        # dev server → http://localhost:5173
npm run build      # typecheck + production build → dist/
npm run preview    # serve the production build
npm test           # 22 unit/component tests (Vitest)
npm run typecheck  # type-check only
```

## Architecture quick map (detail in README "Project structure")

- `src/data/` — content: `topics.ts`, `questions/<topic>.ts` (+ `index.ts` aggregator), `signs/`, `hazard/`.
- `src/lib/` — pure logic (unit-tested): `scoring`, `spacedRepetition` (Leitner boxes), `hazardScoring` (5→1 window + spam guard), `prepareQuestions`, `stats`.
- `src/components/` — `QuizRunner`/`QuestionView` (one engine drives Learn/Practice/Mock), `SignGraphic` (SVG signs), `HazardPlayer`, layout/nav.
- `src/routes/` — Dashboard, Learn, Practice, Mock(+Run/Result), Signs, Hazard(+Play), Progress, Settings, More.
- `src/store/progress.ts` — Zustand + persist (key `uk-theory-progress`).

### Conventions that matter
- Routing is **`HashRouter`** and Vite `base: './'` — deploys to any sub-path **without nginx rewrites**.
- Question schema + how to add content: see README "Adding content". `tests/data.test.ts` enforces unique ids & valid `correctIndices`.

## Deployment notes (Alibaba ECS)

Static build served by nginx. To redeploy after changes: push, then on the server
`git pull && npm install && npm run build` and serve `dist/`.
- **HTTPS is required for the installable/offline PWA layer** (service workers need HTTPS or
  localhost). Over plain HTTP it still works as a normal website. Use certbot/Let's Encrypt once
  a domain is attached.
- Ensure the ECS **Security Group** opens ports 80/443.

## Environment gotchas (Windows)

- **`npm` in the user's PowerShell fails** with an execution-policy error (`npm.ps1` blocked).
  Workarounds: use `npm.cmd ...`, or run once `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
  (Tool-invoked npm here was unaffected.)
- **GitHub CLI** is installed as a **portable binary** (winget MSI needed admin and failed):
  `C:\Users\benja\AppData\Local\gh-cli\bin\gh.exe`, added to user PATH. `gh` is authenticated
  as **`bennchann`** (ssh, `repo` scope).

## Ideas / not yet done (optional)

- Expand the question bank beyond ~152 (structure makes this trivial).
- More signs (add to `src/data/signs/index.ts` + a `case` in `SignGraphic.tsx`).
- Real hazard-perception video clips (drop into `public/clips/` + `clips.json` — legal footage only).
- CI: a GitHub Actions workflow to auto-build and deploy `dist/` to the server on push.
