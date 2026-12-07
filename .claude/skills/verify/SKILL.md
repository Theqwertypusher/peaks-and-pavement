---
name: verify
description: Check that the site is correct before calling work done. Use after any change, before committing, or when the user asks to verify, check or test the site.
---

# Verify

1. `pnpm check`. Fix every error at its cause. Never disable a rule, skip a test or add `@ts-expect-error` to get green; if a rule seems wrong, stop and tell the user.
2. `pnpm build`.
3. `pnpm test:e2e`. Locally, set `CHROME_PATH` if Playwright's browser is not installed.
4. For visual changes, open `/gallery` at 390px and 1280px wide (or the screenshots attached to the Playwright report) and look for broken layout, overflow and unreadable contrast.
5. Report what passed, what you looked at, and anything you could not check.
