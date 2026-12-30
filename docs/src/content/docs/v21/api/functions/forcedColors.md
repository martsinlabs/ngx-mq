---
editUrl: false
next: false
prev: false
title: 'forcedColors'
---

```ts
function forcedColors(value, options?): Signal<boolean>;
```

Tracks whether the user agent enforces a limited color palette via
`(forced-colors: ...)`, for example Windows High Contrast mode.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `value`    | `"active"` \| `"none"`                                                           | `'active'` or `'none'`.                                                                                      |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while forced colors matches `value`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly isForcedColors = forcedColors('active');
```

## See

[MDN: forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)
