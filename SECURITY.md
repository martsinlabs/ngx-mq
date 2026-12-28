# Security Policy

This document describes the private channel for reporting vulnerabilities in `ngx-mq`.

## Reporting a vulnerability

Use the GitHub Security Advisory form:
[github.com/martsinlabs/ngx-mq/security/advisories/new](https://github.com/martsinlabs/ngx-mq/security/advisories/new).
It opens a private advisory visible only to the maintainers.

Do not file a public issue, pull request, or discussion for a security report.

Include what you can of the following:

- The issue and its impact.
- Steps to reproduce, ideally a minimal proof of concept.
- The affected `ngx-mq` and Angular versions.

## Supported versions

| Version           | Supported |
| ----------------- | --------- |
| `22.x`            | Yes       |
| `21.x`            | Yes       |
| `3.x` and earlier | No        |

Security fixes land in the latest release of each supported line. Each line stays supported while
Angular supports its major.

## What to expect

- Acknowledgment within 5 business days.
- Progress updates through the advisory until the fix ships.
- Credit in the published advisory, unless you prefer to stay anonymous.
