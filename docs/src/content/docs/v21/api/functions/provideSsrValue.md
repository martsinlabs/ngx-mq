---
editUrl: false
next: false
prev: false
title: 'provideSsrValue'
---

```ts
function provideSsrValue(value): Provider;
```

Sets the app-wide value query signals report during server-side rendering,
where `matchMedia` is unavailable. A per-call `ssrValue` overrides this.

## Parameters

| Parameter | Type      | Description                                         |
| --------- | --------- | --------------------------------------------------- |
| `value`   | `boolean` | The boolean returned by every signal on the server. |

## Returns

[`Provider`](https://angular.dev/api/core/Provider)

An Angular [Provider](https://angular.dev/api/core/Provider).

## Example

```ts
provideSsrValue(true);
```
