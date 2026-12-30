---
editUrl: false
next: false
prev: false
title: 'matchMediaSignal'
---

```ts
function matchMediaSignal(query, options?): Signal<boolean>;
```

Tracks an arbitrary, raw CSS media query.

Use this escape hatch for any feature not covered by the dedicated helpers.
The query is normalized (trimmed, collapsed whitespace, lower-cased) before use.

## Parameters

| Parameter  | Type                                                                             | Description                                                                                                  |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `query`    | `string`                                                                         | A valid CSS media query, e.g. `'(min-resolution: 2dppx)'`.                                                   |
| `options?` | [`CreateMediaQueryOptions`](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/) | Optional per-call settings ([CreateMediaQueryOptions](/ngx-mq/v21/api/interfaces/createmediaqueryoptions/)). |

## Returns

[`Signal`](https://angular.dev/api/core/Signal)\<`boolean`\>

A `Signal<boolean>` that reflects the live result of the query.

## Remarks

Must be called within an Angular
[injection context](https://angular.dev/guide/di/dependency-injection-context).

## Example

```ts
readonly isRetina = matchMediaSignal('(min-resolution: 2dppx)');
```

## See

[MDN: CSS media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries)
