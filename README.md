# Maven documentation and plugin catalogue

This repository holds two separate websites: the Maven documentation and the Maven plugin catalogue.

```text
docs-site/       documentation (Zensical), see docs-site/README.md
catalogue/       plugin catalogue (Next.js)
data/            plugin data shared by both (plugins.yaml)
adr/             architecture decision records
```

## Pre-commit hook

Markdown files are linted with a pre-commit hook.
It needs Python and Node:

```sh
pip install pre-commit
pre-commit install
```

If you want to run the pre-commit hook manually for all changed file, call

```sh
pre-commit run
```

If you want to run the pre-commit hook manually for all files in the repository, call:

```sh
pre-commit run --all-files
```

## Documentation

See [docs-site/README.md](docs-site/README.md) for how to set up, run and write the documentation.

## Plugin catalogue

The plugin catalogue is a separate website in `catalogue/`, built with Next.js.
Plugin data lives in `data/plugins.yaml`, one YAML file for all plugins, so both sites can use it.
The catalogue shows the plugins in the order of that file.

Run the catalogue locally (needs Node.js 24 and pnpm, e.g. `corepack enable pnpm`):

```sh
cd catalogue
pnpm install
pnpm dev         # http://localhost:3000/
```

## Run both sites

Run both sites in containers:

```sh
docker compose up --build   # docs on http://localhost:8086/, catalogue on http://localhost:3000/
```

Each site has its own Dockerfile: `docs-site/Dockerfile` for the docs and `catalogue/Dockerfile` for the catalogue.
Both are built from the repository root, so they can read `data/`.
