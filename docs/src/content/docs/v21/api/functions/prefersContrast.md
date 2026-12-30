---
editUrl: false
next: false
prev: false
title: 'prefersContrast'
---

```ts
function prefersContrast(value, options?): Signal<boolean>;
```

Tracks the user's contrast preference via `(prefers-contrast: ...)`.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `value`    | `"more"` \| `"less"` \| `"no-preference"` \| `"custom"`                          | `'more'`, `'less'`, `'no-preference'`, or `'custom'`.                                                        |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the contrast preference matches `value`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly wantsMoreContrast = prefersContrast('more');
```

## See

[MDN: prefers-contrast](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast)
