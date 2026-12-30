---
editUrl: false
next: false
prev: false
title: 'down'
---

```ts
function down(bp, options?): Signal<boolean>;
```

Tracks whether the viewport width is **below** a breakpoint.

Builds a `(max-width: <bp - epsilon>px)` query. The upper bound is **exclusive**:
a small epsilon is subtracted so `down('md')` and [up](/ngx-mq/v21/api/functions/up/)`('md')` never overlap.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `bp`       | `string`                                                                         | Name of a configured breakpoint, e.g. `'md'`.                                                                |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the viewport width is `<` the breakpoint.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
export class NavComponent {
  readonly isMobile = down('md');
}
```

## See

[provideBreakpointEpsilon](/ngx-mq/v21/api/functions/providebreakpointepsilon/) to tune the exclusive-bound epsilon.
