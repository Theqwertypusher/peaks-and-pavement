# 2. Leads are emailed with Cloudflare Email Sending to verified recipients only

The lead form needs a server to send email. Hosting is already Cloudflare Workers, and Cloudflare Email Sending is free on the Workers Free plan when every recipient is a verified destination address in the account.

A lead email always goes to the same two people: the client and the developer (CC). Both are verified once per client, so the free tier fits exactly, with no third-party email provider and no API key.

Consequences: the site cannot email arbitrary addresses, so there is no automatic "thanks" email to the visitor; the on-page confirmation replaces it. If a client needs that, upgrade them to Workers Paid or add a Resend sender behind the same `sendEmail` seam in `src/lead/`. Do not build that second sender until a client needs it.
