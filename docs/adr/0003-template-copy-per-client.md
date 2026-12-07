# 3. Each client site is a copy of the template

Client sites start as a copy of this repo, made by `/new-project`, with fresh git history and the template kept as a `template` remote. `.template-version` records which template commit the copy came from.

The alternatives were a shared component package or a monorepo of client sites. Both add publishing and version management that do not pay off with only a few clients.

Consequences: a template fix reaches client sites by hand (diff the template since `.template-version`, apply structural changes, never `src/site/`). Revisit when there are around five live clients and the same fix keeps being copied.
