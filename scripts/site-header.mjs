import { renderSiteHeader } from '@khelias/ui/site-header';
import { renderSiteFooter } from '@khelias/ui/site-footer';
import { themeInitScript } from '@khelias/ui/theme';
import { pageHref, SITE_FOOTER_COPY, SITE_HEADER_COPY, THEME_STORAGE_KEY } from '../src/shared/site-locale.js';

// Where the brand mark leads: the khe.ee front page in the page's language (khe-sites ADR-001), from
// games.khe.ee by its full address.
const HOMES = {
  landing: { href: (locale) => pageHref('home', locale), label: 'headerHomeLanding' },
  'khe.ee': { href: (locale) => `https://khe.ee${pageHref('home', locale)}`, label: 'headerHomeKheEe' },
};

// The footer's privacy notice: khe.ee's page per language, games.khe.ee's own one page.
const PRIVACY_HREFS = {
  landing: (locale) => pageHref('privacy', locale),
  games: (locale) => `/privacy?lang=${locale}`,
};

// Where a demo's family link leads, by room (khe-ui ADR-006): the real site's root, without
// ?lang since Home Assistant has its own language.
const DEMO_LINKS = {
  house: 'https://home.khe.ee/',
};

// <!-- site-header home=<HOMES key> [rooms[=<room>]] [theme] [demo] [code=<repo>] -->
// on a line of its own; the header keeps the marker's indent and renders in the page's
// <html lang>. rooms shows the rooms menu, the page's name and its logo (estate ADR-035
// point 6), from <html data-room> or from its own value on a page whose accent is another
// room's; every page but the landing and /2026/ has it. demo adds the note under the name and the menu's family link.
// code names the page's own repo, which the header and the page's footer link.
const MARKER = /^([ \t]*)<!-- site-header ([^>]*?) -->$/gm;
const OPTIONS = ['home', 'rooms', 'theme', 'demo', 'code'];
const PROFILE = 'https://github.com/khelias';
// <!-- site-theme --> in <head>, before the first stylesheet: the stored theme before first paint.
const THEME_MARKER = /^([ \t]*)<!-- site-theme -->$/gm;
// <!-- site-footer --> where the page's footer goes.
const FOOTER_MARKER = /^([ \t]*)<!-- site-footer -->$/gm;

function parseOptions(text, file) {
  const options = {};
  for (const token of text.trim().split(/\s+/)) {
    const [name, value = true] = token.split('=');
    if (!OPTIONS.includes(name)) throw new Error(`${file}: site-header has an unknown option ${name}`);
    options[name] = value;
  }
  return options;
}

function copyFor(source, name, locale, file) {
  const copy = source[locale];
  if (!copy) throw new Error(`${file}: ${name} has no copy for <html lang="${locale}">`);
  return (key) => {
    if (typeof copy[key] !== 'string') throw new Error(`${file}: ${name} uses ${key}, which its copy for ${locale} lacks`);
    return copy[key];
  };
}

// A page's inline `const COPY = {…};`, the shape check also reads, or null on a page without one.
export function readPageCopy(html, file) {
  const literal = html.match(/const COPY = (\{[\s\S]*?\n\s*\});/)?.[1];
  if (!literal) {
    if (html.includes('const COPY')) throw new Error(`${file}: its inline COPY is not in the shape check reads`);
    return null;
  }
  return new Function(`return ${literal}`)();
}

function renderHeader({ home, rooms, theme, demo, code }, locale, room, indent, file) {
  const copyText = copyFor(SITE_HEADER_COPY, 'site-header', locale, file);
  const target = HOMES[home];
  if (!target) throw new Error(`${file}: site-header home=${home} is not one of ${Object.keys(HOMES).join(', ')}`);
  if ((rooms || demo) && !room) throw new Error(`${file}: site-header rooms and demo need <html data-room="…">`);
  const noteKey = demo && `headerDemoNote${room[0].toUpperCase()}${room.slice(1)}`;
  const demoLink = demo && DEMO_LINKS[room];
  if (demo && !demoLink) throw new Error(`${file}: site-header demo for room ${room} has no DEMO_LINKS entry`);

  return renderSiteHeader({
    brand: { href: target.href(locale), label: copyText(target.label) },
    rooms: rooms ? { current: rooms === true ? room : rooms, locale } : undefined,
    demo: demo ? { note: copyText(noteKey), href: demoLink } : undefined,
    code: code ? { href: `${PROFILE}/${code}` } : undefined,
    themeToggle: theme ? { label: copyText('headerTheme') } : undefined,
    locales: [{ code: 'et', label: 'ET' }, { code: 'en', label: 'EN' }],
    activeLocale: locale,
    languageLabel: copyText('headerLanguage'),
    indent,
    attrs: {
      brand: { 'data-link': 'home', 'data-i18n-aria': target.label },
      ...(theme && { theme: { 'data-i18n-aria': 'headerTheme' } }),
      ...(demo && { demoNote: { 'data-i18n': noteKey } }),
      switcher: { 'data-i18n-aria': 'headerLanguage' },
    },
  });
}

function renderFooter(locale, site, code, indent, file) {
  const copyText = copyFor(SITE_FOOTER_COPY, 'site-footer', locale, file);
  return renderSiteFooter({
    label: copyText('footerLinksLabel'),
    // One GitHub link a page: its own code, or the profile where it has none.
    code: code ? { label: copyText('codeLink'), href: `${PROFILE}/${code}`, attrs: { 'data-i18n': 'codeLink' } } : undefined,
    links: [
      ...(code ? [] : [{ label: 'GitHub', href: PROFILE, icon: 'github' }]),
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaido-henrik-elias/', icon: 'linkedin' },
      {
        label: copyText('privacyLink'),
        href: PRIVACY_HREFS[site](locale),
        attrs: { 'data-link': 'privacy', 'data-i18n': 'privacyLink' },
      },
    ],
    lines: [{ text: copyText('footer'), attrs: { 'data-i18n': 'footer' } }],
    attrs: { nav: { 'data-i18n-aria': 'footerLinksLabel' } },
    indent,
  });
}

// Fills the site-header, site-theme and site-footer markers of a built page of a site
// (`landing` or `games`).
export function fillSiteChrome(html, file, site) {
  if (!PRIVACY_HREFS[site]) throw new Error(`${file}: fillSiteChrome needs the site, one of ${Object.keys(PRIVACY_HREFS).join(', ')}`);
  const htmlTag = html.match(/<html\b[^>]*>/)?.[0] ?? '';
  const locale = htmlTag.match(/\slang="([^"]+)"/)?.[1];
  const room = htmlTag.match(/\sdata-room="([^"]+)"/)?.[1];
  const needLocale = (marker) => {
    if (!locale) throw new Error(`${file}: a page with a ${marker} marker needs <html lang="…">`);
    return locale;
  };
  const headers = [...html.matchAll(MARKER)].map(([, , options]) => parseOptions(options, file));
  let header = 0;
  return html
    .replace(MARKER, (match, indent) => renderHeader(headers[header++], needLocale('site-header'), room, indent, file))
    .replace(THEME_MARKER, (match, indent) => `${indent}<script>${themeInitScript(THEME_STORAGE_KEY)}</script>`)
    .replace(FOOTER_MARKER, (match, indent) => renderFooter(needLocale('site-footer'), site, headers[0]?.code, indent, file));
}
