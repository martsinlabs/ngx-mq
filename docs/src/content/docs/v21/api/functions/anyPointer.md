---
editUrl: false
next: false
prev: false
title: 'anyPointer'
---

```ts
function anyPointer(value, options?): Signal<boolean>;
```

Tracks the accuracy of **any** available pointer via `(any-pointer: ...)`.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `value`    | `"none"` \| `"fine"` \| `"coarse"`                                               | `'fine'` (mouse/stylus), `'coarse'` (touch), or `'none'`.                                                    |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while at least one pointer matches `value`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly hasFinePointer = anyPointer('fine');
```

## See

- [pointer](/ngx-mq/v21/api/functions/pointer/) to test only the primary input device.
- [MDN: any-pointer](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/any-pointer)
