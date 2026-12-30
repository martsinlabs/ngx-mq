---
editUrl: false
next: false
prev: false
title: 'provideBreakpoints'
---

```ts
function provideBreakpoints(bps): Provider;
```

Registers a custom breakpoint map, enabling [up](/ngx-mq/v21/api/functions/up/), [down](/ngx-mq/v21/api/functions/down/) and [between](/ngx-mq/v21/api/functions/between/).

Provide once at bootstrap, or at any injector level to scope/override breakpoints.

## Parameters

| Parameter | Type                                                           | Description                                                                                              |
| --------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `bps`     | [`MqBreakpoints`](/ngx-mq/v21/api/type-aliases/mqbreakpoints/) | A [MqBreakpoints](/ngx-mq/v21/api/type-aliases/mqbreakpoints/) map of names to minimum widths in pixels. |

## Returns

[`Provider`](https://angular.dev/api/core/Provider)

An Angular [Provider](https://angular.dev/api/core/Provider).

## Example

```ts
bootstrapApplication(AppComponent, {
  providers: [provideBreakpoints({ sm: 640, md: 768, lg: 1024 })],
});
```
