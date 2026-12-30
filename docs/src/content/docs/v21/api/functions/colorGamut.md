---
editUrl: false
next: false
prev: false
title: 'colorGamut'
---

```ts
function colorGamut(value, options?): Signal<boolean>;
```

Tracks the approximate color gamut of the display via `(color-gamut: ...)`.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `value`    | `"srgb"` \| `"p3"` \| `"rec2020"`                                                | `'srgb'`, `'p3'`, or `'rec2020'` (ordered by increasing range).                                              |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the display covers `value`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly isWideGamut = colorGamut('p3');
```

## See

[MDN: color-gamut](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/color-gamut)
