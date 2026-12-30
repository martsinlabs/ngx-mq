---
editUrl: false
next: false
prev: false
title: 'orientation'
---

```ts
function orientation(value, options?): Signal<boolean>;
```

Tracks the screen orientation via the `(orientation: ...)` media feature.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `value`    | `"portrait"` \| `"landscape"`                                                    | `'portrait'` (height `>=` width) or `'landscape'` (width `>` height).                                        |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the orientation matches `value`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly isLandscape = orientation('landscape');
```

## See

[MDN: orientation](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/orientation)
