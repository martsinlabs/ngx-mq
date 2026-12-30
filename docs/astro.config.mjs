// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightTypeDoc from 'starlight-typedoc';

/**
 * Sidebar entries for the generated API pages, grouped the way the library groups its helpers.
 * @param {string} kind
 * @param {string[]} names
 */
const api = (kind, names) => names.map(name => ({ label: name, slug: `api/${kind}/${name.toLowerCase()}` }));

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
      ],
      head: [
        // Browser chrome color per scheme. The values mirror the canvas backgrounds.
        { tag: 'meta', attrs: { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#17161d' } },
        { tag: 'meta', attrs: { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#fbfbfc' } },
      ],
      components: {
        Hero: './src/components/Hero.astro',
        SiteTitle: './src/components/SiteTitle.astro',
      },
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
      sidebar: [
        { label: 'Get started', slug: 'get-started' },
        {
          label: 'Guides',
          items: [
            { label: 'Breakpoints', slug: 'guides/breakpoints' },
            { label: 'Media features', slug: 'guides/media-features' },
            { label: 'Combining signals', slug: 'guides/composition' },
            { label: 'Server-side rendering', slug: 'guides/ssr' },
            { label: 'Recipes', slug: 'guides/recipes' },
            { label: 'Angular versions', slug: 'guides/angular-versions' },
          ],
        },
        {
          label: 'API reference',
          items: [
            { label: 'Overview', slug: 'api' },
            { label: 'Breakpoints', items: api('functions', ['up', 'down', 'between']) },
            {
              label: 'Media features',
              items: api('functions', [
                'orientation',
                'colorScheme',
                'displayMode',
                'reducedMotion',
                'prefersContrast',
                'forcedColors',
                'hover',
                'anyHover',
                'pointer',
                'anyPointer',
                'colorGamut',
              ]),
            },
            { label: 'Custom queries', items: api('functions', ['matchMediaSignal']) },
            { label: 'Combining signals', items: api('functions', ['and', 'or', 'not']) },
            {
              label: 'Providers',
              items: api('functions', [
                'provideBreakpoints',
                'provideTailwindBreakpoints',
                'provideBootstrapBreakpoints',
                'provideMaterialBreakpoints',
                'provideBreakpointEpsilon',
                'provideSsrValue',
              ]),
            },
            {
              label: 'Types',
              items: [
                ...api('type-aliases', ['MqBreakpoints', 'DisplayModeOption']),
                ...api('interfaces', ['CreateMediaQueryOptions']),
              ],
            },
            {
              label: 'Injection tokens',
              items: api('variables', ['MQ_BREAKPOINTS', 'MQ_BREAKPOINT_EPSILON', 'NGX_MQ_SSR_VALUE']),
            },
          ],
        },
        { label: 'Changelog', slug: 'changelog' },
      ],
    }),
  ],
});
