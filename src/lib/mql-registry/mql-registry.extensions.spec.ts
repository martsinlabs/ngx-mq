import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  runInInjectionContext,
  Component,
  DestroyRef,
  EnvironmentInjector,
  Injector,
  createEnvironmentInjector,
} from '@angular/core';
import { retainUntilDestroy } from './mql-registry.extensions';
import { TestBed } from '@angular/core/testing';
import * as registry from './mql-registry';
import { _getRegistry, _resetRegistry } from './mql-registry';

@Component({ standalone: true, template: `` })
class HostComponent {}

const query = '(min-width: 768px)';

describe('retainUntilDestroy()', () => {
  beforeEach(async () => {
    _resetRegistry();

    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should call release when destroy is triggered', () => {
    const releaseSpy = vi.spyOn(registry, 'release');
    const fixture = TestBed.createComponent(HostComponent);
    const injector = fixture.componentRef.injector;

    runInInjectionContext(injector, () => retainUntilDestroy(query, false));
    fixture.destroy();

    expect(releaseSpy).toHaveBeenCalled();
  });

  it('should key the retainer by the host node in a node injector', () => {
    const fixture = TestBed.createComponent(HostComponent);
    const injector = fixture.componentRef.injector;

    runInInjectionContext(injector, () => retainUntilDestroy(query, false));
    runInInjectionContext(injector, () => retainUntilDestroy(query, false));

    expect(_getRegistry().get(query)!.retainers.has(fixture.nativeElement)).toBe(true);
    expect(_getRegistry().get(query)!.retainers.size).toBe(1);
  });

  it('should key the retainer by the injector in an environment injector and release it on destroy', () => {
    const injector: EnvironmentInjector = createEnvironmentInjector([], TestBed.inject(EnvironmentInjector));

    runInInjectionContext(injector, () => retainUntilDestroy(query, false));
    runInInjectionContext(injector, () => retainUntilDestroy(query, false));

    expect(injector.get(DestroyRef)).toBe(injector);
    expect(_getRegistry().get(query)!.retainers.has(injector.get(DestroyRef))).toBe(true);
    expect(_getRegistry().get(query)!.retainers.size).toBe(1);

    injector.destroy();

    expect(_getRegistry().has(query)).toBe(false);
  });

  it('should register one release per retainer', () => {
    const releaseSpy = vi.spyOn(registry, 'release');
    const fixture = TestBed.createComponent(HostComponent);
    const injector: Injector = fixture.componentRef.injector;

    runInInjectionContext(injector, () => retainUntilDestroy(query, false));
    runInInjectionContext(injector, () => retainUntilDestroy(query, false));
    fixture.destroy();

    expect(releaseSpy).toHaveBeenCalledTimes(1);
  });
});
