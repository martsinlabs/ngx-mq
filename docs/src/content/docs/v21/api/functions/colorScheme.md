---
editUrl: false
next: false
prev: false
title: 'colorScheme'
---

```ts
function colorScheme(value, options?): Signal<boolean>;
```

Tracks the user's preferred color scheme via `(prefers-color-scheme: ...)`.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `value`    | `"light"` \| `"dark"`                                                            | `'light'` or `'dark'`.                                                                                       |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the system scheme matches `value`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly isDark = colorScheme('dark');
```

## See

[MDN: prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)
