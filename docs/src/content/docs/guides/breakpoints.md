---
title: Breakpoints
description: The breakpoint map, the built-in presets, the three range helpers, and the exclusive upper bound.
---

The breakpoint map names the minimum width of each range in pixels. `up`, `down`, and `between`
read the map to build their queries.

## Provide the map

Register the map once at bootstrap with `provideBreakpoints`. Providing it again at a lower injector
level scopes or overrides the map for that subtree.

```ts title="app.config.ts"
import { type ApplicationConfig } from '@angular/core';
import { provideBreakpoints } from 'ngx-mq';

export const appConfig: ApplicationConfig = {
  providers: [provideBreakpoints({ sm: 640, md: 768, lg: 1024, xl: 1280 })],
};
```

Inject `MQ_BREAKPOINTS` to read the active map directly.

## Presets

Three providers register the breakpoints of a CSS framework instead of a custom map.

| Provider                      | Breakpoints                                         |
| ----------------------------- | --------------------------------------------------- |
| `provideTailwindBreakpoints`  | `sm: 640, md: 768, lg: 1024, xl: 1280, 2xl: 1536`   |
| `provideBootstrapBreakpoints` | `sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400`    |
| `provideMaterialBreakpoints`  | `sm: 600, md: 905, lg: 1240, xl: 1440` (Material 2) |

## Ranges

Each helper builds one query from the map. With `md: 768` and `lg: 1024`:

| Helper                | Query                                           | True while the width is |
| --------------------- | ----------------------------------------------- | ----------------------- |
| `up('md')`            | `(min-width: 768px)`                            | at or above 768         |
| `down('lg')`          | `(max-width: 1023.98px)`                        | below 1024              |
| `between('md', 'lg')` | `(min-width: 768px) and (max-width: 1023.98px)` | from 768 up to 1024     |

The lower bound is inclusive. The upper bound is exclusive. `down('md')` and `up('md')` therefore
never match at the same width.

```ts
import { Component } from '@angular/core';
import { between, down, up } from 'ngx-mq';

@Component({/* ... */})
export class Layout {
  readonly isMobile = down('md');
  readonly isTablet = between('md', 'lg');
  readonly isDesktop = up('lg');
}
```

## The exclusive upper bound

Exclusive bounds subtract an epsilon of 0.02 px from the breakpoint. `provideBreakpointEpsilon`
changes the value for the whole application. It accepts any number above 0 and up to 1.

```ts
import { provideBreakpointEpsilon } from 'ngx-mq';

provideBreakpointEpsilon(0.1);
```

## Per-call options

Every helper takes an options object as its last argument.

| Option      | Effect                                                                   |
| ----------- | ------------------------------------------------------------------------ |
| `ssrValue`  | The value the signal reports on the server. Overrides `provideSsrValue`. |
| `debugName` | The name Angular DevTools shows for the signal.                          |

```ts
readonly isDesktop = up('lg', { ssrValue: true, debugName: 'isDesktop' });
```
