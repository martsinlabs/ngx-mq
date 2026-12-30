# Contributing to ngx-mq

Thanks for your interest in improving `ngx-mq`. This guide covers the setup, the workflow, and the
branch model. Pull requests following it pass CI on the first try.

## Prerequisites

Node.js 22.22 or later with its bundled npm. Angular 22 requires this version. CI runs on Node 22.

## Getting started

Fork the repository first. The pull request then comes from a branch on your fork.

```bash
# Clone your fork
git clone https://github.com/<your-username>/ngx-mq.git
cd ngx-mq
npm install

# Build the library in watch mode...
npm run build:watch

# ...and run the demo app against it in a second terminal
cd demo
npm start
```

## Project structure

| Path                 | Purpose                                                       |
| -------------------- | ------------------------------------------------------------- |
| `src/lib`            | Library source (public API, providers, tokens, registry)      |
| `src/index.ts`       | Public entry point. Anything exported here is part of the API |
| `docs/`              | The docs site, an Astro Starlight app with the API reference  |
| `demo/`              | Standalone Angular app for manual testing                     |
| `scripts/`           | Release tooling run by the publish workflow                   |
| `.github/workflows/` | CI, the docs site deployment, and publishing to npm           |

The internal design (the query registry, lifecycle, and SSR handling) is in
[ARCHITECTURE.md](./ARCHITECTURE.md).

## Development workflow

| Command                 | What it does                                     |
| ----------------------- | ------------------------------------------------ |
| `npm run build`         | Build the library with ng-packagr                |
| `npm run build:watch`   | Rebuild on change                                |
| `npm test`              | Run the Vitest suite once                        |
| `npm run test:watch`    | Run Vitest in watch mode                         |
| `npm run test:coverage` | Run tests with coverage                          |
| `npm run lint`          | Lint with ESLint                                 |
| `npm run lint:fix`      | Lint and auto-fix                                |
| `npm run format`        | Format with Prettier                             |
| `npm run format:check`  | Report files Prettier would change               |
| `npm run size`          | Check the gzipped bundle against the size budget |
| `npm run docs`          | Build the docs site into `docs/dist`             |
| `npm run docs:dev`      | Serve the docs site with live reload             |

## Before you open a pull request

CI runs lint, the format check, tests with coverage, the build, the size check, and the docs build.
Run them locally to match:

```bash
npm run lint
npm run format:check
npm run test:coverage
npm run build
npm run size
npm run docs
```

Please also:

- Add or update tests for any behavior change. Coverage stays at 100%.
- Update the README and the TSDoc comments when you change the public API.
- Keep changes focused: one logical change per pull request.

## Commit and branch conventions

Use short, type-prefixed branch names:

```
feat/add-prefers-contrast
fix/ssr-default-value
docs/update-recipes
```

Write commits in [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0) style:

```
<type>(optional scope): short description
```

Common types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.

## Branch model and versions

The major version of `ngx-mq` follows Angular's. `ngx-mq@22` runs on Angular 22. The package's own
changes bump the minor and patch versions within the line. Each line opens when its Angular major
ships and closes when Angular ends support for it.

| Branch | Angular | Status                                     |
| ------ | ------- | ------------------------------------------ |
| `main` | next    | Development. Every pull request lands here |
| `22.x` | 22      | Current release line, npm tag `latest`     |
| `21.x` | 21      | Fixes only, npm tag `v21-lts`              |

Open pull requests against `main`. Maintainers cherry-pick fixes into the release lines. The
`3.x.x`, `2.x.x`, and `1.x.x` branches hold the releases for Angular 20 and older and receive no
further changes.

Each release is a tag `v<major>.<minor>.<patch>` on the line's branch. The CHANGELOG lists what the
release contains. The tag starts the publish workflow, which builds the package, stamps the measured
bundle size into the shipped manifest as `bundleSize` through `scripts/stamp-bundle-size.mjs`, and
publishes it to npm with provenance. The README size badge reads the field from the registry.

## Reporting issues

Found a bug or have a feature request? Please
[open an issue](https://github.com/martsinlabs/ngx-mq/issues) with a minimal reproduction (a
StackBlitz link is ideal) and the Angular and `ngx-mq` versions you are using.
