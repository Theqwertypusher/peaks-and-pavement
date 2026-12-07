# Turning this template into a client site

Run `/new-project` in Claude Code. It does all of this; this file is the checklist it follows.

## Changes per client

| What                                       | Where                                                           |
| ------------------------------------------ | --------------------------------------------------------------- |
| Copy, links, phone, SEO, FAQ, testimonials | `src/site/content.ts` (set `templateDemo: false`)               |
| Brand colors, fonts, radius                | `src/site/theme.css`                                            |
| Logo, hero and OG images                   | `src/site/assets/`, `public/og-image.png`, `public/favicon.svg` |
| Worker name, lead recipient, CC, sender    | `wrangler.jsonc` (`name`, `vars`)                               |
| Turnstile site key                         | `src/site/content.ts` (`contact.turnstileSiteKey`)              |
| Package name                               | `package.json`                                                  |

Everything else is structure. Change it in the template first, then bring the change to client sites.

## Setup in the client's Cloudflare account

The client owns the account and adds the developer as a member.

1. Add the client's domain to Cloudflare and move its DNS there.
2. Email Service: onboard the domain as a sending domain, then verify the client's inbox and the developer's CC inbox as destination addresses. On the free Workers plan, email only reaches verified addresses.
3. Turnstile: create a widget for the domain. Put the site key in `content.ts` and the secret in the Worker: `wrangler secret put TURNSTILE_SECRET`.
4. Create an API token with "Edit Cloudflare Workers" permission and save it, with the account ID, as GitHub secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
5. Push to `main`. CI checks, builds and deploys. Attach the domain to the Worker under Workers → Settings → Domains.

## Never

- Deploy with `templateDemo: true`. CI refuses.
- Put secrets in `wrangler.jsonc` or the repo. Turnstile's secret goes in `wrangler secret`, local ones in `.dev.vars`.
