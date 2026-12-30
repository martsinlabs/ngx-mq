---
title: Custom queries
description: matchMediaSignal takes any CSS media query.
---

`matchMediaSignal` takes a raw CSS media query and returns a `Signal<boolean>` for it. Use it for
features without a dedicated helper and for queries outside the breakpoint map.

```ts
import { matchMediaSignal } from 'ngx-mq';

readonly isRetina = matchMediaSignal('(min-resolution: 2dppx)');
readonly isLandscape = matchMediaSignal('(orientation: landscape)');
```

The signal shares its `matchMedia` listener with every other caller of the same query and takes the
same options object as every other helper. [Types](../types/) describes it.
