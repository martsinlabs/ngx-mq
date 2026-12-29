# Architecture

This document explains how `ngx-mq` is put together internally. It is written for contributors and
maintainers. Consumers need only the [README](./README.md).

## Design goals

- **One signal per query.** Each media query is observed once, no matter how many components ask
  for it.
- **No manual cleanup.** Listeners are bound to Angular's `DestroyRef` and removed automatically.
- **SSR-safe by construction.** When `matchMedia` is absent the API still returns a valid signal.
- **Public API only.** The runtime is built on documented Angular APIs (`signal`, `computed`,
  `inject`, `DestroyRef`). It therefore stays stable across Angular versions.
- **Development checks at zero production cost.** Validation and assertions live behind
  `isDevMode()` and tree-shake out of production builds.

## Layered structure

```
 Public helpers        api.ts            up / down / between / colorScheme / ...
       |               composition.ts    and / or / not
       v
 Signal factory        core.ts           createConsumer()  -> computed wrapper + SSR value
       |
       v
 Query registry        mql-registry/     retain / release  -> one MediaQueryList + signal per query
       |
       v
 Configuration         tokens.ts         MQ_BREAKPOINTS, MQ_BREAKPOINT_EPSILON, NGX_MQ_SSR_VALUE
                       providers.ts      provideBreakpoints / provideSsrValue / ...
                       utils/            breakpoint resolution, epsilon, query normalization
```

Each layer depends only on the layer below it. Public helpers never touch the registry directly.
They go through `createConsumer`.

## Module map

| Module                           | Responsibility                                                       |
| -------------------------------- | -------------------------------------------------------------------- |
| `lib/api.ts`                     | Public query helpers. Build a query string, delegate, attach a label |
| `lib/composition.ts`             | `and` / `or` / `not` over existing boolean signals                   |
| `lib/core.ts`                    | `createConsumer` resolves the SSR value, retains a signal, wraps it  |
| `lib/mql-registry/`              | The shared registry of `MediaQueryList` handles and signals          |
| `lib/tokens.ts`                  | Injection tokens for breakpoints, epsilon, and the SSR value         |
| `lib/providers.ts`               | `provide*` helpers and the built-in presets                          |
| `lib/utils/breakpoints.utils.ts` | Breakpoint resolution, epsilon application, validation               |
| `lib/utils/common.utils.ts`      | Media-query string normalization                                     |
| `lib/constants.ts`               | Preset breakpoint maps and the default epsilon                       |

## Request flow

What happens when a component calls `up('lg')`:

```
up('lg')
  -> assertInInjectionContext (dev only)
  -> resolveBreakpoint('lg')                 read MQ_BREAKPOINTS, look up the px value
  -> normalizeQuery('(min-width: 1024px)')   trim, collapse whitespace, lower-case
  -> createConsumer(query)
       -> inject(NGX_MQ_SSR_VALUE)            resolve the effective SSR value
       -> retainUntilDestroy(query, ssr)      get the shared signal, schedule release on destroy
       -> computed(() => querySignal())       expose a read-only derived signal
  -> attach toString() for Angular DevTools
  -> return Signal<boolean>
```

The returned signal is a `computed` wrapper around the registry's writable signal. Components read it
like any other signal. Angular's reactivity propagates `matchMedia` changes on its own.

## The query registry

The registry is the core of the library. It implements two patterns:

- **Flyweight.** One `MediaQueryList` and one `WritableSignal<boolean>` exist per unique query
  string, shared by every caller.
- **Multiton.** The registry is a single `Map<string, MqHandle>` keyed by query string.

It lives on `globalThis` under the key `Symbol.for('ngx-mq:mql-registry')`. One instance is therefore
shared even when the library is loaded from more than one bundle in the same realm.

Each entry is an `MqHandle`:

```ts
interface MqHandle {
  mql: MediaQueryList; // the native query
  signal: WritableSignal<boolean>; // current match state
  onChange: (e?: MediaQueryListEvent) => void;
  retainers: Set<MqRetainToken>; // who currently depends on this entry
}
```

### Reference counting and cleanup

`retain` and `release` manage the lifetime of each handle:

- **`retain(query, token, ssrValue)`** creates the handle on first use (calling `matchMedia` and
  attaching a `change` listener), adds `token` to `retainers`, and returns the read-only signal.
- **`release(query, token)`** removes `token` from `retainers`. When the set becomes empty, it
  detaches the listener and deletes the map entry. Nothing leaks.

`retainUntilDestroy` in `mql-registry.extensions.ts` ties this to Angular. It injects the current
`DestroyRef` as the cleanup trigger and registers `release` in `destroyRef.onDestroy(...)` the first
time a context retains a query. The retain token identifies the context. In a node injector it is the
host node, because Angular hands out a fresh `DestroyRef` on every injection there. In an environment
injector it is the injector itself, which also serves as its own `DestroyRef`. Signals created inside
an `effect()` therefore keep one retainer however often the effect re-runs.

## Server-side rendering

`retain` checks `typeof globalThis.matchMedia !== 'function'`. On the server the check is true.
`retain` then returns a fresh static `signal(ssrValue)` and never touches the registry or attaches a
listener. `createConsumer` resolves the effective SSR value as
`options.ssrValue ?? inject(NGX_MQ_SSR_VALUE)`, with `false` as the default. After hydration the
browser code path takes over and the signal reflects the live query.

## Composition

`and`, `or`, and `not` operate at the signal level. Each returns a `computed` reading its inputs.
They create no registry entries of their own. Composed helpers therefore keep the same shared
listeners and the same automatic cleanup. Empty `and()` is `true` (vacuous truth) and empty `or()`
is `false`.

## Breakpoints and epsilon

Breakpoint maps arrive through `MQ_BREAKPOINTS` and are frozen at provide time by
`normalizeBreakpoints`, with keys trimmed and values validated in development. `up` uses
`min-width`. `down` and `between` use `max-width` with a small epsilon subtracted by
`applyMaxEpsilon`, `0.02` by default from `MQ_BREAKPOINT_EPSILON`. The epsilon makes upper bounds
exclusive. Adjacent ranges such as `down('md')` and `up('md')` therefore never both match.

## Development and production

Every assertion and validation is wrapped in `isDevMode()`:

- injection-context checks in the public helpers
- the "breakpoint not found" and "no breakpoints provided" errors
- epsilon and breakpoint-value validation
- signal `debugName` assignment

Production builds drop these branches. The package is marked `sideEffects: false`, which lets unused
helpers tree-shake away.

## Testing

Tests run on Vitest with the Analog Angular plugin (`vitest.config.ts`, `src/test-setup.ts`). The
suite covers the public API, the registry's retain/release semantics, SSR fallback, breakpoint and
epsilon math, and composition. `_getRegistry` and `_resetRegistry` are internal helpers used only to
isolate registry state between tests.
