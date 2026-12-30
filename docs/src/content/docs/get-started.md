---
title: Get started
description: Install ngx-mq, register the breakpoints, and read the first signal.
---

ngx-mq turns CSS media queries and breakpoints into Angular signals, with shared listeners, automatic
cleanup, and SSR safety.

## Install

```sh
npm install ngx-mq
```

The major version follows Angular's. `npm install ngx-mq` resolves to the line for the newest Angular.
Pin an earlier line with its major, `npm install ngx-mq@21` for Angular 21.
[Angular versions](../guides/angular-versions/) lists every line.

## Configure breakpoints

Provide a breakpoint map once at bootstrap. Use a custom map or a built-in preset.

```ts title="main.ts"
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
[injection context](https://angular.dev/guide/di/dependency-injection-context), typically as
component fields.

```ts title="app.component.ts"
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

Each helper returns a `Signal<boolean>`. It updates as the viewport changes. One `matchMedia` listener
serves every caller of the same query and goes away when the owning context is destroyed. The
[live demo](https://martsinlabs.github.io/ngx-mq-demo/) runs this line.

## Next steps

- [Breakpoints](../guides/breakpoints/) covers the presets, the three range helpers, and the
  exclusive upper bound.
- [Server-side rendering](../guides/ssr/) covers what every signal reports on the server.
- [Recipes](../guides/recipes/) collects common patterns.
