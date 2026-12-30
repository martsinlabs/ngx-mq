---
editUrl: false
next: false
prev: false
title: 'pointer'
---

```ts
function pointer(value, options?): Signal<boolean>;
```

Tracks the accuracy of the **primary** pointer via `(pointer: ...)`.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `value`    | `"none"` \| `"fine"` \| `"coarse"`                                               | `'fine'` (mouse/stylus), `'coarse'` (touch), or `'none'`.                                                    |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the primary pointer matches `value`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly isTouch = pointer('coarse');
```

## See

- [anyPointer](/ngx-mq/v21/api/functions/anypointer/) to test **any** available input device.
- [MDN: pointer](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer)
