---
editUrl: false
next: false
prev: false
title: 'hover'
---

```ts
function hover(options?): Signal<boolean>;
```

Tracks whether the **primary** input device can hover via `(hover: hover)`.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the primary pointer supports hover.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly canHover = hover();
```

## See

- [anyHover](/ngx-mq/v21/api/functions/anyhover/) to test **any** available input device.
- [MDN: hover](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover)
