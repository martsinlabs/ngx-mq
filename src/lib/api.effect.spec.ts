import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Component, effect, inject, Injector, runInInjectionContext, signal, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideBreakpoints } from './providers';
import { down } from './api';
import * as registry from './mql-registry/mql-registry';
import { _getRegistry, _resetRegistry } from './mql-registry/mql-registry';
import { MqHandle } from './mql-registry/mql-registry.models';

const query = '(max-width: 767.98px)';

// Calls a query API inside an effect, so every re-run retains the query again through the same injector.
@Component({ standalone: true, template: `` })
class EffectHostComponent {
  readonly rerun: WritableSignal<number> = signal(0);
  runs = 0;

  constructor() {
    const injector: Injector = inject(Injector);

    effect(() => {
      this.rerun();

      runInInjectionContext(injector, () => {
        down('md')();
        this.runs++;
      });
    });
  }
}

describe('Public API inside effects', () => {
  let fixture: ComponentFixture<EffectHostComponent>;

  beforeEach(async () => {
    _resetRegistry();

    await TestBed.configureTestingModule({
      imports: [EffectHostComponent],
      providers: [provideBreakpoints({ md: 768 })],
    }).compileComponents();

    fixture = TestBed.createComponent(EffectHostComponent);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should keep one retainer per injector across effect re-runs', () => {
    fixture.detectChanges();
    const handle: MqHandle = _getRegistry().get(query)!;

    fixture.componentInstance.rerun.set(1);
    fixture.detectChanges();
    fixture.componentInstance.rerun.set(2);
    fixture.detectChanges();

    expect(fixture.componentInstance.runs).toBe(3);
    expect(_getRegistry().size).toBe(1);
    expect(handle.retainers.size).toBe(1);
  });

  it('should release the retainer once and drop the query when the host is destroyed', () => {
    const releaseSpy = vi.spyOn(registry, 'release');

    fixture.detectChanges();
    fixture.componentInstance.rerun.set(1);
    fixture.detectChanges();
    const handle: MqHandle = _getRegistry().get(query)!;

    fixture.destroy();

    expect(releaseSpy).toHaveBeenCalledTimes(1);
    expect(_getRegistry().has(query)).toBe(false);
    expect(handle.mql.removeEventListener).toHaveBeenCalledWith('change', handle.onChange);
  });
});
