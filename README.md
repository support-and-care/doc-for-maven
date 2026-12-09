# Maven documentation (Zensical)

Static docs for Maven, built with [Zensical](https://zensical.org/).

## Setup

1. Python 3.14+ (or match your environment).
2. Node (optional, needed for markdown linting configured as pre-commit hook)
3. Create a virtualenv and install Zensical:

For Linux/Mac:

```sh
python3 -m venv .venv
source .venv/bin/activate
pip install zensical pre-commit
pre-commit install
```

For Windows CMD:

```sh
python -m venv .venv
.venv/bin/activate.bat
pip install zensical pre-commit
pre-commit install
```

You can deactivate the virtualenv with:

For Linux/Mac:

```sh
deactivate
```

For Windows:

```sh
deactivate.bat
```

## Run locally

### Zensical

```sh
source .venv/bin/activate
zensical serve
```

Open the URL Zensical prints (usually `http://localhost:8000/`).

### Trigger Pre-Commit Hook manually

If you want to run the pre-commit hook manually for all changed file, call

```sh
pre-commit run
```

If you want to run the pre-commit hook manually for all files in the repository, call:

```sh
pre-commit run --all-files
```

## Plugin catalogue

The plugin catalogue is a separate website in `catalogue/`, built with Next.js.
Plugin data lives in `data/plugins/`, one YAML file per plugin, so both sites can use it.

```text
docs/            documentation (Zensical)
catalogue/       plugin catalogue (Next.js)
data/plugins/    plugin data shared by both
```

Run the catalogue locally (needs Node.js 24 and pnpm, e.g. `corepack enable pnpm`):

```sh
cd catalogue
pnpm install
pnpm dev         # http://localhost:3000/
```

Run both sites in containers:

```sh
docker compose up --build   # docs on http://localhost:8086/, catalogue on http://localhost:3000/
```

Each site has its own Dockerfile: `Dockerfile` for the docs and `catalogue/Dockerfile` for the catalogue.
Both are built from the repository root, because the catalogue needs `data/`.

## Writing a blog post

Add a Markdown file to `docs/blog/posts/`.
It needs a `date` in its front matter; `categories` are optional, and `draft: true` keeps it out of the published site.
Put `<!-- more -->` after the intro to mark the end of the excerpt shown on the blog index.

```markdown
---
date: 2026-11-27
categories:
  - Announcements
---

# Post title

Intro paragraph.

<!-- more -->

Rest of the post.
```

## GitHub Pages

In the repo **Settings → Pages**, set the source to **Deploy from a branch** and choose **`gh-pages`** (root). The workflow publishes production to the site root and PR previews to `pr/<number>/`.
