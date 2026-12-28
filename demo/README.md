# ngx-mq demo

Standalone Angular application exercising the `ngx-mq` helpers, with server-side rendering. It
depends on the library build in `../dist`, linked through the npm workspace.

## Run

From the repository root, install and build the library in watch mode:

```bash
npm install
npm run build:watch
```

In a second terminal, start the dev server on `http://localhost:4200`:

```bash
cd demo
npm start
```

## Server-side rendering

```bash
cd demo
npm run build
npm run serve:ssr:demo
```
