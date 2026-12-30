---
title: Angular versions
description: Which ngx-mq line runs on which Angular major and how the lines move.
---

The major version of ngx-mq follows Angular's. Minor and patch versions within a line carry the
package's own changes.

| Angular  | Package     | npm tag   | Node             | Docs                      | Live demo                                             |
| -------- | ----------- | --------- | ---------------- | ------------------------- | ----------------------------------------------------- |
| 22       | `ngx-mq@22` | `latest`  | 22.22.3 or later | [v22](../../get-started/) | [v22](https://martsinlabs.github.io/ngx-mq-demo/)     |
| 21       | `ngx-mq@21` | `v21-lts` | 20.19 or later   | [v21](../../v21/)         | [v21](https://martsinlabs.github.io/ngx-mq-demo/v21/) |
| 20       | `ngx-mq@3`  |           |                  | [v3](../../v3/)           | [v3](https://martsinlabs.github.io/ngx-mq-demo/v3/)   |
| 19       | `ngx-mq@2`  |           |                  | [v2](../../v2/)           | [v2](https://martsinlabs.github.io/ngx-mq-demo/v2/)   |
| 16 to 18 | `ngx-mq@1`  |           |                  | [v1](../../v1/)           | [v1](https://martsinlabs.github.io/ngx-mq-demo/v1/)   |

Every line has its own docs tree on this site and its own live demo. The version switcher above the
sidebar moves between the trees. The 21 and 22 lines share one API. The 3, 2, and 1 lines are frozen
at their last release.

`npm install ngx-mq` resolves to `latest`, the line for the newest Angular. Pin any other line with
its major.

```sh
npm install ngx-mq@21
```

## What changed in 22

- `forcedColors()` joined the media feature helpers.
- The `addListener` fallback for browsers without `MediaQueryList.addEventListener` was removed.
  Every browser Angular 22 supports has the standard API.

The Angular 21 line carries the same changes with the peer range `^21.0.0`. The
[changelog](../../changelog/) lists every release.
