---
title: Recipes
category: Guides
---

# Recipes

Patterns built from the `ngx-mq` helpers.

## Reusable viewport helpers

Wrap the breakpoint helpers into named functions shared across components.

```ts
// viewport.ts
import { Signal } from '@angular/core';
import { up, down, between } from 'ngx-mq';

export const isMobile = (): Signal<boolean> => down('md');
export const isTablet = (): Signal<boolean> => between('md', 'lg');
export const isDesktop = (): Signal<boolean> => up('lg');
```

```ts
export class HeaderComponent {
  readonly mobile = isMobile();
}
```

## Compose conditions

{@link and}, {@link or}, and {@link not} combine any boolean signals.

```ts
import { and, or, not, up, down, hover, orientation, reducedMotion } from 'ngx-mq';

// Large screen in landscape with a hover-capable pointer
readonly isLandscapeDesktop = and(up('lg'), orientation('landscape'), hover());

// Small screen or a reduced-motion preference
readonly prefersSimpleUi = or(down('md'), reducedMotion());

// Touch-like devices, since hover() has no inverse helper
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

{@link matchMediaSignal} takes a raw CSS media query for features without a dedicated helper.

```ts
import { matchMediaSignal } from 'ngx-mq';

readonly isRetina = matchMediaSignal('(min-resolution: 2dppx)');
```
