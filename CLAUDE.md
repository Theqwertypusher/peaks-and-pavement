# Landing page boilerplate

Single-page marketing site for one client. Astro (static output) with React islands, Tailwind, strict TypeScript and the Vite+ toolchain, deployed to Cloudflare Workers. The only server code is the lead form endpoint.

Read `CONTEXT.md` for the vocabulary (Site Config, Section, Island, Lead) and `docs/adr/` before changing a decision recorded there. `TEMPLATE.md` lists what changes per client.

## Commands

- `pnpm dev`: dev server at http://localhost:4321, Component Gallery at `/gallery`
- `pnpm check`: Astro type check, then lint, format and type check (Vite+), then unit tests. Run after every change; it must pass before you stop.
- `pnpm fix`: auto-fix format and lint issues
- `pnpm test:e2e`: Playwright smoke test against a production build
- Never run `wrangler deploy`. Deploys happen in CI only.

## Where things go

- `src/site/`: everything that changes per client (`content.ts`, `theme.css`, `assets/`). Client copy, links and contact details live here and nowhere else. `src/lib/site.ts` is the schema that validates it.
- `src/pages/` and `src/gallery/`: the only places that read Site Config. Pages order the sections and pass each one its slice as props.
- `src/components/atoms` → `molecules` → `organisms`: imports flow in that direction only. Organisms ("sections") never import other organisms. Lint enforces this.
- `src/lead/`: all lead form rules (validation, bot check, email). `src/actions/` only wires Cloudflare into it.
- New components go on the Component Gallery page (`src/gallery/Gallery.astro`).

## Rules

- `.astro` by default. Use `.tsx` only for something interactive, or an atom the form needs.
- A component is an island only where it gets `client:visible` or `client:idle`. Never hydrate a static section.
- Validate unknown data with Zod. No `any`, no `as` casts, no `!`.
- Comments are banned unless prefixed `WHY:` and explaining a non-obvious reason. Never describe what the code does or what you changed.
- Don't add dependencies. Ask first.
- Never weaken a check to get green: no lint disables, no `@ts-expect-error`, no `.skip`. If a rule seems wrong, stop and say so.

## Done means

`pnpm check` passes, `pnpm build` succeeds, and for visual changes you have looked at `/gallery` at mobile and desktop width.

## Agent skills

### Issue tracker

Issues live in this repo's GitHub Issues (`Theqwertypusher/peaks-and-pavement`), managed with the `gh` CLI as the `Theqwertypusher` account. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` plus `docs/adr/` at the repo root. See `docs/agents/domain.md`.
