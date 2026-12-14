# Maven documentation (Zensical)

Static docs for Maven, built with [Zensical](https://zensical.org/).
All commands below run in this `docs-site/` folder.

## Setup

1. Python 3.14+ (or match your environment).
2. Create a virtualenv and install Zensical:

For Linux/Mac:

```sh
python3 -m venv .venv
source .venv/bin/activate
pip install zensical
```

For Windows CMD:

```sh
python -m venv .venv
.venv/bin/activate.bat
pip install zensical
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

```sh
source .venv/bin/activate
zensical serve
```

Open the URL Zensical prints (usually `http://localhost:8000/`).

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

## Planning documents

- [information-architecture.md](information-architecture.md): the planned structure of the documentation.
- [writing-guide.md](writing-guide.md): the rules for each type of content.

## GitHub Pages

In the repo **Settings → Pages**, set the source to **Deploy from a branch** and choose **`gh-pages`** (root). The workflow publishes production to the site root and PR previews to `pr/<number>/`.
