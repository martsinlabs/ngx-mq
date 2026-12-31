---
title: Compared with CDK BreakpointObserver
description: Where ngx-mq and the Angular CDK BreakpointObserver differ, in one table and one example.
---

`BreakpointObserver` from `@angular/cdk/layout` is the Angular team's reactive breakpoint API. Both
libraries sit on `window.matchMedia`. The table shows where they differ, checked against
`@angular/cdk` 22.3.6.

## At a glance

|                   | CDK `BreakpointObserver`                                   | ngx-mq                                                                     |
| ----------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------- |
| Result            | `Observable<BreakpointState>`, `toSignal` for the template | `Signal<boolean>`, read in the template                                    |
| Breakpoint names  | fixed `Breakpoints` constants                              | your map, or the Tailwind, Bootstrap, and Material presets                 |
| Media features    | the query string, written by hand                          | typed helpers such as `colorScheme` and `pointer`, plus `matchMediaSignal` |
| Combining queries | `observe([a, b])` reports whether any query matched        | `and`, `or`, and `not` over any boolean signals                            |
| Change delivery   | one macrotask after the flip, through `debounceTime(0)`    | synchronous, inside the `change` event                                     |
| Listeners         | one per active subscription                                | one per distinct query, shared by every reader, released with the last one |
| Server            | every query reports `false`                                | `false` by default, `provideSsrValue` or `ssrValue` chooses                |
| Size, min+gzip    | 1.75 kB, 6.95 kB with its RxJS imports bundled             | 1.93 kB, no RxJS                                                           |

Sizes come from size-limit at gzip level 9 with `@angular/core` and `@angular/common` left out of
the bundle.

## The same component twice

With the Tailwind preset, where `lg` is 1024 pixels, both components read the same query.

```ts title="shell.component.ts"
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { map } from 'rxjs';

@Component({/* ... */})
export class Shell {
  private readonly observer = inject(BreakpointObserver);

  readonly isDesktop = toSignal(this.observer.observe('(min-width: 1024px)').pipe(map(state => state.matches)), {
    requireSync: true,
  });
}
```

```ts title="shell.component.ts"
import { Component } from '@angular/core';
import { up } from 'ngx-mq';

@Component({/* ... */})
export class Shell {
  readonly isDesktop = up('lg');
}
```

## Moving from CDK

Provide the CDK widths as the map. `down('sm')` then builds the `Breakpoints.XSmall` query,
`between('sm', 'md')` the `Breakpoints.Small` query, and `up('xl')` the `Breakpoints.XLarge` query,
string for string. The `Handset`, `Tablet`, and `Web` constants work unchanged through
`matchMediaSignal`.

```ts title="app.config.ts"
import { provideBreakpoints } from 'ngx-mq';

export const appConfig = {
  providers: [provideBreakpoints({ sm: 600, md: 960, lg: 1280, xl: 1920 })],
};
```

## When CDK is the better choice

Keep `BreakpointObserver` when the application already depends on `@angular/cdk` and works in
Observables, or when every dependency has to come from the Angular release train.
