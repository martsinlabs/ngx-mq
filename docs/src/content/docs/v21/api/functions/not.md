---
editUrl: false
next: false
prev: false
title: 'not'
---

```ts
function not(condition): Signal<boolean>;
```

Negates a boolean signal.

Useful for features that have no direct inverse helper, such as
"devices without hover": `not(hover())`.

## Parameters

| Parameter   | Type                                                         | Description                   |
| ----------- | ------------------------------------------------------------ | ----------------------------- |
| `condition` | [`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\> | The boolean signal to invert. |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` when `condition` is `false`, and vice versa.

## Example

```ts
readonly isTouchLike = not(hover());
```

## See

[and](/ngx-mq/v21/api/functions/and/) and [or](/ngx-mq/v21/api/functions/or/).
