---
editUrl: false
next: false
prev: false
title: 'provideBreakpointEpsilon'
---

```ts
function provideBreakpointEpsilon(epsilon?): Provider;
```

Sets the epsilon subtracted from exclusive upper bounds in [down](/ngx-mq/v21/api/functions/down/) and
[between](/ngx-mq/v21/api/functions/between/), preventing adjacent ranges from overlapping.

## Parameters

| Parameter  | Type     | Default value                | Description                                        |
| ---------- | -------- | ---------------------------- | -------------------------------------------------- |
| `epsilon?` | `number` | `DEFAULT_BREAKPOINT_EPSILON` | A value in the range `(0, 1]`. Defaults to `0.02`. |

## Returns

[`Provider`](https://angular.dev/api/core/Provider)

An Angular [Provider](https://angular.dev/api/core/Provider).

## Example

```ts
provideBreakpointEpsilon(0.02);
```
