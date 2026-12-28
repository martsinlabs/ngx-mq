---
title: Getting Started
category: Guides
---

# Getting Started

`ngx-mq` turns CSS media queries and breakpoints into Angular signals, with shared listeners,
automatic cleanup, and SSR safety.

## Install

```bash
npm install ngx-mq
```

The major version follows Angular's. Pick the line matching your Angular major:

| Angular  | Package     |
| -------- | ----------- |
| 22       | `ngx-mq@22` |
| 21       | `ngx-mq@21` |
| 20       | `ngx-mq@3`  |
| 19       | `ngx-mq@2`  |
| 16 to 18 | `ngx-mq@1`  |

## Configure breakpoints

Provide a breakpoint map once at bootstrap. Use a custom map or a built-in preset.

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideBreakpoints } from 'ngx-mq';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideBreakpoints({ sm: 640, md: 768, lg: 1024 }),
    // Or a preset: provideTailwindBreakpoints(), provideBootstrapBreakpoints(), provideMaterialBreakpoints()
  ],
});
```

## Create your first signal

Call the query helpers inside an
[injection context](https://angular.dev/guide/di/dependency-injection-context),
typically as component fields.

```ts
import { Component } from '@angular/core';
import { up, down, between } from 'ngx-mq';

@Component({
  selector: 'app-root',
  template: `
    @if (isMobile()) {
      <app-mobile-nav />
    } @else {
      <app-desktop-nav />
    }
  `,
})
export class AppComponent {
  readonly isMobile = down('md');
  readonly isTablet = between('md', 'lg');
  readonly isDesktop = up('lg');
}
```

Each helper returns a `Signal<boolean>`. It updates as the viewport changes. One `matchMedia`
listener serves every caller of the same query and goes away when the owning context is destroyed.

## Next steps

- [SSR](./ssr.md) covers what every signal reports on the server.
- [Recipes](./recipes.md) collects common patterns and composition.
