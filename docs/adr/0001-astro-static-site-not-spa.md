# 1. Astro static site, not a single-page app

Client sites are marketing landing pages. A React SPA sends an empty HTML shell, so link previews (iMessage, LinkedIn, Slack) show nothing, crawlers that do not run JavaScript see nothing, and visitors on slow phones see a blank screen until the bundle runs.

We use Astro: every page is pre-rendered to HTML at build time, and React runs only in islands that need it (the lead form, the mobile menu). This keeps React for interactive parts while shipping almost no JavaScript.

Consequences: `.astro` is the default component format. Sharing state between islands needs a small store, which landing pages rarely need. A site that grows into a logged-in app should start from a different template.
