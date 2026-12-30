---
editUrl: false
next: false
prev: false
title: 'or'
---

```ts
function or(...conditions): Signal<boolean>;
```

Combines boolean signals with logical **OR**.

Composition happens at the signal level, so the underlying media-query
listeners stay shared and are still cleaned up automatically.

## Parameters

| Parameter       | Type                                                           | Description                                                                        |
| --------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| ...`conditions` | [`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>[] | Boolean signals to combine. An empty call returns a signal that is always `false`. |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that is `true` when **at least one** condition is `true`.

## Example

```ts
readonly prefersSimpleUi = or(down('md'), reducedMotion());
```

## See

[and](/ngx-mq/v21/api/functions/and/) and [not](/ngx-mq/v21/api/functions/not/).
