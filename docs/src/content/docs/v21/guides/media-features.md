---
title: Media features
description: One helper per media feature, plus a raw query helper for everything else.
---

Every media feature helper returns a `Signal<boolean>` for one CSS media feature. Call it inside an
injection context, as with the breakpoint helpers.

## Helpers

| Helper                                                             | Query                              |
| ------------------------------------------------------------------ | ---------------------------------- |
| `orientation('portrait' \| 'landscape')`                           | `(orientation: ...)`               |
| `colorScheme('light' \| 'dark')`                                   | `(prefers-color-scheme: ...)`      |
| `displayMode('standalone' \| ...)`                                 | `(display-mode: ...)`              |
| `reducedMotion()`                                                  | `(prefers-reduced-motion: reduce)` |
| `prefersContrast('more' \| 'less' \| 'no-preference' \| 'custom')` | `(prefers-contrast: ...)`          |
| `forcedColors('active' \| 'none')`                                 | `(forced-colors: ...)`             |
| `hover()`                                                          | `(hover: hover)`                   |
| `anyHover()`                                                       | `(any-hover: hover)`               |
| `pointer('fine' \| 'coarse' \| 'none')`                            | `(pointer: ...)`                   |
| `anyPointer('fine' \| 'coarse' \| 'none')`                         | `(any-pointer: ...)`               |
| `colorGamut('srgb' \| 'p3' \| 'rec2020')`                          | `(color-gamut: ...)`               |

`displayMode` accepts `browser`, `fullscreen`, `standalone`, `minimal-ui`, `window-controls-overlay`,
and `picture-in-picture`.

```ts
import { Component } from '@angular/core';
import { colorScheme, hover, reducedMotion } from 'ngx-mq';

@Component({/* ... */})
export class Shell {
  readonly prefersDark = colorScheme('dark');
  readonly canHover = hover();
  readonly reduceMotion = reducedMotion();
}
```

## Any other query

`matchMediaSignal` takes a raw CSS media query for features without a dedicated helper.

```ts
import { matchMediaSignal } from 'ngx-mq';

readonly isRetina = matchMediaSignal('(min-resolution: 2dppx)');
```

## Per-call options

Every helper takes `{ ssrValue, debugName }` as its last argument. `ssrValue` sets what the signal
reports on the server for this one call. `debugName` names the signal in Angular DevTools.
[Server-side rendering](../ssr/) covers the server value in full.
