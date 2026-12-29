import { signal as createSignal, Signal, WritableSignal } from '@angular/core';
import { MqlRegistry, MqRetainToken, MqHandle } from './mql-registry.models';

const REGISTRY_KEY: symbol = Symbol.for('ngx-mq:mql-registry');
const CHANGE_EVENT = 'change';

const getRegistry = (): MqlRegistry => {
  const realmGlobal: Record<PropertyKey, unknown> = globalThis;

  return (realmGlobal[REGISTRY_KEY] ??= new Map()) as MqlRegistry;
};

const createMqHandle = (query: string): MqHandle => {
  const mql: MediaQueryList = matchMedia(query);
  const signal: WritableSignal<boolean> = createSignal(mql.matches, { debugName: `ngx-mq: ${query}` });

  const onChange = (event?: MediaQueryListEvent) => signal.set(event?.matches ?? mql.matches);

  mql.addEventListener(CHANGE_EVENT, onChange);

  return { mql, signal, onChange, retainers: new Set() };
};

export function retain(query: string, token: MqRetainToken, ssrValue: boolean): Signal<boolean> {
  // SSR mode
  if (typeof globalThis.matchMedia !== 'function') {
    return createSignal(ssrValue).asReadonly();
  }

  const registry: MqlRegistry = getRegistry();

  let handle: MqHandle | undefined = registry.get(query);

  if (!handle) {
    handle = createMqHandle(query);
    registry.set(query, handle);
  }

  handle.retainers.add(token);

  return handle.signal.asReadonly();
}

export function isRetained(query: string, token: MqRetainToken): boolean {
  return getRegistry().get(query)?.retainers.has(token) ?? false;
}

export function release(query: string, token: MqRetainToken): boolean {
  const registry: MqlRegistry = getRegistry();

  let handle: MqHandle | undefined = registry.get(query);

  if (!handle) return false;

  const removed: boolean = handle.retainers.delete(token);

  if (handle.retainers.size === 0) {
    handle.mql.removeEventListener(CHANGE_EVENT, handle.onChange);
    registry.delete(query);
  }

  return removed;
}

/* @internal
 * Returns the current registry (used only in tests).
 */
export function _getRegistry(): MqlRegistry {
  return getRegistry();
}

/* @internal
 * Clears all registry entries and removes media-query listeners.
 */
export function _resetRegistry(): void {
  const registry: MqlRegistry = getRegistry();

  registry.forEach((handle: MqHandle) => {
    handle.mql.removeEventListener(CHANGE_EVENT, handle.onChange);
  });

  registry.clear();
}
