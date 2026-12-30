---
title: Get started
description: Install ngx-mq 3, register the breakpoints, and read the first signal.
---

ngx-mq turns CSS media queries and breakpoints into Angular signals, with shared listeners, automatic
cleanup, and SSR safety.

## Install

```sh
npm install ngx-mq@3
```

ngx-mq 3 runs on Angular 20 to 22, with the peer range `>=20 <23`. Its last release is 3.1.0.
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
[live demo](https://martsinlabs.github.io/ngx-mq-demo/v3/) runs this line.

## Next steps

- [Server-side rendering](guides/ssr/) covers what every signal reports on the server.
- [Recipes](guides/recipes/) collects common patterns, including `and`, `or`, and `not`.
- [API reference](api/) lists every helper, provider, and token with the query it builds.
