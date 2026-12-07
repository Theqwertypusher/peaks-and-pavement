# astro-boiler-plate

Template for client landing pages: one fast, static marketing page with a lead form that emails the client.

**Stack:** Astro (static) + React islands · Tailwind · strict TypeScript · Vite+ (Oxlint, Oxfmt, Vitest) · Playwright · Cloudflare Workers, Email Sending and Turnstile · pnpm

## Start a client site

```sh
gh repo clone Theqwertypusher/astro-boiler-plate acme-landing -- --depth 1
cd acme-landing && claude
```

Then run `/new-project` and give it the client brief. `TEMPLATE.md` lists what it changes and the Cloudflare setup the client's account needs.

## Develop

```sh
pnpm install
cp .dev.vars.example .dev.vars
pnpm dev        # http://localhost:4321, gallery at /gallery
pnpm check      # types, lint, format, unit tests
pnpm test:e2e   # Playwright smoke test on a production build
```

## Layout

```
src/site/          per-client: content.ts, theme.css, assets/
src/lib/site.ts    schema that validates Site Config
src/pages/         the landing page and 404
src/components/    atoms → molecules → organisms (sections)
src/lead/          lead form rules: validate, bot check, email
src/actions/       Astro Action wiring Cloudflare into src/lead
src/gallery/       dev-only Component Gallery
lint/              custom lint rules (comment policy)
docs/adr/          decisions and why
```

Agents: read `CLAUDE.md` and `CONTEXT.md`.
