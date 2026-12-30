---
editUrl: false
next: false
prev: false
title: 'anyHover'
---

```ts
function anyHover(options?): Signal<boolean>;
```

Tracks whether **any** available input device can hover via `(any-hover: hover)`.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while at least one pointer supports hover.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly anyCanHover = anyHover();
```

## See

- [hover](/ngx-mq/v21/api/functions/hover/) to test only the primary input device.
- [MDN: any-hover](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/any-hover)
