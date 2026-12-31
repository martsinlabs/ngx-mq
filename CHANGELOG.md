# Changelog

All notable changes to this project are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The major version follows Angular's. Minor
and patch versions within a line carry the package's own changes.

Releases before 3.0.0 are listed on the [tags page](https://github.com/martsinlabs/ngx-mq/tags).

## [Unreleased]

## [22.0.2] - 2026-12-31

### Changed

- The README leads with the playground animation.
- The live demo link opens the playground on GitHub Pages.
- The manifest's `homepage` points at the documentation site.

## [21.0.2] - 2026-12-31

### Changed

- The Angular 21 line carries the README and manifest changes listed under 22.0.2.

## [22.0.1] - 2026-12-29

### Fixed

- Query signals created inside an `effect()` in a component keep one retainer across re-runs. The
  registry now identifies a retainer by the host node in a node injector, where Angular hands out a
  fresh `DestroyRef` on every injection. In an environment injector the retainer stays the injector
  itself.

## [21.0.1] - 2026-12-29

### Fixed

- The Angular 21 line carries the retainer fix listed under 22.0.1.

## [22.0.0] - 2026-12-28

### Added

- `forcedColors()` media-feature helper.

### Changed

- **BREAKING:** the major version follows Angular's. `ngx-mq@22` runs on Angular 22 with the peer
  range `^22.0.0`. The version jumps from 3.1.0 to 22.0.0. Angular 20 stays on `ngx-mq@3`.
- Node 22.22.3 or later is required, in line with Angular 22.

### Removed

- The `addListener` fallback for browsers without `MediaQueryList.addEventListener`. Every browser
  Angular 22 supports has the standard API.

## [21.0.0] - 2026-12-28

The line for Angular 21. It carries every change listed under 22.0.0, with the peer range `^21.0.0`
and Node 20.19 or later.

## [3.1.0] - 2026-06-05

### Added

- `prefersContrast()` media-feature helper.

## [3.0.0] - 2026-06-04

### Added

- `and()`, `or()` and `not()` helpers to compose boolean query signals declaratively.
- `anyPointer()` and `colorGamut()` media-feature helpers.

### Changed

- **BREAKING:** the minimum supported Angular version is now `20` (peer range `>=20 <23`).
  Use `ngx-mq@2` for Angular 19, or `ngx-mq@1` for Angular 16-18.
- Replaced the internal use of Angular's private signal primitives with the public
  `computed()` API, reducing the risk of breakage across Angular versions.

[unreleased]: https://github.com/martsinlabs/ngx-mq/compare/v22.0.2...HEAD
[22.0.2]: https://github.com/martsinlabs/ngx-mq/compare/v22.0.1...v22.0.2
[21.0.2]: https://github.com/martsinlabs/ngx-mq/compare/v21.0.1...v21.0.2
[22.0.1]: https://github.com/martsinlabs/ngx-mq/compare/v22.0.0...v22.0.1
[21.0.1]: https://github.com/martsinlabs/ngx-mq/compare/v21.0.0...v21.0.1
[22.0.0]: https://github.com/martsinlabs/ngx-mq/compare/v3.1.0...v22.0.0
[21.0.0]: https://github.com/martsinlabs/ngx-mq/compare/v3.1.0...v21.0.0
[3.1.0]: https://github.com/martsinlabs/ngx-mq/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/martsinlabs/ngx-mq/releases/tag/v3.0.0
