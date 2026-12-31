// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightTypeDoc from 'starlight-typedoc';
import { LINES, groupLabel } from './src/lines';

export default defineConfig({
  site: 'https://martsinlabs.github.io',
  base: '/ngx-mq',
  // The demo's express pins cookie 0.x at the workspace root. Bundling astro's own cookie 2.x into the server and
  // prerender builds keeps them on the copy astro resolves rather than the hoisted one.
  vite: {
    ssr: { noExternal: ['cookie'] },
    environments: { prerender: { resolve: { noExternal: ['cookie'] } } },
  },
  integrations: [
    starlight({
      title: 'ngx-mq',
      description: 'Media queries as Angular signals. One shared listener per query, released with the component.',
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/martsinlabs/ngx-mq' }],
      // fonts first, then tokens: theme.css derives every tint from the channels tokens.css declares.
      customCss: [
        '@fontsource/ibm-plex-sans/400.css',
        '@fontsource/ibm-plex-sans/500.css',
        '@fontsource/ibm-plex-sans/600.css',
        '@fontsource/ibm-plex-mono/400.css',
        '@fontsource/ibm-plex-mono/500.css',
        './src/styles/tokens.css',
        './src/styles/theme.css',
        './src/styles/lines.css',
      ],
      head: [
        // Browser chrome color per scheme. The values mirror the canvas backgrounds.
        { tag: 'meta', attrs: { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#17161d' } },
        { tag: 'meta', attrs: { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#fbfbfc' } },
        // The social card every page unfurls with. Starlight already declares the large-image Twitter card.
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://martsinlabs.github.io/ngx-mq/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1280' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '640' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://martsinlabs.github.io/ngx-mq/og.png' } },
      ],
      components: {
        Banner: './src/components/Banner.astro',
        Hero: './src/components/Hero.astro',
        Sidebar: './src/components/Sidebar.astro',
        SiteTitle: './src/components/SiteTitle.astro',
      },
      // Previous and next links stay inside a line.
      routeMiddleware: './src/route-data.ts',
      plugins: [
        starlightTypeDoc({
          entryPoints: ['../src/index.ts'],
          tsconfig: '../tsconfig.json',
          typeDoc: {
            name: 'API reference',
            exclude: ['**/*.spec.ts'],
            excludeInternal: true,
            excludePrivate: true,
            entryFileName: 'index',
            disableSources: true,
            categorizeByGroup: false,
            categoryOrder: [
              'Breakpoints',
              'Media features',
              'Custom queries',
              'Combining signals',
              'Providers',
              'Types',
              'Injection tokens',
              '*',
            ],
            parametersFormat: 'table',
            useCodeBlocks: true,
            externalSymbolLinkMappings: {
              '@angular/core': {
                Provider: 'https://angular.dev/api/core/Provider',
                Signal: 'https://angular.dev/api/core/Signal',
                InjectionToken: 'https://angular.dev/api/core/InjectionToken',
              },
            },
          },
        }),
      ],
      // One group per line, labeled through the registry. The Sidebar override shows the active one.
      sidebar: LINES.map(line => ({ label: groupLabel(line), items: line.sidebar })),
    }),
  ],
});
