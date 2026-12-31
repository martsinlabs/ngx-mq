// The major lines of ngx-mq with a docs tree on this site. The latest line lives at the site root
// and every earlier line under `v<major>/`. astro.config.mjs builds one sidebar group per line from
// this list, the Sidebar override shows the group of the line a page sits in, and the Banner
// override marks every page outside the latest line.

/** One sidebar entry: a page, or a labeled group of entries. */
export type SidebarEntry =
  { readonly label: string; readonly slug: string } | { readonly label: string; readonly items: SidebarEntry[] };

export interface DocsLine {
  /** The major version the line carries. */
  readonly major: number;
  /** The Angular versions the line is for, as readers see them. */
  readonly angular: string;
  /** URL base of the line's tree, empty for the latest line at the site root. */
  readonly base: string;
  /** The npm dist-tag the line installs from, or null for a frozen line without one. */
  readonly tag: string | null;
  /** The first docs page of the line, where the switcher lands when the line lacks the current page. */
  readonly home: string;
  /** The sidebar of the line. */
  readonly sidebar: SidebarEntry[];
}

const page = (label: string, slug: string): SidebarEntry => ({ label, slug });
const group = (label: string, items: SidebarEntry[]): SidebarEntry => ({ label, items });

// Pages about the lines themselves, kept once at the site root and linked from every line.
const ANGULAR_VERSIONS = page('Angular versions', 'guides/angular-versions');
const CHANGELOG = page('Changelog', 'changelog');

// Sidebar entries for generated API pages, one per symbol under `<base>api/<kind>/`.
const api = (base: string, kind: string, names: string[]): SidebarEntry[] =>
  names.map(name => page(name, `${base}api/${kind}/${name.toLowerCase()}`));

const MEDIA_FEATURES_3 = [
  'orientation',
  'colorScheme',
  'displayMode',
  'reducedMotion',
  'prefersContrast',
  'hover',
  'anyHover',
  'pointer',
  'anyPointer',
  'colorGamut',
];

// Line 22 added forcedColors.
const MEDIA_FEATURES_22 = [...MEDIA_FEATURES_3.slice(0, 5), 'forcedColors', ...MEDIA_FEATURES_3.slice(5)];

// The API reference of a line with TSDoc, grouped the way the library groups its helpers.
function apiReference(base: string, mediaFeatures: string[]): SidebarEntry {
  return group('API reference', [
    page('Overview', `${base}api`),
    group('Breakpoints', api(base, 'functions', ['up', 'down', 'between'])),
    group('Media features', api(base, 'functions', mediaFeatures)),
    group('Custom queries', api(base, 'functions', ['matchMediaSignal'])),
    group('Combining signals', api(base, 'functions', ['and', 'or', 'not'])),
    group(
      'Providers',
      api(base, 'functions', [
        'provideBreakpoints',
        'provideTailwindBreakpoints',
        'provideBootstrapBreakpoints',
        'provideMaterialBreakpoints',
        'provideBreakpointEpsilon',
        'provideSsrValue',
      ])
    ),
    group('Types', [
      ...api(base, 'type-aliases', ['MqBreakpoints', 'DisplayModeOption']),
      ...api(base, 'interfaces', ['CreateMediaQueryOptions']),
    ]),
    group('Injection tokens', api(base, 'variables', ['MQ_BREAKPOINTS', 'MQ_BREAKPOINT_EPSILON', 'NGX_MQ_SSR_VALUE'])),
  ]);
}

// The full guide set, shared by the 22 and 21 lines.
function guides(base: string): SidebarEntry {
  return group('Guides', [
    page('Breakpoints', `${base}guides/breakpoints`),
    page('Media features', `${base}guides/media-features`),
    page('Combining signals', `${base}guides/composition`),
    page('Server-side rendering', `${base}guides/ssr`),
    page('Recipes', `${base}guides/recipes`),
    page('CDK BreakpointObserver', `${base}guides/cdk-breakpoint-observer`),
    ANGULAR_VERSIONS,
  ]);
}

// Lines documented from the README of their last release, one page per README section.
function readmeLine(major: number, angular: string): DocsLine {
  const base = `v${major}`;
  return {
    major,
    angular,
    base,
    tag: null,
    home: base,
    sidebar: [
      page('Overview', base),
      page('Breakpoints', `${base}/breakpoints`),
      page('Media features', `${base}/media-features`),
      page('Custom queries', `${base}/custom-queries`),
      page('Providers', `${base}/providers`),
      page('Types', `${base}/types`),
      ANGULAR_VERSIONS,
      CHANGELOG,
    ],
  };
}

export const LATEST: DocsLine = {
  major: 22,
  angular: '22',
  base: '',
  tag: 'latest',
  home: 'get-started',
  sidebar: [page('Get started', 'get-started'), guides(''), apiReference('', MEDIA_FEATURES_22), CHANGELOG],
};

/** Earlier lines, newest first, each frozen at its last release. */
export const ARCHIVED: DocsLine[] = [
  {
    major: 21,
    angular: '21',
    base: 'v21',
    tag: 'v21-lts',
    home: 'v21',
    sidebar: [page('Get started', 'v21'), guides('v21/'), apiReference('v21/', MEDIA_FEATURES_22), CHANGELOG],
  },
  {
    major: 3,
    angular: '20',
    base: 'v3',
    tag: null,
    home: 'v3',
    sidebar: [
      page('Get started', 'v3'),
      group('Guides', [
        page('Server-side rendering', 'v3/guides/ssr'),
        page('Recipes', 'v3/guides/recipes'),
        ANGULAR_VERSIONS,
      ]),
      apiReference('v3/', MEDIA_FEATURES_3),
      CHANGELOG,
    ],
  },
  readmeLine(2, '19'),
  readmeLine(1, '16 to 18'),
];

/** Every line, the latest first. */
export const LINES: DocsLine[] = [LATEST, ...ARCHIVED];

/** The sidebar group label of a line, shared by astro.config.mjs and the Sidebar override. */
export function groupLabel(line: DocsLine): string {
  return line.base === '' ? 'ngx-mq' : `ngx-mq@${line.major}`;
}

// The page slug of a docs URL path, with the site base and the surrounding slashes removed.
function slugOf(path: string, siteBase: string): string {
  const inner = path.startsWith(siteBase) ? path.slice(siteBase.length) : path;
  return inner.replace(/^\/+|\/+$/g, '');
}

/** The line a docs URL path sits in. Paths outside every archived tree belong to the latest line. */
export function lineForPath(path: string, siteBase: string): DocsLine {
  const slug = slugOf(path, siteBase);
  return ARCHIVED.find(line => slug === line.base || slug.startsWith(`${line.base}/`)) ?? LATEST;
}

/** Every page slug of a sidebar, in order. */
export function sidebarSlugs(sidebar: SidebarEntry[]): string[] {
  return sidebar.flatMap(entry => ('slug' in entry ? [entry.slug] : sidebarSlugs(entry.items)));
}

/** Where a page lives on another line: the same page when the line has it, otherwise the line's first page. */
export function pathOnLine(path: string, siteBase: string, target: DocsLine): string {
  const slug = slugOf(path, siteBase);
  const current = lineForPath(path, siteBase);
  const tail = current.base === '' ? slug : slug.slice(current.base.length + 1);
  const candidate = [target.base, tail].filter(part => part !== '').join('/');
  const found = sidebarSlugs(target.sidebar).includes(candidate) ? candidate : target.home;
  return `${siteBase}/${found}/`;
}
