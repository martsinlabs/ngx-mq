---
editUrl: false
next: false
prev: false
title: 'CreateMediaQueryOptions'
---

Per-call options accepted by every query helper (e.g. [up](/ngx-mq/v21/api/functions/up/), [colorScheme](/ngx-mq/v21/api/functions/colorscheme/)).

## Properties

### debugName?

```ts
debugName?: string;
```

A debug name for the signal, shown in Angular DevTools to help identify it.

---

### ssrValue?

```ts
ssrValue?: boolean;
```

Value the signal reports during server-side rendering, where `matchMedia`
is unavailable. Overrides the app-wide default set by [provideSsrValue](/ngx-mq/v21/api/functions/providessrvalue/).

#### Default Value

`false`
