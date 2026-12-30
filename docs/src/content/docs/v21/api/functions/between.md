---
editUrl: false
next: false
prev: false
title: 'between'
---

```ts
function between(minBp, maxBp, options?): Signal<boolean>;
```

Tracks whether the viewport width falls within the range `[minBp, maxBp)`.

Combines `min-width` and `max-width` into a single query. The lower bound is
inclusive and the upper bound is **exclusive** (epsilon is subtracted from `maxBp`).

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `minBp`    | `string`                                                                         | Name of the lower (inclusive) breakpoint.                                                                    |
| `maxBp`    | `string`                                                                         | Name of the upper (exclusive) breakpoint.                                                                    |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the width is in `[minBp, maxBp)`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
export class GridComponent {
  readonly isTablet = between('md', 'lg');
}
```
