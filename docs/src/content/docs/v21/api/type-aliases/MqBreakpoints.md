---
editUrl: false
next: false
prev: false
title: 'MqBreakpoints'
---

```ts
type MqBreakpoints = Record<string, number>;
```

A map of breakpoint names to their minimum widths in **pixels**.

Keys are arbitrary range names (e.g. `'sm'`, `'md'`); values are the lower
bound of each range. Passed to [provideBreakpoints](/ngx-mq/v21/api/functions/providebreakpoints/) at bootstrap.

## Example

```ts
const breakpoints: MqBreakpoints = { sm: 640, md: 768, lg: 1024 };
```
