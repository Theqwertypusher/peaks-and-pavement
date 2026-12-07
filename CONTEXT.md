# Context

Glossary for this repo. Use these words, with these meanings, in code, docs and conversation.

**Client**: the business a site is built for. One client, one repo, one Cloudflare account that the client owns.

**Landing Page**: the single public page of a client site. Not an app: no logins, no user data beyond Leads.

**Site Config**: everything that differs between clients, kept in `src/site/` and validated by one schema. Copy, links, contact details, theme and images. _Avoid_: settings, content file.

**Section**: a full-width block of the Landing Page (Hero, Features, Testimonials, FAQ, CTA Banner, Lead Form, Footer). In code, Sections are the `organisms/` level. _Avoid_: block, module.

**Atom / Molecule / Organism**: the component levels. Atoms are the smallest pieces, Molecules combine atoms, Organisms are Sections. Imports only flow upward.

**Island**: a component that runs JavaScript in the visitor's browser, created by a `client:` directive where it is used. Everything else ships as plain HTML.

**Lead**: a message a visitor sends through the Lead Form, delivered by email to the Client with the developer copied.

**Component Gallery**: the dev-only page at `/gallery` showing every component with the current Site Config. _Avoid_: kitchen sink, storybook.

**Template**: this boilerplate, before it has been turned into a Client site with `/new-project`. Its Site Config is a fictional demo business and is flagged `templateDemo: true`.
