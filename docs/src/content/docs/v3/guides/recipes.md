---
title: Recipes
description: Patterns built from the ngx-mq helpers.
---

Patterns built from the ngx-mq helpers.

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

## Compose conditions

`and`, `or`, and `not` combine any boolean signals.

```ts
import { and, or, not, up, down, hover, orientation, reducedMotion } from 'ngx-mq';

// Large screen, in landscape, with a hover-capable pointer
readonly isLandscapeDesktop = and(up('lg'), orientation('landscape'), hover());

// Small screens or a reduced-motion preference
readonly prefersSimpleUi = or(down('md'), reducedMotion());

// Devices without hover. hover() has no inverse helper of its own.
readonly isTouchLike = not(hover());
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
