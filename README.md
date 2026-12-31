# ngx-mq

Small, reactive, and SSR-safe media queries for Angular. Every breakpoint and media feature is a
`Signal<boolean>` backed by one shared `matchMedia` listener per query, released through
`DestroyRef` when its last reader goes away.

[![CI](https://img.shields.io/github/actions/workflow/status/martsinlabs/ngx-mq/ci.yml?branch=main&label=CI)](https://github.com/martsinlabs/ngx-mq/actions/workflows/ci.yml)
[![coverage](https://codecov.io/gh/martsinlabs/ngx-mq/branch/main/graph/badge.svg)](https://codecov.io/gh/martsinlabs/ngx-mq)
[![npm version](https://img.shields.io/npm/v/ngx-mq.svg)](https://www.npmjs.com/package/ngx-mq)
[![downloads](https://img.shields.io/npm/dm/ngx-mq.svg?label=downloads)](https://www.npmjs.com/package/ngx-mq)
[![minzip](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.npmjs.org%2Fngx-mq%2Flatest&query=%24.bundleSize&label=minzip)](https://www.npmjs.com/package/ngx-mq)

**[Documentation](https://martsinlabs.github.io/ngx-mq)** &middot; **[Live demo](https://martsinlabs.github.io/ngx-mq-demo/)**

[![The playground frame dragged by its handle through the Desktop, Phone, and Tablet widths, with the three breakpoint signals flipping under it](https://raw.githubusercontent.com/martsinlabs/ngx-mq/main/assets/readme-demo.gif)](https://martsinlabs.github.io/ngx-mq-demo/)

## Install

```bash
npm install ngx-mq
```

The major version follows Angular's. `ngx-mq@22` runs on Angular 22 and `ngx-mq@21` on Angular 21.
Angular 20 stays on `ngx-mq@3`.

Register the breakpoints once, at bootstrap:

```ts
// app.config.ts
import { type ApplicationConfig } from '@angular/core';
import { provideBreakpoints } from 'ngx-mq';

export const appConfig: ApplicationConfig = {
  providers: [provideBreakpoints({ sm: 640, md: 768, lg: 1024 })],
};
```

`provideTailwindBreakpoints`, `provideBootstrapBreakpoints`, and `provideMaterialBreakpoints`
register the presets of those frameworks instead.

## Usage

```ts
import { Component } from '@angular/core';
import { and, down, hover, up } from 'ngx-mq';

@Component({
  selector: 'app-shell',
  template: `
    @if (isDesktop()) {
      <app-sidebar />
    } @else {
      <app-bottom-nav />
    }
  `,
})
export class Shell {
  readonly isDesktop = up('lg');
  readonly isMobile = down('md');
  readonly showsHoverMenus = and(up('lg'), hover());
}
```

Call the helpers in an [injection context](https://angular.dev/guide/di/dependency-injection-context):
a field initializer, a constructor, or a provider factory.

## How it works

Each helper builds one media query and reads it through a registry shared by the whole
application. The registry keeps one `MediaQueryList` and one signal per distinct query, however
many components ask for it. The listener goes away once the last reader's `DestroyRef` fires.
`and`, `or`, and `not` combine signals without creating listeners of their own. On the server,
where `matchMedia` does not exist, every helper returns a static signal instead.

The package weighs 1.93 kB minified and gzipped, measured by `npm run size`, with no RxJS inside.

## API

| Helper                                                             | Query                                               |
| ------------------------------------------------------------------ | --------------------------------------------------- |
| `up(bp)`                                                           | `(min-width: <bp>px)`                               |
| `down(bp)`                                                         | `(max-width: <bp>px)`, exclusive                    |
| `between(minBp, maxBp)`                                            | both bounds, the upper one exclusive                |
| `orientation('portrait' \| 'landscape')`                           | `(orientation: ...)`                                |
| `colorScheme('light' \| 'dark')`                                   | `(prefers-color-scheme: ...)`                       |
| `displayMode('standalone' \| ...)`                                 | `(display-mode: ...)`                               |
| `reducedMotion()`                                                  | `(prefers-reduced-motion: reduce)`                  |
| `prefersContrast('more' \| 'less' \| 'no-preference' \| 'custom')` | `(prefers-contrast: ...)`                           |
| `forcedColors('active' \| 'none')`                                 | `(forced-colors: ...)`                              |
| `hover()`, `anyHover()`                                            | `(hover: hover)`, `(any-hover: hover)`              |
| `pointer('fine' \| 'coarse' \| 'none')`, `anyPointer(...)`         | `(pointer: ...)`, `(any-pointer: ...)`              |
| `colorGamut('srgb' \| 'p3' \| 'rec2020')`                          | `(color-gamut: ...)`                                |
| `matchMediaSignal(query)`                                          | the query as written                                |
| `and(...signals)`, `or(...signals)`, `not(signal)`                 | composition on the signal level, no extra listeners |

Every helper takes `{ ssrValue, debugName }` as its last argument. Exclusive upper bounds subtract
0.02 px, which `provideBreakpointEpsilon` adjusts. The subtraction keeps `down('md')` and `up('md')`
from matching at the same width.

## Server-side rendering

Every signal reports `false` on the server until the app hydrates. `provideSsrValue(true)` changes
the default for the whole app. Passing `{ ssrValue: true }` to a helper changes it for one signal.

## Support

Ask questions in [Discussions](https://github.com/martsinlabs/ngx-mq/discussions) and report bugs
in [Issues](https://github.com/martsinlabs/ngx-mq/issues). Vulnerabilities go through the private
advisory form described in [SECURITY.md](https://github.com/martsinlabs/ngx-mq/blob/main/SECURITY.md).

## Contributing

[CONTRIBUTING.md](https://github.com/martsinlabs/ngx-mq/blob/main/CONTRIBUTING.md) covers the setup,
the checks, and the branch model. [ARCHITECTURE.md](https://github.com/martsinlabs/ngx-mq/blob/main/ARCHITECTURE.md)
explains the registry and the SSR path.

## License

[MIT](./LICENSE) © Martsin Labs

## Sponsors

<a href="https://sentry.io"><img src="https://raw.githubusercontent.com/getsentry/sentry/7b65f0f23d7eb5ccc035b12776bf5d8f3d9f8965/static/images/logo-sentry.svg" width="120" alt="Sentry" /></a>
