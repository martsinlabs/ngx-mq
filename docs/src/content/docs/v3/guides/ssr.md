---
title: Server-side rendering
description: What every signal reports on the server and how to choose the value.
---

The server has no `matchMedia`. Queries there have no result to report. During server rendering
every helper returns a static value. Once the application hydrates in the browser, the signal
switches to the live query.

## Set the application-wide value

`provideSsrValue` chooses what every signal reports on the server. The default is `false`.

```ts title="app.config.ts"
import { provideClientHydration } from '@angular/platform-browser';
import { provideSsrValue, provideTailwindBreakpoints } from 'ngx-mq';

export const appConfig = {
  providers: [provideClientHydration(), provideTailwindBreakpoints(), provideSsrValue(false)],
};
```

## Override per call

Every helper accepts an `ssrValue` option, which wins over the application-wide value for this one
signal.

```ts
import { up } from 'ngx-mq';

// Assume desktop on the server for this one signal
readonly isDesktop = up('lg', { ssrValue: true });
```

## How it behaves

1. On the server the signal returns the per-call option when given, otherwise the application-wide
   value, otherwise `false`. No listener is created.
2. After hydration the signal reads the live `matchMedia` result and updates from then on.

Choose the value matching your most common layout. The first paint after hydration then shifts as
little as possible.
