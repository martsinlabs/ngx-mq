---
editUrl: false
next: false
prev: false
title: 'and'
---

```ts
function and(...conditions): Signal<boolean>;
```

Combines boolean signals with logical **AND**.

Composition happens at the signal level, so the underlying media-query
listeners stay shared and are still cleaned up automatically.

## Parameters

| Parameter       | Type                                                           | Description                                                                                       |
| --------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| ...`conditions` | [`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>[] | Boolean signals to combine. An empty call returns a signal that is always `true` (vacuous truth). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` only when **every** condition is `true`.

## Example

```ts
readonly isLandscapeDesktop = and(up('lg'), orientation('landscape'), hover());
```

## See

[or](/ngx-mq/v21/api/functions/or/) and [not](/ngx-mq/v21/api/functions/not/).
