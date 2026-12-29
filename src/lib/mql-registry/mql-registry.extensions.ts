import { DestroyRef, ElementRef, inject, Signal } from '@angular/core';
import { retain, release, isRetained } from './mql-registry';
import { MqRetainToken } from './mql-registry.models';

// A node injector hands out a fresh DestroyRef on every injection, so the host node identifies the context instead.
const resolveRetainToken = (destroyRef: DestroyRef): MqRetainToken =>
  inject<ElementRef<Node>>(ElementRef, { optional: true })?.nativeElement ?? destroyRef;

export function retainUntilDestroy(query: string, ssrValue: boolean): Signal<boolean> {
  const destroyRef: DestroyRef = inject(DestroyRef);
  const token: MqRetainToken = resolveRetainToken(destroyRef);
  const firstRetain: boolean = !isRetained(query, token);

  const querySignal: Signal<boolean> = retain(query, token, ssrValue);

  if (firstRetain) destroyRef.onDestroy(() => release(query, token));

  return querySignal;
}
