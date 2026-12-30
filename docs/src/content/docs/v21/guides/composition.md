---
title: Combining signals
description: and, or, and not combine boolean signals without creating listeners of their own.
---

`and`, `or`, and `not` combine any boolean signals. Composition happens at the signal level. The
underlying media query listeners stay shared and are still released automatically.

```ts
import { Component } from '@angular/core';
import { and, or, not, up, down, hover, orientation, reducedMotion } from 'ngx-mq';

@Component({/* ... */})
export class Shell {
  // Large screen in landscape with a hover-capable pointer
  readonly isLandscapeDesktop = and(up('lg'), orientation('landscape'), hover());

  // Small screen or a reduced-motion preference
  readonly prefersSimpleUi = or(down('md'), reducedMotion());

  // Devices without hover, since hover() has no inverse helper
  readonly isTouchLike = not(hover());
}
```

## Semantics

| Helper            | Result                                            | Empty call     |
| ----------------- | ------------------------------------------------- | -------------- |
| `and(...signals)` | `true` only when every signal is `true`           | always `true`  |
| `or(...signals)`  | `true` when at least one signal is `true`         | always `false` |
| `not(signal)`     | `true` when the signal is `false`, and vice versa |                |

The helpers accept any `Signal<boolean>`. Your own computed signals combine with query signals the
same way.
