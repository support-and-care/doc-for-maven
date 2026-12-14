# ADR 0001: Build the plugin catalogue with Next.js in the same repository as the docs

- Status: Proposed
- Date: 2026-12-14
- Related: issue #35, PR #40

## Context

We are building two websites:

- the Maven documentation, already built with Zensical
- the Maven plugin catalogue, a new site for finding and comparing plugins

They must stay separate websites.
We want them in one repository, because the plugin data we collect for the catalogue is also useful for the documentation, and we do not want to maintain it in two places.

The catalogue design needs:

- structured data per plugin (version, task, maintainer, links), refreshed regularly
- filtering, sorting and search by task (for example "run my tests")
- one page per plugin and category pages
- its own visual design, different from the documentation theme
- later, a way for others to submit a plugin

We had to decide which tool to build the catalogue with: Zensical or Next.js.

## Decision

We build the catalogue with Next.js, and keep Zensical for the documentation.
Both live in this repository:

```text
docs-site/       documentation (Zensical)
catalogue/       plugin catalogue (Next.js)
data/plugins/    plugin data, one YAML file per plugin, shared by both
```

Each site has its own folder with its own configuration and Dockerfile, and runs as its own service.
Only files shared by the whole repository stay at the root.
The plugin data lives at the repository root, so the documentation can use it later too.

## Options considered

### Zensical for the catalogue

- Good: one tool and one language (Python) for both sites.
- Bad: Zensical is made for Markdown documentation pages.
  We would need a script to turn the plugin data into Markdown before every build.
- Bad: filters, sorting and task-based search would be custom JavaScript added on top of the theme.
- Bad: the catalogue design differs from the documentation theme, so we would override the theme on most pages.

### Next.js for the catalogue (chosen)

- Good: reads the YAML plugin data directly and builds one page per plugin from it.
- Good: filters, search and a submission form are standard in React.
- Good: we build the catalogue's own design without fighting a theme.
- Good: Next.js, TypeScript and pnpm are our usual web stack.
- Bad: the repository needs a second toolchain (Node.js and pnpm) next to Python.

## Consequences

- Contributors working on the catalogue need Node.js 24 and pnpm; documentation contributors do not.
- Plugin data has one home, `data/plugins/`, and adding a plugin is a pull request with one YAML file.
- Both Docker images are built from the repository root, because the catalogue reads `data/`.
- The catalogue runs as a small Node.js server (`output: "standalone"`), while the documentation is served as static files.
- CI should build each site only when its own files (or `data/`) change.
