import { DestroyRef, WritableSignal } from '@angular/core';

// The host node in a node injector, the injector itself in an environment injector.
export type MqRetainToken = DestroyRef | Node;

export interface MqHandle {
  mql: MediaQueryList;
  signal: WritableSignal<boolean>;
  onChange: (event?: MediaQueryListEvent) => void;
  retainers: Set<MqRetainToken>;
}

export type MqlRegistry = Map<string, MqHandle>;
