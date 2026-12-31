---
editUrl: false
next: false
prev: false
title: "up"
---

```ts
function up(bp, options?): Signal<boolean>;
```

Tracks whether the viewport width is **at or above** a breakpoint.

Builds a `(min-width: <bp>px)` query from the value registered for `bp` via
[provideBreakpoints](/ngx-mq/api/functions/providebreakpoints/) (or a preset like [provideTailwindBreakpoints](/ngx-mq/api/functions/providetailwindbreakpoints/)).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `bp` | `string` | Name of a configured breakpoint, e.g. `'md'`. |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the viewport width is `>=` the breakpoint.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
export class LayoutComponent {
  readonly isDesktop = up('lg');
}
```

## See

[down](/ngx-mq/api/functions/down/) and [between](/ngx-mq/api/functions/between/) for the complementary ranges.
