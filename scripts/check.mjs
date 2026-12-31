import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { AGENT_LOOP_SHAPE, checkDecisions, COST_PARTS, loadSources, parseAgentCost, parseAgentLoop, parseDecision, runReportingSourceErrors, SITE, SourceError } from './architecture-sources.mjs';
import { adrLinkRewriter, MarkdownError, renderInlineMarkdown, renderMarkdown } from './markdown.mjs';
import { allPrograms, keyDecisions, resilienceAnswers } from './architecture-model.mjs';
import { changeCost, publishedSentence } from './agents-pages.mjs';
import { ARCHITECTURE_PAGES, BOXES, modelMismatches } from './render-architecture.mjs';
import { LANGUAGE_PAGES, pageFile, pageUrl, REDIRECT } from './language-pages.mjs';
import { ASSET_REFERENCE, assetVersion, builtPages as listBuiltPages } from './asset-versions.mjs';
import { ROOM_IDS } from '@khelias/ui/rooms';
import { themeInitScript } from '@khelias/ui/theme';
import { ADDRESSES } from './security-txt.mjs';
import { readPageCopy } from './site-header.mjs';
import { COPY } from '../src/landing/architecture/copy.js';
import { LOCALES, SITE_FOOTER_COPY, SITE_HEADER_COPY, THEME_STORAGE_KEY } from '../src/shared/site-locale.js';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

// The repo a built page's code links lead to; undefined on a page of no room's own.
function codeRepo(site, page) {
  if (site !== 'landing') return undefined;
  return [
    [/^(?:en\/)?architecture\/decisions\//, 'khe-architecture'],
    // Its own button to the same address stands under the header.
    [/^(?:en\/)?architecture\/services\//, undefined],
    [/^(?:en\/)?architecture\//, 'khe-homelab'],
    [/^(?:en\/)?agents\//, 'khe-workspace'],
    [/^ha\//, 'khe-home-assistant'],
  ].find(([path]) => path.test(page))?.[1];
}

// An attribute of a page's <html> tag, or undefined.
function htmlAttribute(html, name) {
  return html.match(/<html\b[^>]*>/)?.[0].match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
}

// A dark rule follows the family pattern (DESIGN.md Themes): under the media query on
// :root:not([data-theme="light"]), and the same declarations again on :root[data-theme="dark"],
// so a stored choice reaches it. Returns what breaks the pattern.
function unpairedDarkRules(sheet) {
  const SYSTEM = ':root:not([data-theme="light"])';
  const FORCED = ':root[data-theme="dark"]';
  sheet = sheet.replace(/\/\*[\s\S]*?\*\//g, '');
  const declarations = (body) => body.split(';').map((line) => line.trim()).filter((line) => line && !line.startsWith('color-scheme')).sort().join(';');
  const topLevel = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < sheet.length; i += 1) {
    if (sheet[i] === '{') {
      if (depth === 0) start = i;
      depth += 1;
    } else if (sheet[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        const selector = sheet.slice(sheet.lastIndexOf('}', start) + 1, start).trim();
        topLevel.push([selector, sheet.slice(start + 1, i)]);
      }
    }
  }
  const forcedRules = new Map(topLevel.filter(([selector]) => selector.startsWith(FORCED)));
  const problems = [];
  for (const [selector, body] of topLevel) {
    if (!selector.includes('prefers-color-scheme')) continue;
    if (selector !== '@media (prefers-color-scheme: dark)') {
      problems.push(`${selector} is not the family's dark pattern`);
      continue;
    }
    for (const [, inner, rule] of body.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const name = inner.trim();
      if (!name.startsWith(SYSTEM)) {
        problems.push(`${name} under prefers-color-scheme does not start with ${SYSTEM}`);
        continue;
      }
      const forced = FORCED + name.slice(SYSTEM.length);
      if (!forcedRules.has(forced)) problems.push(`${name} has no ${forced} twin`);
      else if (declarations(forcedRules.get(forced)) !== declarations(rule)) problems.push(`${name} and ${forced} differ`);
    }
  }
  const topLevelQueries = topLevel.filter(([selector]) => selector.includes('prefers-color-scheme')).length;
  if ((sheet.match(/prefers-color-scheme/g) || []).length > topLevelQueries) {
    problems.push('a prefers-color-scheme query sits inside another rule');
  }
  return problems;
}

// Each inline script of a page parses; a module's imports are left out, since they resolve only in
// a browser.
function parseInlineScripts(html) {
  for (const match of html.matchAll(/<script(?: type="module")?>([\s\S]*?)<\/script>/g)) {
    new Function(match[1].replace(/^\s*import\s.+;\s*$/gm, ''));
  }
}

function assertDarkPaired(sheet, name) {
  const unpaired = unpairedDarkRules(sheet);
  if (unpaired.length) throw new Error(unpaired.map((message) => `${name}: ${message}`).join('\n'));
}

// Each khe.ee page built once per language (khe-sites ADR-001): its own language, canonical,
// alternates (every one of them built, since the loop reads both), share image and structured
// data, the redirect where it reads the alternates, and a sitemap that lists exactly the indexed
// pages with no ?lang anywhere.
async function checkLanguagePages(landing, sitemap, sources) {
  const metas = (html, attribute, name) => [...html.matchAll(new RegExp(`<meta ${attribute}="${name}" content="([^"]*)">`, 'g'))].map((match) => match[1]);
  const links = (html, rel) => [...html.matchAll(new RegExp(`<link rel="${rel}"(?: hreflang="([^"]+)")? href="([^"]+)">`, 'g'))];
  for (const page of LANGUAGE_PAGES) {
    const texts = {};
    for (const locale of LOCALES) {
      const url = pageUrl(page, locale);
      const name = `dist/landing/${pageFile(page, locale)}`;
      const html = await readFile(join(landing, pageFile(page, locale)), 'utf8');
      const fail = (problem) => { throw new Error(`${name} ${problem}`); };
      if (htmlAttribute(html, 'lang') !== locale) fail(`is not <html lang="${locale}">`);
      const empty = html.match(/<([a-z][a-z0-9]*)\b[^>]*\sdata-i18n(?:-html)?="([^"]+)"[^>]*><\/\1>/);
      if (empty) fail(`leaves ${empty[2]} empty`);
      const canonical = links(html, 'canonical').map((match) => match[2]);
      if (canonical.length !== 1 || canonical[0] !== url) fail(`has canonical ${JSON.stringify(canonical)}, expected ["${url}"]`);
      if (metas(html, 'property', 'og:url').join() !== url) fail(`has og:url ${metas(html, 'property', 'og:url')}, expected ${url}`);
      const alternates = Object.fromEntries(links(html, 'alternate').map(([, lang, href]) => [lang, href]));
      const expected = { et: pageUrl(page, 'et'), en: pageUrl(page, 'en'), 'x-default': pageUrl(page, 'et') };
      if (JSON.stringify(alternates) !== JSON.stringify(expected)) fail(`has hreflang ${JSON.stringify(alternates)}, expected ${JSON.stringify(expected)}`);
      const head = html.slice(0, html.indexOf('</head>'));
      const redirect = head.indexOf(REDIRECT);
      const lastAlternate = head.lastIndexOf('<link rel="alternate"');
      const firstStylesheet = head.indexOf('<link rel="stylesheet"');
      if (redirect < 0 || redirect < lastAlternate || (firstStylesheet >= 0 && redirect > firstStylesheet)) fail('does not have the language redirect after its alternates and before its first stylesheet');
      if (metas(html, 'property', 'og:locale').join() !== { et: 'et_EE', en: 'en_US' }[locale]) fail(`has og:locale ${metas(html, 'property', 'og:locale')}`);
      const image = metas(html, 'property', 'og:image');
      const imageName = page.picture ? `share/${page.picture}.jpg` : locale === 'et' ? 'og-image-et.png' : 'og-image.png';
      if (image.join() !== `${SITE}/${imageName}`) fail(`has og:image ${image}, expected ${SITE}/${imageName}`);
      if (!existsSync(join(landing, imageName))) fail(`shares ${imageName}, which was not built`);
      if (metas(html, 'name', 'twitter:card').join() !== 'summary_large_image') fail('is not twitter:card summary_large_image');
      if (Boolean(page.noindex) !== metas(html, 'name', 'robots').some((value) => value.includes('noindex'))) fail(page.noindex ? 'is not noindex' : 'is noindex');
      const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
      if (scripts.length !== 1) fail(`has ${scripts.length} JSON-LD scripts, expected 1`);
      let jsonLd;
      try {
        jsonLd = JSON.parse(scripts[0][1]);
      } catch (error) {
        fail(`has JSON-LD that does not parse: ${error.message}`);
      }
      const nodes = jsonLd['@graph'] ?? [jsonLd];
      const languages = nodes.filter((node) => 'inLanguage' in node).map((node) => node.inLanguage);
      if (!languages.length || languages.some((value) => value !== locale)) fail(`has JSON-LD inLanguage ${JSON.stringify(languages)}, expected ${locale}`);
      const website = nodes.find((node) => node['@type'] === 'WebSite');
      if (page.id === 'home' && website?.name !== 'KHE') fail(`names its WebSite ${website?.name}, expected KHE`);
      texts[locale] = { title: html.match(/<title>([^<]*)<\/title>/)?.[1], description: metas(html, 'name', 'description').join() };
    }
    for (const key of ['title', 'description']) {
      if (!texts.et[key] || texts.et[key] === texts.en[key]) throw new Error(`${page.file} has the same ${key} in Estonian and English: ${texts.et[key]}`);
    }
  }

  // The ADR pages are English only: their own canonical and no alternates. An ADR's text may
  // name hreflang, so only the attribute counts.
  for (const decision of sources.decisions) {
    const html = await readFile(join(landing, 'architecture/decisions', decision.id, 'index.html'), 'utf8');
    if (/\shreflang=/.test(html)) throw new Error(`dist/landing/architecture/decisions/${decision.id}/index.html has hreflang; an ADR page is English only`);
  }

  // The sitemap lists exactly the indexed pages: the language pages, the ADR pages
  // /ha/ and /2026/, plus /stories/, which khe-stories serves from its own mount, never from dist. The
  // workshop and the stories, each on its own mount, have sitemaps of their own.
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (sitemap.includes('?lang')) throw new Error('sitemap.xml carries a ?lang address');
  const expected = new Set([
    ...LANGUAGE_PAGES.filter((page) => !page.noindex).flatMap((page) => LOCALES.map((locale) => pageUrl(page, locale))),
    ...sources.decisions.map((decision) => `${SITE}/architecture/decisions/${decision.id}/`),
    `${SITE}/ha/`,
    `${SITE}/2026/`,
    `${SITE}/stories/`,
  ]);
  const listed = new Set(locs);
  if (listed.size !== locs.length) throw new Error('sitemap.xml lists an address twice');
  const missing = [...expected].filter((url) => !listed.has(url));
  const extra = locs.filter((url) => !expected.has(url));
  if (missing.length || extra.length) throw new Error(`sitemap.xml misses ${JSON.stringify(missing)} and lists ${JSON.stringify(extra)} beyond the built pages`);
}

await runReportingSourceErrors(async () => {
  const htmlFiles = [
    'src/landing/index.html',
    ...ARCHITECTURE_PAGES.map(({ path }) => `src/landing/${path}`),
    'scripts/templates/decision.html',
    'src/landing/privacy/index.html',
    'src/landing/404.html',
    'src/games/index.html',
    'src/games/privacy/index.html',
    'src/games/404.html',
  ];

  const requiredMarkers = [
    '/assets/site-locale.js',
    '/assets/analytics-consent.js',
    '/assets/site-header.css',
    '/assets/site.css',
  ];

  for (const relativePath of htmlFiles) {
    const content = await readFile(join(root, relativePath), 'utf8');
    for (const marker of requiredMarkers) {
      if (!content.includes(marker)) {
        throw new Error(`${relativePath} is missing ${marker}`);
      }
    }
    if (content.includes('<style>')) {
      throw new Error(`${relativePath} still contains inline CSS`);
    }
    if (content.includes('href="/fonts/') || content.includes("url('/fonts/")) {
      throw new Error(`${relativePath} still references root-level fonts`);
    }

    parseInlineScripts(content);
  }

  const sourceFiles = [
    ...htmlFiles,
    'src/shared/analytics-consent.js',
    'src/shared/site-locale.js',
    'src/shared/site-header.css',
    'src/shared/site.css',
    'src/landing/ha/index.html',
    'src/landing/2026/index.html',
    'src/landing/2026/story.js',
    'scripts/ha-page.mjs',
    'src/landing/architecture/architecture.js',
    'src/landing/architecture/copy.js',
  ];
  const bannedText = [
    'Tarkvaraarhitekt töö poolest',
    'Nokitseja loomult',
    'Ise majutatud Tallinnas',
    'Self-hosted in Tallinn',
  ];

  // The pre-family tokens are gone from khe-sites' own sources.
  const oldToken = /(?<![\w-])--(bg|text|text-dim|text-muted|text-faint|border|border-hover|card-bg|accent|accent-bright|accent-deep|accent-warm|accent-cool|accent-border|display-font|serif)(?![\w-])/;
  for (const relativePath of sourceFiles) {
    const content = await readFile(join(root, relativePath), 'utf8');
    const oldUse = content.match(oldToken);
    if (oldUse) throw new Error(`${relativePath} still uses ${oldUse[0]}; the family tokens replace it (DESIGN.md)`);
    const versioned = [...content.matchAll(ASSET_REFERENCE)].find((match) => match[2] !== undefined);
    if (versioned) throw new Error(`${relativePath} hand-versions ${versioned[0]}; the build stamps ?v= from the file's hash`);
    for (const text of bannedText) {
      if (content.includes(text)) {
        throw new Error(`${relativePath} contains stale copy: ${text}`);
      }
    }
  }

  // DESIGN.md's frontmatter colours are the light :root tokens of site-header.css, and the dark
  // block names the same tokens (unpairedDarkRules below keeps the two dark blocks equal).
  const tokenCss = await readFile(join(root, 'src/shared/site-header.css'), 'utf8');
  const tokenBlock = (selector, css = tokenCss, name = 'site-header.css') => {
    const start = css.search(new RegExp(`^\\s*${selector.replace(/[[\]().*+?^$|\\]/g, '\\$&')} \\{`, 'm'));
    if (start < 0) throw new Error(`${name} has no ${selector} block`);
    const body = css.slice(start, css.indexOf('}', start));
    return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{3,8})\s*;/gi)].map(([, name, value]) => [name, value.toLowerCase()]));
  };
  const design = await readFile(join(root, 'DESIGN.md'), 'utf8');
  const designColours = design.match(/^colors:\n((?: {2}.+\n)+)/m)?.[1] ?? '';
  const frontmatter = Object.fromEntries([...designColours.matchAll(/^ {2}([\w-]+): "(#[0-9a-f]{3,8})"$/gim)].map(([, name, value]) => [name, value.toLowerCase()]));
  const { primary, ...familyColours } = frontmatter;
  const light = tokenBlock(':root');
  const sameTokens = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  if (!Object.keys(light).length || !sameTokens(familyColours, light)) {
    throw new Error(`DESIGN.md colours ${JSON.stringify(familyColours)} differ from the light :root tokens ${JSON.stringify(light)} in site-header.css`);
  }
  if (primary !== light.ink) throw new Error('DESIGN.md primary is not the ink token');
  const forcedDark = tokenBlock(':root[data-theme="dark"]');
  if (Object.keys(light).sort().join() !== Object.keys(forcedDark).sort().join()) {
    throw new Error('site-header.css: :root[data-theme="dark"] names other tokens than the light :root');
  }
  // The consent banner renders on game pages without the family tokens, so it reads only its own
  // --khe-consent-* copy of them, equal to site-header.css in each theme (estate ADR-019).
  const consentName = 'analytics-consent.js';
  const consentCss = (await readFile(join(root, 'src/shared', consentName), 'utf8')).match(/style\.textContent = `([^`]*)`/)?.[1];
  if (!consentCss) throw new Error(`${consentName} has no style.textContent template`);
  const foreignVar = consentCss.match(/var\((--(?!khe-consent-)[\w-]+)/);
  if (foreignVar) throw new Error(`${consentName} reads ${foreignVar[1]}; the banner uses only its own --khe-consent-* values`);
  const consentLight = tokenBlock('.khe-analytics-consent', consentCss, consentName);
  const consentDark = tokenBlock(':root[data-theme="dark"] .khe-analytics-consent', consentCss, consentName);
  const consentNames = Object.keys(consentLight);
  if (!consentNames.length || consentNames.some((name) => !name.startsWith('khe-consent-'))) {
    throw new Error(`${consentName}: .khe-analytics-consent sets ${consentNames.join(', ') || 'nothing'}, not only --khe-consent-* values`);
  }
  for (const [theme, own, family] of [['light', consentLight, light], ['dark', consentDark, forcedDark]]) {
    const expected = Object.fromEntries(consentNames.map((name) => [name, family[name.slice('khe-consent-'.length)]]));
    if (!sameTokens(own, expected)) {
      throw new Error(`${consentName}: the ${theme} values ${JSON.stringify(own)} are not site-header.css's ${JSON.stringify(expected)}`);
    }
  }
  // It floats like the rooms menu, so it carries the same shadow.
  const packageCss = Object.fromEntries(await Promise.all(['font', 'site-header', 'site-footer']
    .map(async (name) => [name, await readFile(fileURLToPath(import.meta.resolve(`@khelias/ui/${name}.css`)), 'utf8')])));
  const menuShadow = packageCss['site-header'].match(/--khe-header-menu-shadow:\s*([^;]+);/)?.[1];
  const consentShadow = consentCss.match(/box-shadow:\s*([^;]+);/)?.[1];
  if (!menuShadow || consentShadow !== menuShadow) {
    throw new Error(`${consentName}: box-shadow ${consentShadow} is not @khelias/ui's --khe-header-menu-shadow ${menuShadow}`);
  }
  assertDarkPaired(consentCss, consentName);
  // The header's and the footer's colours are @khelias/ui's values (estate ADR-035 point 4); each is a colour of DESIGN.md's table in its theme.
  const designTable = Object.fromEntries([...design.matchAll(/^\| ([\w-]+) \| (#[0-9a-f]{6}) \| (#[0-9a-f]{6}) \|/gim)]
    .map(([, name, lightValue, darkValue]) => [name, [lightValue.toLowerCase(), darkValue.toLowerCase()]]));
  const packageColours = {
    'site-header': {
      bg: 'paper', text: 'ink', 'text-muted': 'muted', suffix: 'home', 'menu-bg': 'surface', 'menu-border': 'rule-strong',
      'menu-current-bg': 'sunken', 'menu-divider': 'rule', 'switcher-bg': 'chip', 'button-pressed-text': 'paper',
    },
    'site-footer': { border: 'rule', text: 'muted', 'text-hover': 'ink', 'code-bg': 'chip', focus: 'home' },
  };
  const lone = '.language-switcher:not(.site-header *)';
  const packageThemes = {
    'site-header': [`:where(.site-header, ${lone})`, `:where(:root[data-theme="dark"] :is(.site-header, ${lone}))`],
    'site-footer': [':where(.site-footer)', ':where(:root[data-theme="dark"] .site-footer)'],
  };
  for (const [file, colours] of Object.entries(packageColours)) {
    packageThemes[file].forEach((selector, theme) => {
      const values = tokenBlock(selector, packageCss[file], `@khelias/ui's ${file}.css`);
      for (const [name, token] of Object.entries(colours)) {
        const value = values[`khe-${file.slice('site-'.length)}-${name}`];
        const expected = designTable[token]?.[theme];
        if (!expected) throw new Error(`DESIGN.md's Colors table has no row for ${token}`);
        if (value !== expected) throw new Error(`@khelias/ui's ${theme ? 'dark' : 'light'} ${file} ${name} is ${value}, DESIGN.md says ${token}, ${expected}`);
      }
    });
  }

  // A page committed to one theme (estate ADR-035 point 2) has that theme's paper alone, in its
  // theme-color and in its web app manifest, if it has one.
  const papers = { light: light.paper, dark: forcedDark.paper };
  for (const relativePath of htmlFiles) {
    const content = await readFile(join(root, relativePath), 'utf8');
    const theme = htmlAttribute(content, 'data-theme');
    if (theme) {
      const paper = papers[theme];
      if (!paper || (content.match(/<meta name="theme-color"/g) || []).length !== 1 || !content.includes(`<meta name="theme-color" content="${paper}">`)) {
        throw new Error(`${relativePath} is committed to ${theme} but lacks the one theme-color of its paper`);
      }
      const manifestHref = content.match(/<link rel="manifest" href="([^"]+)"/)?.[1];
      if (manifestHref) {
        const siteRoot = relativePath.split('/').slice(0, 2).join('/');
        const manifest = JSON.parse(await readFile(join(root, siteRoot, manifestHref), 'utf8'));
        if (manifest.background_color !== paper || manifest.theme_color !== paper) {
          throw new Error(`${relativePath}: its manifest's background_color and theme_color are not the ${theme} paper ${paper}`);
        }
      }
      continue;
    }
    for (const [scheme, paper] of Object.entries(papers)) {
      if (!content.includes(`<meta name="theme-color" content="${paper}" media="(prefers-color-scheme: ${scheme})">`)) {
        throw new Error(`${relativePath}: the ${scheme} theme-color is not the ${scheme} paper token ${paper}`);
      }
    }
  }

  // Every data-i18n key of a page with an inline COPY is in both of its languages. The source
  // page, not the built one: the header and footer keys live in SITE_HEADER_COPY and SITE_FOOTER_COPY.
  for (const relativePath of htmlFiles) {
    const html = await readFile(join(root, relativePath), 'utf8');
    const pageCopy = readPageCopy(html, relativePath);
    if (!pageCopy) continue;
    for (const [, key] of html.matchAll(/data-i18n(?:-html|-aria)?="([^"]+)"/g)) {
      for (const locale of ['et', 'en']) {
        if (typeof pageCopy[locale]?.[key] !== 'string') throw new Error(`${relativePath} uses ${key}, which its COPY.${locale} lacks`);
      }
    }
  }

  // A box on the landing has the name and the logo its room has in the menu and on its own page.
  // The logo is an empty span that the header's CSS fills, so a wrong id would only show as a gap.
  const landingHtml = await readFile(join(root, 'src/landing/index.html'), 'utf8');
  const headerCss = await readFile(join(root, 'dist/landing/assets/site-header.css'), 'utf8');
  const landingCopy = readPageCopy(landingHtml, 'src/landing/index.html');
  for (const { id, name } of BOXES) {
    for (const locale of LOCALES) {
      const box = landingCopy[locale][`${id}Title`];
      if (box !== name[locale]) throw new Error(`src/landing/index.html calls the ${id} box "${box}" in ${locale}, the menu "${name[locale]}"`);
    }
    if (!landingHtml.includes(`<span class="site-header__logo" data-khe-logo="${id}" aria-hidden="true"></span><span data-i18n="${id}Title">`)) {
      throw new Error(`src/landing/index.html lacks the ${id} logo before its name`);
    }
    if (!headerCss.includes(`.site-header__logo[data-khe-logo="${id}"]`)) throw new Error(`site-header.css draws no ${id} logo`);
  }

  await import(pathToFileURL(join(root, 'src/shared/site-locale.js')).href);

  function expectRender(name, source, expected, privateRepoUrls = []) {
    const html = renderMarkdown(source, { file: name, rewriteLink: adrLinkRewriter(new Set(['008']), privateRepoUrls) });
    if (!html.includes(expected)) {
      throw new Error(`Markdown fixture "${name}": expected ${expected} in\n${html}`);
    }
  }

  function expectThrow(name, source, expected) {
    try {
      renderMarkdown(source, { file: name, firstLine: 10, rewriteLink: adrLinkRewriter(new Set(['008'])) });
    } catch (error) {
      if (error instanceof MarkdownError && error.message.includes(expected)) return;
      throw new Error(`Markdown fixture "${name}": wrong error ${error.message}`);
    }
    throw new Error(`Markdown fixture "${name}": rendered instead of failing`);
  }

  expectRender('escaping', 'Pin `image: <name>:main@sha256:<digest>` & go.', '<code>image: &lt;name&gt;:main@sha256:&lt;digest&gt;</code> &amp; go.');
  expectRender('nested list', '- top\n  - inner one\n    continued\n  - inner two', '<ul><li>top<ul><li>inner one continued</li><li>inner two</li></ul></li></ul>');
  expectRender('two-digit ordered item', '10. **Ten.**\n    still ten', '<ol start="10"><li><strong>Ten.</strong> still ten</li></ol>');
  expectRender('start across a heading', '### A\n\n1. one\n\n### B\n\n5. five', '<h3 id="b">B</h3>\n<ol start="5"><li>five</li></ol>');
  expectRender('blank-separated items', '1. one\n\n2. two\n\nAfter.', '<ol start="1"><li>one</li><li>two</li></ol>\n<p>After.</p>');
  expectRender('code in link text', 'See [`khe-homelab`](https://github.com/khelias/khe-homelab).', '<a href="https://github.com/khelias/khe-homelab"><code>khe-homelab</code></a>');
  expectRender('bold in a list item', '- **Visibility.** Per repo, *really*.', '<li><strong>Visibility.</strong> Per repo, <em>really</em>.</li>');
  expectRender('ADR link rewrite', 'As [ADR-008](008-container-images.md) says.', '<a href="/architecture/decisions/008/">ADR-008</a>');
  expectRender('private repo link', 'In [`khe-x`](https://github.com/khelias/khe-x/blob/main/a.md), not [khe-x-y](https://github.com/khelias/khe-x-y).', 'In <code>khe-x</code>, not <a href="https://github.com/khelias/khe-x-y">', ['https://github.com/khelias/khe-x']);
  expectThrow('table', 'Text\n\n| a | b |', 'table');
  expectThrow('fence', '```\ncode\n```', 'fenced block');
  expectThrow('deep nesting', '- a\n  - b\n    - c', 'nested two levels');
  expectThrow('relative link', 'See [doc](../README.md).', 'relative link');
  expectThrow('unknown ADR', 'See [ADR-099](099-nothing.md).', 'ADR-099');
  expectThrow('raw HTML', 'A <b>bold</b> claim.', 'raw HTML');
  expectThrow('line number', 'one\n\n> quote', 'line number:12');
  expectThrow('inline line number', 'one\ntwo <b>three</b>', 'inline line number:11');

  // The agent-loop snapshot's reader refuses a missing, unknown or fractional count (estate ADR-044).
  const loopFixture = Object.fromEntries(Object.entries(AGENT_LOOP_SHAPE).map(([key, shape]) => {
    if (shape === 'date') return [key, '2026-10-22'];
    if (shape === 'count') return [key, 1];
    return [key, Object.fromEntries(shape.map((inner) => [inner, 1]))];
  }));
  parseAgentLoop(JSON.stringify(loopFixture));
  // So does the cost snapshot's.
  const costFixture = { since: '2026-11-12', until: '2026-12-24', months: { '2026-11': { dollars: 1, changes: 1 } }, plans: 1, medianPlan: 1, parts: Object.fromEntries(COST_PARTS.map((part) => [part, 1])) };
  parseAgentCost(JSON.stringify(costFixture));
  for (const [change, fragment] of [[{ extra: 1 }, 'unknown extra'], [{ months: {} }, 'no month'], [{ months: [] }, 'no month'], [{ months: { '2026-11': { dollars: 1.5, changes: 1 } } }, 'not a whole count'], [{ months: { '2026-11': { dollars: 1 } } }, 'lacks changes'], [{ parts: {} }, 'lacks plan'], [{ until: 'today' }, 'not a YYYY-MM-DD date']]) {
    let refused = '';
    try { parseAgentCost(JSON.stringify({ ...costFixture, ...change })); } catch (error) { refused = error.message; }
    if (!refused.includes(fragment)) throw new Error(`parseAgentCost took ${JSON.stringify(change)}`);
  }
  // changeCost leaves out the unfinished month of until when full months exist, and never prints Infinity.
  const partialRange = changeCost({ until: '2027-01-02', months: { '2026-11': { dollars: 300, changes: 100 }, '2026-12': { dollars: 500, changes: 100 }, '2027-01': { dollars: 150, changes: 5 } } });
  if (!partialRange.includes('$3.00–5.00') || partialRange.includes('30.00')) throw new Error(`changeCost included partial month: ${partialRange}`);
  const zeroChanges = changeCost({ until: '2026-12-24', months: { '2026-11': { dollars: 100, changes: 0 } } });
  if (zeroChanges.includes('Infinity') || zeroChanges.includes('NaN')) throw new Error(`changeCost broke on zero changes: ${zeroChanges}`);
  // The sentence on published changes says a number of reverted ones, or in words that there are none.
  if (!publishedSentence(loopFixture).includes('data-metric="reverted"') || publishedSentence({ ...loopFixture, revertedPlans: 0 }).includes('data-metric="reverted"')) {
    throw new Error('publishedSentence() does not follow the count of reverted plans');
  }
  const expectLoopThrow = (name, mutate, fragment) => {
    const data = structuredClone(loopFixture);
    mutate(data);
    try {
      parseAgentLoop(JSON.stringify(data));
    } catch (error) {
      if (error instanceof SourceError && error.message.includes(fragment)) return;
      throw error;
    }
    throw new Error(`parseAgentLoop accepted a snapshot with ${name}`);
  };
  expectLoopThrow('a key removed', (data) => delete data.plans, 'lacks plans');
  expectLoopThrow('an unknown key', (data) => { data.extra = 1; }, 'unknown extra');
  expectLoopThrow('an inner key removed', (data) => delete data.planReview.dropped, 'planReview lacks dropped');
  expectLoopThrow('a fractional count', (data) => { data.planCheck.acted = 1.5; }, 'planCheck.acted is not a whole count');
  expectLoopThrow('a bad date', (data) => { data.until = '19.11.2026'; }, 'until is not a YYYY-MM-DD date');

  // The decision reader takes a register in force beside its stubs (khe-architecture AGENTS.md
  // Rule 3): a stub has its header bullets and no sections, and points onward.
  const decisionFixture = (id, slug, bullets, body = '') => parseDecision(`decisions/${id}-${slug}.md`, `# ADR-${id}: ${slug}\n\n${bullets.join('\n')}\n${body}`);
  const inForce = decisionFixture('002', 'kept', ['- **Status:** Accepted (2026-11-21)', '- **Supersedes:** [ADR-001](001-old.md)'], '\n## Context\n\nWhy.\n');
  const superseded = decisionFixture('001', 'old', ['- **Status:** Superseded (2026-11-21)', '- **Superseded by:** [ADR-002](002-kept.md)']);
  const movedLink = decisionFixture('003', 'away', ['- **Status:** Moved (2026-11-21)', '- **Moved to:** [khe-x `docs/a.md`](https://github.com/khelias/khe-x/blob/main/docs/a.md)']);
  const movedProse = decisionFixture('004', 'hidden', ['- **Status:** Moved (2026-11-21)', '- **Moved to:** khe-y `docs/decisions/` (private)']);
  checkDecisions([superseded, inForce, movedLink, movedProse]);
  if (!inForce.inForce || inForce.stub || superseded.inForce || !superseded.stub || !movedLink.stub || !movedProse.stub) {
    throw new Error('Decision fixtures: in force and stub read wrong');
  }
  if (superseded.supersededBy.join() !== '002' || movedLink.supersedes.length) throw new Error('Decision fixtures: onward links read wrong');
  const movedHtml = (decision) => renderInlineMarkdown(decision.movedTo, { file: decision.file, line: decision.movedToLine, rewriteLink: adrLinkRewriter(new Set()) });
  if (movedHtml(movedLink) !== '<a href="https://github.com/khelias/khe-x/blob/main/docs/a.md">khe-x <code>docs/a.md</code></a>') {
    throw new Error(`Decision fixtures: Moved to link renders as ${movedHtml(movedLink)}`);
  }
  if (movedHtml(movedProse) !== 'khe-y <code>docs/decisions/</code> (private)') throw new Error(`Decision fixtures: Moved to prose renders as ${movedHtml(movedProse)}`);
  const expectDecisionsThrow = (name, decisions, fragment) => {
    try {
      checkDecisions(decisions());
    } catch (error) {
      if (error instanceof SourceError && error.message.includes(fragment)) return;
      throw error;
    }
    throw new Error(`checkDecisions accepted ${name}`);
  };
  expectDecisionsThrow('a Moved stub without Moved to', () => [decisionFixture('005', 'lost', ['- **Status:** Moved (2026-11-21)'])], 'Moved without a "Moved to" home');
  expectDecisionsThrow('a Superseded stub without Superseded by', () => [decisionFixture('005', 'lost', ['- **Status:** Superseded (2026-11-21)'])], 'Superseded without');
  expectDecisionsThrow('an Accepted decision with no sections', () => [decisionFixture('005', 'empty', ['- **Status:** Accepted (2026-11-21)'])], 'Accepted with no sections');
  expectDecisionsThrow('a Moved to on an Accepted decision', () => [decisionFixture('005', 'both', ['- **Status:** Accepted (2026-11-21)', '- **Moved to:** khe-y'], '\n## Context\n')], 'a "Moved to" bullet, but the status is Accepted');
  expectDecisionsThrow('a Deprecated stub with no way onward', () => [decisionFixture('005', 'gone', ['- **Status:** Deprecated (2026-11-21)'])], 'Deprecated without');
  const deprecated = decisionFixture('005', 'gone', ['- **Status:** Deprecated (2026-11-21)', '- **Moved to:** khe-y']);
  checkDecisions([deprecated]);
  try {
    decisionFixture('005', 'twice', ['- **Status:** Moved (2026-11-21)', '- **Moved to:** khe-x', '- **Moved to:** khe-y']);
    throw new Error('parseDecision accepted a second Moved to bullet');
  } catch (error) {
    if (!(error instanceof SourceError && error.message.includes('a second "Moved to" bullet'))) throw error;
  }

  const sources = await loadSources();
  const knownIds = new Set(sources.decisions.map((decision) => decision.id));
  for (const decision of sources.decisions) {
    renderMarkdown(decision.body, {
      file: decision.file,
      firstLine: decision.bodyStartLine,
      rewriteLink: adrLinkRewriter(knownIds),
    });
  }

  const mismatches = modelMismatches(sources);
  if (mismatches.length) throw new Error(mismatches.join('\n'));

  for (const [name, copy] of [
    ['copy.js: COPY', COPY],
    ['site-locale.js: SITE_HEADER_COPY', SITE_HEADER_COPY],
    ['site-locale.js: SITE_FOOTER_COPY', SITE_FOOTER_COPY],
  ]) {
    for (const locale of Object.keys(copy)) {
      for (const key of Object.keys(copy.en)) {
        if (typeof copy[locale][key] !== 'string') throw new Error(`${name}.${locale} has no ${key}`);
      }
      for (const key of Object.keys(copy[locale])) {
        if (!(key in copy.en)) throw new Error(`${name}.${locale}.${key} has no ${name}.en counterpart`);
      }
    }
  }
  for (const script of sourceFiles.filter((path) => path.endsWith('.js'))) {
    execFileSync(process.execPath, ['--check', join(root, script)], { stdio: 'inherit' });
  }

  const css = await readFile(join(root, 'src/shared/site.css'), 'utf8');
  const archCss = css.slice(css.indexOf('/* Architecture */'), css.indexOf('/* End architecture */'));
  if (!archCss || css.indexOf('/* End architecture */') < 0) throw new Error('site.css has no Architecture section markers');
  for (const banned of ['animation', 'drop-shadow', 'box-shadow', 'gradient']) {
    if (archCss.includes(banned)) throw new Error(`site.css Architecture section uses ${banned}`);
  }
  for (const name of ['site-header.css', 'site.css']) {
    const sheet = await readFile(join(root, 'src/shared', name), 'utf8');
    assertDarkPaired(sheet, name);
  }

  // The rest checks the build output; npm run check builds first.
  const landing = join(root, 'dist/landing');
  const builtHeaderCss = await readFile(join(landing, 'assets/site-header.css'), 'utf8');
  const fonts = [...builtHeaderCss.matchAll(/url\('\/assets\/fonts\/([^']+)'\)/g)].map(([, file]) => file);
  if (fonts.length !== 2) throw new Error(`dist/landing/assets/site-header.css loads ${fonts.length} fonts from /assets/fonts/, not the family's two`);
  // The menu's pictures too; a relative one would be the package's path, which no site serves.
  for (const [, url] of builtHeaderCss.matchAll(/url\('([^'?]+)[^']*'\)/g)) {
    if (!url.startsWith('/') || !existsSync(join(landing, url))) throw new Error(`dist/landing/assets/site-header.css loads ${url}, which was not built`);
  }
  const builtPages = [
    ...ARCHITECTURE_PAGES.flatMap(({ path }) => [path, `en/${path}`]),
    ...sources.decisions.map((decision) => `architecture/decisions/${decision.id}/index.html`),
  ];
  for (const page of builtPages) {
    if (!existsSync(join(landing, page))) throw new Error(`dist/landing/${page} was not built`);
    const html = await readFile(join(landing, page), 'utf8');
    // SVG path data (the footer's GitHub mark) reads like an address, so it is left out.
    const ipv4 = html.replace(/\sd="[^"]*"/g, '').match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/);
    if (ipv4) throw new Error(`dist/landing/${page} contains an IPv4 address: ${ipv4[0]}`);
    const hostPort = html.match(/\b(?:localhost|[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}):\d{2,5}\b/i);
    if (hostPort) throw new Error(`dist/landing/${page} contains a host:port: ${hostPort[0]}`);
    const empty = html.match(/<([a-z][a-z0-9]*)\b[^>]*\s(?:data-i18n(?:-html)?|data-metric)="([^"]+)"[^>]*><\/\1>/);
    if (empty) throw new Error(`dist/landing/${page} leaves ${empty[2]} empty`);
    for (const match of html.matchAll(/data-i18n(?:-html|-aria)?="([^"]+)"/g)) {
      if (!(match[1] in COPY.en) && !(match[1] in SITE_HEADER_COPY.en) && !(match[1] in SITE_FOOTER_COPY.en)) {
        throw new Error(`dist/landing/${page} uses ${match[1]}, which copy.js, SITE_HEADER_COPY and SITE_FOOTER_COPY lack`);
      }
    }
    for (const match of html.matchAll(/href="\/architecture\/decisions\/(\d{3})\//g)) {
      if (!existsSync(join(landing, 'architecture/decisions', match[1], 'index.html'))) {
        throw new Error(`dist/landing/${page} links ADR-${match[1]}, which has no page`);
      }
    }
  }
  for (const prefix of ['', 'en/']) {
    const filled = {};
    for (const { page, path: sourcePath } of ARCHITECTURE_PAGES) {
      const path = `${prefix}${sourcePath}`;
      const html = await readFile(join(landing, path), 'utf8');
      filled[page] = html;
      if (html.includes('<!--')) throw new Error(`dist/landing/${path} still has an unfilled placeholder`);
    }
    // /agents/ and /agents/inside/ show the snapshot's numbers (every page's empty-element check above
    // covers data-metric), the reverted plans as words when there are none. /agents/ has the house's
    // five rooms, each a still with a film and its first picture in both shapes.
    const reverted = sources.agentLoop.revertedPlans === 0 ? [] : ['reverted'];
    const shown = {
      agents: ['planFixes', 'workFixes', 'pushed', ...reverted, 'looked', 'plans', 'period'],
      inside: ['planReview', 'planCheck', 'codeReview', 'securityReview', 'pushed', ...reverted, 'plans', 'period', 'minutes', 'decisions', 'beforePeriod', 'skillsPeriod', 'cost', 'costChange', 'costPeriod', 'costPlans', 'costMedian'],
    };
    for (const [page, names] of Object.entries(shown)) {
      for (const name of names) if (!filled[page].includes(` data-metric="${name}"`)) throw new Error(`dist/landing/${prefix}'s ${page} page does not show ${name}`);
      if (!reverted.length && !filled[page].includes('data-i18n="roomLiveNoneAfter"')) throw new Error(`dist/landing/${prefix}'s ${page} page does not say that no change was reverted`);
    }
    const rooms = filled.agents.match(/<li class="room [\s\S]*?<\/li>/g) || [];
    if (rooms.length !== 5) throw new Error(`dist/landing/${prefix}agents/index.html has ${rooms.length} rooms, expected 5`);
    for (const room of rooms) {
      const files = new Set([...room.matchAll(ASSET_REFERENCE)].map(([, path]) => path.replace(/.*-(?=(wide|tall))/, '')));
      if (files.size !== 6) throw new Error(`a room in dist/landing/${prefix}agents/index.html names ${[...files].join(', ')}, expected a still, a film and a first picture in both shapes`);
    }
    // /architecture/: the four answers, the pictures of each in both shapes (a film is optional, the
    // picture it falls back to is not), the room at rest and the house with a name on every part.
    const mainPage = filled.architecture;
    const tries = [...mainPage.matchAll(/<li data-try="(\w+)">/g)].map((match) => match[1]);
    const told = new Set(Object.values(resilienceAnswers).filter(Boolean));
    for (const answer of told) if (!tries.includes(answer)) throw new Error(`a resilience layer is told by the answer ${answer}, which dist/landing/${prefix}architecture/index.html lacks`);
    const serverFiles = new Set([...mainPage.matchAll(ASSET_REFERENCE)].map(([, file]) => file).filter((file) => file.startsWith('/architecture/server/')).map((file) => file.slice('/architecture/server/'.length)));
    for (const name of [...tries, 'rest', 'house']) {
      for (const shape of ['wide', 'tall']) {
        if (!serverFiles.has(`${name}-${shape}.webp`)) throw new Error(`dist/landing/${prefix}architecture/index.html does not name /architecture/server/${name}-${shape}.webp`);
      }
    }
    for (const file of serverFiles) {
      const other = file.replace(/-(wide|tall)/, (match, shape) => `-${shape === 'wide' ? 'tall' : 'wide'}`);
      if (!serverFiles.has(other)) throw new Error(`dist/landing/${prefix}architecture/index.html names ${file} but not ${other}`);
      const theme = file.replace(/-(light|dark)/, (match, name) => `-${name === 'light' ? 'dark' : 'light'}`);
      if (!serverFiles.has(theme)) throw new Error(`dist/landing/${prefix}architecture/index.html names ${file} but not ${theme}`);
    }
    for (const file of await readdir(join(landing, 'architecture', 'server'))) {
      if (!serverFiles.has(file)) throw new Error(`dist/landing/architecture/server/${file} is on no page`);
    }
    // /architecture/services/: the model's programs, each with a picture, its words and two links, the
    // button to our setup, and no picture or logo that the page does not show.
    const servicesPage = `dist/landing/${prefix}architecture/services/index.html`;
    const cards = [...filled.services.matchAll(/<li class="program" id="(\w+)">([\s\S]*?)<\/li>/g)];
    if (cards.map(([, id]) => id).join() !== allPrograms.map(({ id }) => id).join()) throw new Error(`${servicesPage} has the programs ${cards.map(([, id]) => id).join()}, not the architecture model's`);
    for (const [, id, program] of cards) {
      const links = (program.match(/<p class="program__links">.*<\/p>/)?.[0].match(/<a href="https:/g) ?? []).length;
      const words = ['What', 'Why', 'Other1', 'Mind'].every((text) => new RegExp(`data-i18n(?:-html)?="${id}${text}">[^<]*\\S|data-i18n-html="${id}${text}"><`).test(program));
      if (!program.includes(`"/architecture/services/${id}.webp?`) || links !== 2 || !words) throw new Error(`${servicesPage} shows ${id} without its picture, its words or its two links`);
    }
    for (const [, id] of filled.services.matchAll(/<a href="#(\w+)">/g)) if (!cards.some((program) => program[1] === id)) throw new Error(`${servicesPage} has a name on the shelf for ${id}, which it does not show`);
    if (!/<a class="services__github" href="https:\/\/github\.com\/khelias\/khe-homelab">/.test(filled.services)) throw new Error(`${servicesPage} has no button to our setup on GitHub`);
    for (const file of await readdir(join(landing, 'architecture', 'services'), { recursive: true })) {
      if (/\.\w+$/.test(file) && file !== 'index.html' && !filled.services.includes(`"/architecture/services/${file.replaceAll(sep, '/')}?`)) throw new Error(`dist/landing/architecture/services/${file} is not on its page`);
    }
    // /architecture/decisions/ asks every decision in force once: the five largest under
    // id="key-decisions", each with its two stages, the rest under id="decisions".
    const [, five = '', rest = ''] = filled.decisions.match(/id="key-decisions"([\s\S]*)id="decisions"([\s\S]*)/) ?? [];
    const asked = (html) => [...html.matchAll(/<a href="\/architecture\/decisions\/(\d{3})\/[^>]*>\s*<span class="choice__q">/g)].map((match) => match[1]);
    const inForce = sources.decisions.filter((decision) => decision.inForce).map((decision) => decision.id);
    if (asked(five).join() !== keyDecisions.map(({ id }) => id).join()) throw new Error(`dist/landing/${prefix}architecture/decisions/index.html opens with ${asked(five).join()}, not with the five key decisions`);
    if ([...asked(five), ...asked(rest)].sort().join() !== inForce.sort().join()) throw new Error(`dist/landing/${prefix}architecture/decisions/index.html does not ask every decision in force once`);
    const stages = [...five.matchAll(ASSET_REFERENCE)].map(([, file]) => file.slice('/architecture/decisions/pairs/'.length)).sort();
    const pictures = (await readdir(join(landing, 'architecture', 'decisions', 'pairs'))).sort();
    const wanted = keyDecisions.flatMap(({ pair }) => [`${pair}-a.webp`, `${pair}-b.webp`]).sort();
    if (stages.join() !== wanted.join() || pictures.join() !== wanted.join()) throw new Error(`the key decisions want the stages ${wanted.join(', ')}; dist/landing/${prefix}architecture/decisions/index.html names ${stages.join(', ')}, and pairs/ holds ${pictures.join(', ')}`);
  }
  for (const { id, inForce } of sources.decisions) {
    const html = await readFile(join(landing, 'architecture/decisions', id, 'index.html'), 'utf8');
    if (/<h1><span class="choice__q">/.test(html) !== inForce) throw new Error(`dist/landing/architecture/decisions/${id}/index.html ${inForce ? 'does not open with its question' : 'has a question, but the decision is not in force'}`);
  }
  const sitemap = await readFile(join(landing, 'sitemap.xml'), 'utf8');
  await checkLanguagePages(landing, sitemap, sources);

  if (!sitemap.includes('<loc>https://khe.ee/ha/</loc>')) throw new Error('sitemap.xml does not list /ha/');
  // /ha/: the page's title over a window on the demo, which khe-home-assistant publishes at /ha/demo/ itself.
  const framePage = await readFile(join(landing, 'ha', 'index.html'), 'utf8');
  for (const marker of ['<iframe class="ha-frame__window" data-ha-demo', '/assets/site.css']) {
    if (!framePage.includes(marker)) throw new Error(`dist/landing/ha/index.html is missing ${marker}`);
  }
  // The pages that translate in place name their own address and picture.
  for (const [folder, picture] of [['ha', 'house'], ['2026', '2026']]) {
    const html = await readFile(join(landing, folder, 'index.html'), 'utf8');
    for (const tag of [`<link rel="canonical" href="${SITE}/${folder}/">`, `<meta property="og:url" content="${SITE}/${folder}/">`, `<meta property="og:image" content="${SITE}/share/${picture}.jpg">`]) {
      if (!html.includes(tag)) throw new Error(`dist/landing/${folder}/index.html is missing ${tag}`);
    }
  }
  if (existsSync(join(landing, 'ha', 'demo'))) throw new Error('dist/landing/ha/demo was built; khe-home-assistant publishes it');
  // khe-stories, khe-study, khe-ai-adventure and khe-retk link these from their own pages.
  for (const name of ['adventure', 'agents', 'house', 'server', 'stories', 'study', 'trips', 'workshop', '2026']) {
    if (!existsSync(join(landing, 'share', `${name}.jpg`))) throw new Error(`dist/landing/share/${name}.jpg was not built`);
  }
  // The share images go out as PNGs; the drawings they are rendered from stay in src/.
  for (const [site, names] of [['landing', ['og-image.png', 'og-image-et.png']], ['games', ['og-image.png']]]) {
    const siteDist = join(root, 'dist', site);
    for (const name of names) if (!existsSync(join(siteDist, name))) throw new Error(`dist/${site}/${name} was not built`);
    const drawing = (await readdir(siteDist)).find((name) => /^og-image.*\.svg$/.test(name));
    if (drawing) throw new Error(`dist/${site}/${drawing} was built; only the share image's PNG is served`);
  }
  if ((framePage.match(/<iframe\b/g) || []).length !== 1 || !framePage.includes('frame.src = `demo/?')) throw new Error('dist/landing/ha/index.html does not have one window on demo/');
  if (framePage.includes('name="robots"')) throw new Error('dist/landing/ha/index.html is noindex; /ha/ is the page the sitemap lists');

  // khe-workshop publishes /workshop/ itself (estate ADR-056).
  if (existsSync(join(landing, 'workshop'))) throw new Error('dist/landing/workshop was built; khe-workshop publishes it');
  // robots.txt names the sitemaps of khe-workshop and khe-stories (estate ADR-056, ADR-031).
  const robots = await readFile(join(landing, 'robots.txt'), 'utf8');
  for (const app of ['workshop', 'stories']) {
    if (!robots.includes(`Sitemap: ${SITE}/${app}/sitemap.xml`)) throw new Error(`robots.txt does not name the ${app} sitemap`);
  }

  // Every built page carries the filled site header, and every asset it links
  // carries the hash of the built file. Every page but /ha/ has the theme toggle, the
  // pre-paint theme script in <head> before the first stylesheet, and the footer; /ha/, dark
  // until the house view has a light theme, has none of them. A page committed to one theme on
  // its <html data-theme> (estate ADR-035 point 2) has the footer but neither toggle nor script.
  // /2026/ is a story told full screen: the header without the rooms menu, since the story ends in
  // the rooms, no footer and no analytics.
  for (const site of ['landing', 'games']) {
    const siteDist = join(root, 'dist', site);
    const versions = new Map();
    for (const file of await listBuiltPages(siteDist)) {
      const page = file.slice(siteDist.length + 1).replaceAll(sep, '/');
      const html = await readFile(file, 'utf8');
      const privateRepo = sources.repos.find((repo) => repo.visibility === 'private' && new RegExp(`href="${repo.url}["/#]`).test(html));
      if (privateRepo) throw new Error(`dist/${site}/${page} links the private repo ${privateRepo.name}`);
      const headers = (html.match(/<header class="site-header[ "]/g) || []).length;
      if (headers !== 1) throw new Error(`dist/${site}/${page} has ${headers} site headers, expected 1`);
      if (!html.includes('data-lang-option="et"') || !html.includes('data-lang-option="en"')) {
        throw new Error(`dist/${site}/${page} has no ET/EN language switcher`);
      }
      for (const marker of ['site-header', 'site-theme', 'site-view', 'site-footer', 'khe:']) {
        if (html.includes(`<!-- ${marker}`)) throw new Error(`dist/${site}/${page} has an unfilled ${marker} marker`);
      }
      const house = site === 'landing' && page === 'ha/index.html';
      const story = site === 'landing' && page === '2026/index.html';
      const theme = htmlAttribute(html, 'data-theme');
      const toggles = (html.match(/<button class="site-header__theme"/g) || []).length;
      const footers = (html.match(/<footer class="site-footer"/g) || []).length;
      const head = html.slice(0, html.indexOf('</head>'));
      const initAt = head.indexOf(`<script>${themeInitScript(THEME_STORAGE_KEY)}</script>`);
      const firstStylesheet = head.search(/<link rel="stylesheet"/);
      if (html.includes('/assets/analytics-consent.js') === story) throw new Error(`dist/${site}/${page} ${story ? 'loads' : 'lacks'} the analytics consent`);
      const front = site === 'landing' && LOCALES.some((locale) => page === pageFile(LANGUAGE_PAGES[0], locale));
      const expectedFooters = house || story ? 0 : 1;
      if (footers !== expectedFooters) throw new Error(`dist/${site}/${page} has ${footers} site footers, expected ${expectedFooters}`);
      parseInlineScripts(html);
      if (theme) {
        if (toggles || html.includes(THEME_STORAGE_KEY)) throw new Error(`dist/${site}/${page} is committed to one theme but has the theme toggle or the theme script`);
      } else {
        if (toggles !== 1) throw new Error(`dist/${site}/${page} has ${toggles} theme toggles, expected 1`);
        if (initAt < 0 || firstStylesheet < 0 || initAt > firstStylesheet) throw new Error(`dist/${site}/${page} lacks the theme script in <head> before the first stylesheet`);
        for (const [scheme, paper] of Object.entries(papers)) {
          if (!head.includes(`<meta name="theme-color" content="${paper}" media="(prefers-color-scheme: ${scheme})">`)) {
            throw new Error(`dist/${site}/${page}: the ${scheme} theme-color is not the ${scheme} paper token ${paper}`);
          }
        }
      }
      const room = htmlAttribute(html, 'data-room');
      if (!ROOM_IDS.includes(room)) throw new Error(`dist/${site}/${page} has no data-room on <html> from ${ROOM_IDS.join(', ')}`);
      // The rooms menu (estate ADR-035 point 6): every page but the khe.ee landing and /2026/, with its own room current;
      // the pages under /agents/ keep the home accent (its data-room).
      const roomButtons = [...html.matchAll(/<button class="site-header__rooms"[^>]*\sdata-khe-room="([^"]*)"/g)].map((match) => match[1]);
      const expectedButtons = front || story ? []
        : [/^(?:en\/)?agents\//.test(page) ? 'agents' : room];
      if (JSON.stringify(roomButtons) !== JSON.stringify(expectedButtons)) {
        throw new Error(`dist/${site}/${page} has rooms buttons for ${JSON.stringify(roomButtons)}, expected ${JSON.stringify(expectedButtons)}`);
      }
      // No page here is a product page (estate ADR-035 point 11) since the stories moved to khe-stories
      // (estate ADR-031), so none has the view script or the footer's KHE.ee link.
      if (head.includes('khe-view:') || (html.match(/class="site-footer__home"/g) || []).length) {
        throw new Error(`dist/${site}/${page} has the product view script or the footer KHE.ee link`);
      }
      const demoNotes = (html.match(/<span class="site-header__demo-note"/g) || []).length;
      const expectedDemoNotes = house ? 1 : 0;
      if (demoNotes !== expectedDemoNotes) throw new Error(`dist/${site}/${page} has ${demoNotes} demo notes, expected ${expectedDemoNotes}`);
      // The demo's one link to the real site (khe-ui ADR-006).
      const demoLinks = [...html.matchAll(/<a class="site-header__demo-link" href="([^"]*)"/g)].map((match) => match[1]);
      const expectedDemoLinks = expectedDemoNotes ? ['https://home.khe.ee/'] : [];
      if (JSON.stringify(demoLinks) !== JSON.stringify(expectedDemoLinks)) {
        throw new Error(`dist/${site}/${page} has demo links ${JSON.stringify(demoLinks)}, expected ${JSON.stringify(expectedDemoLinks)}`);
      }
      // The page's own code (estate ADR-035 point 6): the header's two links and, but for the house, the footer's.
      const repo = codeRepo(site, page);
      const codeLinks = [...html.matchAll(/<a class="site-(?:header__(?:menu-)?|footer__)code" href="([^"]*)"/g)].map((match) => match[1]);
      const expectedCodeLinks = repo ? Array(house ? 2 : 3).fill(`https://github.com/khelias/${repo}`) : [];
      if (JSON.stringify(codeLinks) !== JSON.stringify(expectedCodeLinks)) {
        throw new Error(`dist/${site}/${page} has code links ${JSON.stringify(codeLinks)}, expected ${JSON.stringify(expectedCodeLinks)}`);
      }
      // The profile stands in the footer of a page without a code link, and beside the name on the landing, each with
      // GitHub's mark; an ADR's own text may link it too.
      const profileLinks = (html.match(/<a (?:class="hero-github" )?href="https:\/\/github\.com\/khelias"[^>]*><svg/g) || []).length;
      const expectedProfileLinks = repo ? 0 : expectedFooters + (front ? 1 : 0);
      if (profileLinks !== expectedProfileLinks) throw new Error(`dist/${site}/${page} has ${profileLinks} links to the GitHub profile, expected ${expectedProfileLinks}`);
      if (repo && !sources.repos.some(({ name, visibility }) => name === repo && visibility === 'public')) {
        throw new Error(`dist/${site}/${page} links ${repo}, which ESTATE.md does not name as public`);
      }
      if (house && theme !== 'dark') {
        throw new Error(`dist/landing/${page} is not data-theme="dark"; the house view has no light theme`);
      }
      // The stamper sees only a URL written whole, so a film's name put together in script would be cached unstamped.
      if (/\/(?:opening|rooms|architecture\/server)\/(?![\w-]+\.\w+\?v=\w+["'])/.test(html)) throw new Error(`dist/${site}/${page} names a film or its picture without ?v=; write its whole URL`);
      for (const [reference, path, version] of html.matchAll(ASSET_REFERENCE)) {
        if (!versions.has(path)) {
          const asset = join(siteDist, path);
          versions.set(path, existsSync(asset) ? assetVersion(await readFile(asset)) : 'missing');
        }
        if (version !== versions.get(path)) {
          throw new Error(`dist/${site}/${page} links ${reference}, but the built file's hash is ${versions.get(path)}`);
        }
      }
    }
  }

  // Each site's security.txt is there, names its own address and has not run out.
  for (const [site, address] of Object.entries(ADDRESSES)) {
    const txt = await readFile(join(root, 'dist', site, '.well-known', 'security.txt'), 'utf8');
    if (!txt.includes(`Canonical: ${address}/.well-known/security.txt\n`)) throw new Error(`dist/${site}'s security.txt does not name ${address}`);
    const left = new Date(txt.match(/^Expires: (.+)$/m)?.[1]) - Date.now();
    if (!(left > 0 && left < 365 * 86400e3)) throw new Error(`dist/${site}'s security.txt expires at a date that is not within a year`);
  }

  // Each link on the landing's stage lies where the film's render put its box.
  const landingPage = await readFile(join(root, 'src', 'landing', 'index.html'), 'utf8');
  for (const shape of ['wide', 'tall']) {
    const spots = JSON.parse(await readFile(join(root, 'film', `spots-${shape}.json`), 'utf8'));
    const sides = ['left', 'top', 'width'].map((side) => [...landingPage.matchAll(new RegExp(`--${shape}-${side}: ([\\d.]+)`, 'g'))].map((match) => Number(match[1])));
    const placed = sides[0].map((_, box) => sides.map((side) => side[box]));
    if (JSON.stringify(placed) !== JSON.stringify(spots.map((spot) => spot.slice(0, 3)))) {
      throw new Error(`src/landing/index.html places its boxes differently from film/spots-${shape}.json`);
    }
  }

  console.log(`Static site checks passed (${sources.decisions.length} decisions, ${sources.repos.length} repos)`);
});
