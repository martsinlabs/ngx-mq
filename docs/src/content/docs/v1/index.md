---
title: Overview
description: Install ngx-mq 1 on Angular 16 to 18, register the breakpoints, and read the first signal.
---

ngx-mq turns CSS media queries and breakpoints into Angular signals, with shared listeners, automatic
cleanup, and SSR safety. ngx-mq 1 runs on Angular 16 to 18, with the peer range `>=16 <19`. Its
last release is 1.10.2. [Angular versions](../guides/angular-versions/) lists every line.

## Install

```sh
npm install ngx-mq@1
```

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
[live demo](https://stackblitz.com/github/martsinlabs/ngx-mq-demo/tree/demo/v1) runs this line on
StackBlitz.

## Pages

- [Breakpoints](breakpoints/) covers the map, the presets, and the three range helpers.
- [Media features](media-features/) lists one helper per media feature.
- [Custom queries](custom-queries/) covers `matchMediaSignal` for any other query.
- [Providers](providers/) and [Types](types/) list the rest of the public API.
