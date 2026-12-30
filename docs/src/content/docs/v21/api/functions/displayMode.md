---
editUrl: false
next: false
prev: false
title: 'displayMode'
---

```ts
function displayMode(value, options?): Signal<boolean>;
```

Tracks how the app is being displayed via the `(display-mode: ...)` feature,
useful for detecting installed PWAs.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `value`    | [`DisplayModeOption`](/ngx-mq/v21/api/type-aliases/displaymodeoption/)           | One of [DisplayModeOption](/ngx-mq/v21/api/type-aliases/displaymodeoption/), e.g. `'standalone'`.            |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while the display mode matches `value`.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly isInstalledPwa = displayMode('standalone');
```

## See

[MDN: display-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/display-mode)
