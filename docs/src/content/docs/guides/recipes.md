---
title: Recipes
description: Patterns built from the ngx-mq helpers.
---

Patterns built from the ngx-mq helpers. [Combining signals](../composition/) covers `and`, `or`,
and `not`.

## Reusable viewport helpers

Wrap the breakpoint helpers into named functions shared across components.

```ts title="viewport.ts"
import { Signal } from '@angular/core';
import { up, down, between } from 'ngx-mq';

export const isMobile = (): Signal<boolean> => down('md');
export const isTablet = (): Signal<boolean> => between('md', 'lg');
export const isDesktop = (): Signal<boolean> => up('lg');
```

```ts title="header.component.ts"
export class HeaderComponent {
  readonly mobile = isMobile();
}
```

## Dark mode

```ts
import { colorScheme } from 'ngx-mq';

export class ThemeService {
  readonly prefersDark = colorScheme('dark');
}
```

## Installed PWA

```ts
import { displayMode } from 'ngx-mq';

readonly isInstalledPwa = displayMode('standalone');
```

## Coarse and fine pointers

```ts
import { pointer, anyPointer } from 'ngx-mq';

readonly isTouch = pointer('coarse');
readonly hasFinePointer = anyPointer('fine');
```

## Reduced motion

```ts
import { reducedMotion } from 'ngx-mq';

export class AnimationService {
  readonly reduceMotion = reducedMotion();
}
```

## Any other media feature

`matchMediaSignal` takes a raw CSS media query for features without a dedicated helper.

```ts
import { matchMediaSignal } from 'ngx-mq';

readonly isRetina = matchMediaSignal('(min-resolution: 2dppx)');
```
