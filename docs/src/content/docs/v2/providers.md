---
title: Providers
description: The six providers of ngx-mq 2 and what every signal reports on the server.
---

Every provider returns an Angular `Provider`. Register it at bootstrap or at any injector level
below.

| Provider                      | Argument             | Effect                                                                        |
| ----------------------------- | -------------------- | ----------------------------------------------------------------------------- |
| `provideBreakpoints`          | `bps: MqBreakpoints` | Registers a custom breakpoint map.                                            |
| `provideTailwindBreakpoints`  | none                 | Registers the Tailwind preset.                                                |
| `provideBootstrapBreakpoints` | none                 | Registers the Bootstrap preset.                                               |
| `provideMaterialBreakpoints`  | none                 | Registers the Material 2 preset.                                              |
| `provideBreakpointEpsilon`    | `epsilon: number`    | Sets the epsilon subtracted from exclusive upper bounds. The default is 0.02. |
| `provideSsrValue`             | `value: boolean`     | Sets what every signal reports on the server. The default is `false`.         |

Wrap the providers in
[`makeEnvironmentProviders`](https://angular.dev/api/core/makeEnvironmentProviders) to register them
as environment providers.

## Server-side rendering

The server has no `matchMedia`. During server rendering every helper returns the value from
`provideSsrValue`, or the per-call `ssrValue` option when given. No listener is created. Once the
application hydrates in the browser, the signal switches to the live query.

```ts
import { up } from 'ngx-mq';

// Assume desktop on the server for this one signal
readonly isDesktop = up('lg', { ssrValue: true });
```

Choose the value matching your most common layout. The first paint after hydration then shifts as
little as possible.
