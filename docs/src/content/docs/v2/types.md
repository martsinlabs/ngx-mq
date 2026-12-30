---
title: Types
description: The option object, the breakpoint map type, the display modes, and the injection tokens of ngx-mq 2.
---

## Options

Every helper takes `CreateMediaQueryOptions` as its last argument.

```ts
interface CreateMediaQueryOptions {
  // The value the signal reports on the server. Overrides provideSsrValue.
  ssrValue?: boolean;
  // The name Angular DevTools shows for the signal.
  debugName?: string;
}
```

## Breakpoint map

```ts
type MqBreakpoints = Record<string, number>;
```

## Display modes

```ts
type DisplayModeOption =
  'browser' | 'fullscreen' | 'standalone' | 'minimal-ui' | 'window-controls-overlay' | 'picture-in-picture';
```

## Injection tokens

| Token                   | Type                            | Holds                                               |
| ----------------------- | ------------------------------- | --------------------------------------------------- |
| `MQ_BREAKPOINTS`        | `InjectionToken<MqBreakpoints>` | The active breakpoint map.                          |
| `MQ_BREAKPOINT_EPSILON` | `InjectionToken<number>`        | The epsilon subtracted from exclusive upper bounds. |
| `NGX_MQ_SSR_VALUE`      | `InjectionToken<boolean>`       | The value signals report on the server.             |
