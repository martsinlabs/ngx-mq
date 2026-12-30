---
editUrl: false
next: false
prev: false
title: 'reducedMotion'
---

```ts
function reducedMotion(options?): Signal<boolean>;
```

Tracks whether the user has requested reduced motion via
`(prefers-reduced-motion: reduce)`.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` while reduced motion is preferred.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly reduceMotion = reducedMotion();
```

## See

[MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
