import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { decisionClusters, houseParts, keyDecisions, repoDecisionDirs, resilienceAnswers, serviceGroupParts } from './architecture-model.mjs';
import { replaceMarker, SITE, SourceError } from './architecture-sources.mjs';
import { adrLinkRewriter, escapeHtml, renderInlineMarkdown, renderMarkdown } from './markdown.mjs';
import { COPY } from '../src/landing/architecture/copy.js';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const SOURCE_BASE = 'https://github.com/khelias/khe-architecture/blob/main/';

// An element that names a copy key; fillCopy gives it the text in the page's language.
function i18n(key, tag = 'span', attributes = '') {
  return `<${tag}${attributes} data-i18n="${key}"></${tag}>`;
}

// Fills every empty element whose attribute matches `attributes`, a regex
// alternation, with fill(attribute, name), which returns HTML.
function fillEmpty(html, attributes, fill) {
  return html.replace(
    new RegExp(`<([a-z][a-z0-9]*)\\b([^>]*?)\\s(${attributes})="([^"]+)"([^>]*)><\\/\\1>`, 'g'),
    (match, tag, before, attribute, name, after) => `<${tag}${before} ${attribute}="${name}"${after}>${fill(attribute, name)}</${tag}>`,
  );
}

// Fills every empty element that names a key of `values`, one language's copy,
// so the page reads without JS and the strings live only in their copy.
export function fillCopy(html, values, where) {
  return fillEmpty(html, 'data-i18n(?:-html)?', (attribute, key) => {
    const text = values[key];
    if (typeof text !== 'string') throw new SourceError(`${where} has no copy for ${key}`);
    return attribute === 'data-i18n-html' ? text : escapeHtml(text);
  });
}

export function modelMismatches(sources) {
  const problems = [];
  const compare = (known, source, thing) => {
    for (const name of source) if (!known.includes(name)) problems.push(`khe-homelab has the ${thing} "${name}", which the architecture model lacks`);
    for (const name of known) if (!source.includes(name)) problems.push(`The architecture model names the ${thing} "${name}", which khe-homelab lacks`);
  };
  compare(Object.keys(serviceGroupParts), sources.homelab.groups, 'service group');
  compare(Object.keys(resilienceAnswers), sources.homelab.resilienceLayers, 'resilience layer');
  for (const [group, parts] of Object.entries(serviceGroupParts)) {
    if (!parts.length || parts.some((part) => !houseParts[part])) problems.push(`The service group ${group} has no part in the house on /architecture/`);
  }
  const clustered = decisionClusters.flatMap((cluster) => cluster.ids);
  const inForce = new Set(sources.decisions.filter((decision) => decision.inForce).map((decision) => decision.id));
  for (const id of inForce) {
    const count = clustered.filter((value) => value === id).length;
    if (count !== 1) problems.push(`ADR-${id} is in force and in ${count} decision clusters in the architecture model, expected 1`);
  }
  for (const id of clustered) if (!inForce.has(id)) problems.push(`The decision clusters name ADR-${id}, which is not a decision in force`);
  return problems;
}

const statusKey = (status) => `status${status}`;
const decisionUrl = (id) => `/architecture/decisions/${id}/`;
// ?lang=en is a seed: the build and the page swap it to the reader's language (withLang).
const decisionLink = (id) => `href="${decisionUrl(id)}?lang=en" data-link="decision"`;
// The same for an ADR link the Markdown renderer wrote.
const seedDecisionLinks = (html) => html && html.replace(/href="\/architecture\/decisions\/(\d{3})\/(#[^"]*)?"/g, (match, id, hash = '') => `${decisionLink(id).replace('" data-link', `${hash}" data-link`)}`);

function renderKeyDecisions(decisions) {
  const byId = new Map(decisions.map((decision) => [decision.id, decision]));
  const cards = keyDecisions.map(({ ids, key }) => {
    for (const id of ids) {
      const decision = byId.get(id);
      if (!decision) throw new SourceError(`The key decisions name ADR-${id}, which khe-architecture lacks`);
      if (!decision.inForce) throw new SourceError(`The key decisions name ADR-${id}, which is ${decision.status}`);
    }
    const tag = ids.map((id) => `<a ${decisionLink(id)}>ADR-${id}</a>`).join(' · ');
    return `<article class="arch-pick"><div class="arch-pick__head"><p class="arch-pick__ids">${tag}</p>${i18n(`${key}Title`, 'h3')}</div><dl class="arch-pick__pair"><div class="arch-pick__plus">${i18n('buysLabel', 'dt')}<dd>${i18n(`${key}Buys`)}</dd></div><div class="arch-pick__minus">${i18n('costsLabel', 'dt')}<dd>${i18n(`${key}Costs`)}</dd></div></dl></article>`;
  });
  return `<div class="arch-picks">${cards.join('')}</div>`;
}

function registerRow(decision) {
  return `<tr><td><a ${decisionLink(decision.id)}>ADR-${decision.id}</a></td><td lang="en"><a ${decisionLink(decision.id)}>${escapeHtml(decision.title)}</a></td><td>${i18n(statusKey(decision.status), 'span', ` class="arch-status arch-status--${decision.status.toLowerCase()}"`)}</td><td><time datetime="${decision.date}">${decision.date}</time></td></tr>`;
}

// The decisions in force by topic, each topic a table, behind a search and topic filters that
// architecture.js shows; without JavaScript every decision is listed. Then the decisions that
// left the register, folded: each keeps its page, which points onward.
function renderRegister(decisions) {
  const byId = new Map(decisions.map((decision) => [decision.id, decision]));
  const head = `<thead><tr><th scope="col">ADR</th>${i18n('regTitle', 'th', ' scope="col"')}${i18n('regStatus', 'th', ' scope="col"')}${i18n('regDate', 'th', ' scope="col"')}</tr></thead>`;
  const filters = [
    `<button type="button" class="arch-filter__topic" data-cluster="all" aria-pressed="true">${i18n('filterAll')}</button>`,
    ...decisionClusters.map(({ key, label }) => `<button type="button" class="arch-filter__topic" data-cluster="${key}" aria-pressed="false">${i18n(label)}</button>`),
  ];
  const filterBar = `<div class="arch-filter" data-register-filter hidden><input type="search" class="arch-filter__search" aria-label="Search decisions" data-i18n-aria="searchLabel" placeholder="" data-i18n-placeholder="searchPlaceholder" autocomplete="off"><div class="arch-filter__topics" role="group" aria-label="Topics" data-i18n-aria="topicsLabel">${filters.join('')}</div></div>`;
  const groups = decisionClusters.map(({ key, label, ids }) => {
    const rows = ids.map((id) => byId.get(id)).sort((a, b) => a.id.localeCompare(b.id)).map(registerRow);
    return `<section class="arch-cluster" data-cluster="${key}" aria-labelledby="cluster-${key}"><h3 id="cluster-${key}" class="arch-cluster__title">${i18n(label)} <span class="arch-cluster__count">${ids.length}</span></h3><div class="arch-table-wrap"><table class="arch-table arch-register">${head}<tbody>${rows.join('')}</tbody></table></div></section>`;
  });
  const empty = i18n('searchEmpty', 'p', ' class="arch-filter__empty" data-register-empty hidden');
  const stubs = decisions.filter((decision) => !decision.inForce);
  const history = stubs.length ? `<details class="arch-history"><summary>${i18n('regHistory')} <span class="arch-cluster__count">${stubs.length}</span></summary><ul class="arch-history__list">${stubs.map((decision) => `<li><a ${decisionLink(decision.id)}><span class="arch-history__id">ADR-${decision.id}</span> <span lang="en">${escapeHtml(decision.title)}</span></a> ${i18n(statusKey(decision.status), 'span', ' class="arch-history__status"')}</li>`).join('')}</ul></details>` : '';
  return `${filterBar}${groups.join('')}${empty}${history}`;
}

function renderProductDecisions() {
  const links = repoDecisionDirs.map((dir) => `<li><a href="${dir.url}">${escapeHtml(dir.repo)}</a></li>`).join('');
  return `${i18n('productDecisions', 'p', ' class="arch-prose"')}<ul class="arch-inline-list">${links}</ul>`;
}

function fillTemplate(template, values, file) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, name) => {
    if (!(name in values)) throw new SourceError(`${file} uses {{${name}}}, which the build does not fill`);
    return values[name];
  });
}

function decisionLinks(ids, byId) {
  return ids.map((id) => `<a ${decisionLink(id)} lang="en">ADR-${id}: ${escapeHtml(byId.get(id).title)}</a>`).join(', ');
}

// Where a decision no longer in force went: its successor's page, or its new home as the
// Moved to bullet writes it (a public repo linked, a private one named).
function onward(decision, byId, rewriteLink) {
  if (decision.supersededBy.length > 0) return `${i18n('supersededNotice')} ${decisionLinks(decision.supersededBy, byId)}.`;
  if (decision.movedTo) {
    const home = renderInlineMarkdown(decision.movedTo, { file: decision.file, line: decision.movedToLine, rewriteLink });
    return `${i18n('movedNotice')} <span lang="en">${home}</span>.`;
  }
  return null;
}

function railLinks(ids, byId) {
  return `<ul>${ids.map((id) => `<li><a ${decisionLink(id)}><span class="arch-rail__id">ADR-${id}</span> <span lang="en">${escapeHtml(byId.get(id).title)}</span></a></li>`).join('')}</ul>`;
}

function railSection(key, body) {
  return `<div class="arch-rail__part">${i18n(key, 'h2', ' class="arch-rail__label"')}${body}</div>`;
}

// The previous and next decision in the same list: in force beside in force, a stub beside stubs.
function neighbours(decision, decisions) {
  const list = decisions.filter((other) => other.inForce === decision.inForce);
  const index = list.findIndex((other) => other.id === decision.id);
  return [list[index - 1], list[index + 1]];
}

function neighbourLink(decision, key, className) {
  if (!decision) return '';
  return `<a class="arch-neighbour ${className}" ${decisionLink(decision.id)}>${i18n(key, 'span', ' class="arch-neighbour__dir"')}<span class="arch-neighbour__id">ADR-${decision.id}</span><span class="arch-neighbour__title" lang="en">${escapeHtml(decision.title)}</span></a>`;
}

// The page reads as one column of prose beside a rail: its sections, the decisions it supersedes
// and relates to, its source and its neighbours. The notice carries the link onward, so the rail
// does not repeat it. A stub has no body, so its page has no article.
function renderDecisionPage(template, decision, decisions, byId, rewriteLink) {
  const url = `${SITE}${decisionUrl(decision.id)}`;
  const cluster = decisionClusters.find(({ ids }) => ids.includes(decision.id));
  const meta = [
    `<div>${i18n('metaStatus', 'dt')}<dd>${i18n(statusKey(decision.status))}</dd></div>`,
    `<div>${i18n('metaDate', 'dt')}<dd><time datetime="${decision.date}">${decision.date}</time></dd></div>`,
  ];
  const notice = seedDecisionLinks(onward(decision, byId, rewriteLink));
  // A rail entry is itself a link, so a link in the heading keeps only its text.
  const sections = [];
  const onHeading = ({ level, id, text }) => {
    if (level === 2) sections.push(`<li><a href="#${id}" lang="en">${renderInlineMarkdown(text, { file: decision.file, rewriteLink: () => null })}</a></li>`);
  };
  const body = decision.stub ? '' : seedDecisionLinks(renderMarkdown(decision.body, { file: decision.file, firstLine: decision.bodyStartLine, rewriteLink, onHeading }));
  const rail = [
    sections.length ? railSection('railOnPage', `<ul>${sections.join('')}</ul>`) : '',
    decision.supersedes.length ? railSection('metaSupersedes', railLinks(decision.supersedes, byId)) : '',
    decision.related.length ? railSection('metaRelated', railLinks(decision.related, byId)) : '',
    railSection('railSource', `<ul><li><a href="${SOURCE_BASE}${decision.file}" data-i18n="sourceOnGithub"></a></li></ul>`),
  ].filter(Boolean);
  const article = decision.stub ? '' : [
    `    ${i18n('decisionsInEnglish', 'p', ' class="arch-lang-note"')}`,
    '    <article class="arch-adr" lang="en">',
    body,
    '    </article>',
  ].join('\n');
  const [previous, next] = neighbours(decision, decisions);
  const pager = previous || next ? `    <nav class="arch-neighbours" aria-label="Neighbouring decisions" data-i18n-aria="railNeighbours">${neighbourLink(previous, 'railPrevious', 'arch-neighbour--previous')}${neighbourLink(next, 'railNext', 'arch-neighbour--next')}</nav>` : '';
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    url,
    headline: `ADR-${decision.id}: ${decision.title}`,
    datePublished: decision.date,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE}/#website` },
  }).replace(/</g, '\\u003c');
  return fillCopy(fillTemplate(template, {
    pageTitle: escapeHtml(`ADR-${decision.id}: ${decision.title} | KHE`),
    description: escapeHtml(decision.title),
    url,
    jsonLd,
    id: decision.id,
    cluster: cluster ? ` <span class="arch-decision__cluster">· ${i18n(cluster.label)}</span>` : '',
    title: escapeHtml(decision.title),
    meta: meta.map((line) => `    ${line}`).join('\n'),
    notice: notice ? `    <p class="arch-notice">${notice}</p>` : '',
    rail: rail.map((part) => `    ${part}`).join('\n'),
    article,
    pager,
  }, 'decision.html'), COPY.en, 'copy.js COPY.en');
}

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// The snapshot's period in each language, shown by html[lang]:
// 22.10.–19.11.2026 and 22 Oct – 19 Nov 2026.
function period(since, until) {
  const [sy, sm, sd] = since.split('-');
  const [uy, um, ud] = until.split('-');
  const sameYear = sy === uy;
  const et = `${sd}.${sm}.${sameYear ? '' : sy}–${ud}.${um}.${uy}`;
  const en = `${Number(sd)} ${MONTHS_EN[sm - 1]}${sameYear ? '' : ` ${sy}`} – ${Number(ud)} ${MONTHS_EN[um - 1]} ${uy}`;
  return `<span lang="et">${et}</span><span lang="en">${en}</span>`;
}

// The rooms of the house on /agents/, in the order of a change: each one's name in
// src/landing/agents/rooms/ and its sentence, with the snapshot's numbers inside it.
const text = (key) => `<span data-i18n="${key}"></span>`;
const metric = (name) => `<span data-metric="${name}"></span>`;
const rooms = [
  { name: 'direction', title: 'roomDirectionTitle', body: text('roomDirectionBody') },
  { name: 'plan', title: 'roomPlanTitle', body: `${text('roomPlanBody')} ${metric('planFixes')} ${text('roomPlanAfter')}` },
  { name: 'build', title: 'roomBuildTitle', body: text('roomBuildBody') },
  { name: 'check', title: 'roomCheckTitle', body: `${text('roomCheckBody')} ${metric('workFixes')} ${text('roomCheckAfter')}` },
  { name: 'live', title: 'roomLiveTitle', body: `${metric('pushed')} ${text('roomLiveBody')} ${metric('reverted')}${text('roomLiveAfter')}` },
];

function renderRooms() {
  const items = rooms.map(({ name, title, body }, index) => {
    const file = (rest) => `/agents/rooms/${name}-${rest}`;
    return `<li class="room room--${name}">
      <picture>
        <source media="(max-width: 720px)" srcset="${file('tall.webp')}" width="1170" height="1440">
        <img class="room__still" src="${file('wide.webp')}" width="2160" height="924" alt=""${index ? ' loading="lazy"' : ''}>
      </picture>
      <video class="room__film" muted playsinline aria-hidden="true" tabindex="-1" preload="none" data-wide="${file('wide.mp4')}" data-wide-start="${file('wide-start.webp')}" data-tall="${file('tall.mp4')}" data-tall-start="${file('tall-start.webp')}"></video>
      <div class="room__text">
        <h2 data-i18n="${title}"></h2>
        <p>${body}</p>
      </div>
    </li>`;
  });
  return `<ol class="house">${items.join('')}</ol>`;
}

// The names on the house on /architecture/, one list for both shapes: each at the point its render
// wrote, in hundredths of the picture.
async function renderParts() {
  const points = {};
  for (const shape of ['wide', 'tall']) {
    points[shape] = JSON.parse(await readFile(join(root, 'film', `names-${shape}.json`), 'utf8'));
    const [given, named] = [points[shape], houseParts].map((parts) => Object.keys(parts).sort().join(' '));
    if (given !== named) throw new SourceError(`film/names-${shape}.json has the parts ${given}, the architecture model ${named}`);
    for (const [name, [left, top]] of Object.entries(points[shape])) {
      if (Math.min(left, top) < 0 || Math.max(left, top) > 100) throw new SourceError(`film/names-${shape}.json has ${name} outside the picture (${left}%, ${top}%)`);
    }
  }
  const items = Object.entries(houseParts).map(([name, { label, under, ...lift }]) => {
    const style = ['wide', 'tall'].flatMap((shape) => {
      const [left, top] = points[shape][name];
      return [`--${shape}-left: ${left}%`, `--${shape}-top: ${top}%`, `--${shape}-lift: ${lift[shape] ?? 0}px`];
    });
    return `<li class="part part--${name}${under ? ' part--under' : ''}" style="${style.join('; ')}">${i18n(label)}</li>`;
  });
  const floors = ['Cloud', 'Server', 'Disks'].map((floor) => `<p class="floor floor--${floor.toLowerCase()}"><strong data-i18n="floor${floor}"></strong> ${i18n(`floor${floor}Body`)}</p>`);
  return `<ul class="parts__names">${items.join('')}</ul>${floors.join('')}`;
}

// Every value a data-metric element on /agents/ can name, as HTML.
function agentLoopMetrics(loop) {
  return {
    period: period(loop.since, loop.until),
    plans: String(loop.plans),
    looked: String(loop.plans - loop.operator.notRun - loop.operator.pending),
    planFixes: String(loop.planReview.acted),
    workFixes: String(loop.planCheck.acted + loop.codeReview.acted + loop.securityReview.acted),
    pushed: String(loop.pushedPlans),
    reverted: String(loop.revertedPlans),
  };
}

// Fills every empty data-metric element; a name the values lack fails the build.
function fillMetrics(html, values, file) {
  return fillEmpty(html, 'data-metric', (attribute, name) => {
    if (!(name in values)) throw new SourceError(`${file} names the metric ${name}, which the snapshot does not give`);
    return values[name];
  });
}

// The pages the build fills, each with its own markers.
export const ARCHITECTURE_PAGES = [
  { path: 'architecture/index.html', page: 'architecture', markers: async () => ({ parts: await renderParts() }) },
  {
    path: 'architecture/decisions/index.html',
    page: 'decisions',
    markers: (sources) => ({
      'key-decisions': renderKeyDecisions(sources.decisions),
      register: renderRegister(sources.decisions),
      'product-decisions': renderProductDecisions(),
    }),
  },
  {
    path: 'agents/index.html',
    page: 'agents',
    markers: () => ({ rooms: renderRooms() }),
    metrics: (sources) => agentLoopMetrics(sources.agentLoop),
  },
];

export async function renderArchitecture(landingDist, sources) {
  const problems = modelMismatches(sources);
  if (problems.length) throw new SourceError(problems.join('\n'));

  for (const { path, markers, metrics } of ARCHITECTURE_PAGES) {
    const pagePath = join(landingDist, path);
    let html = await readFile(pagePath, 'utf8');
    for (const [marker, content] of Object.entries(await markers(sources))) html = replaceMarker(html, marker, content, pagePath);
    if (metrics) html = fillMetrics(html, metrics(sources), pagePath);
    // renderLanguagePages fills its copy, once per language (khe-sites ADR-001).
    await writeFile(pagePath, html);
  }

  const template = await readFile(join(root, 'scripts', 'templates', 'decision.html'), 'utf8');
  const byId = new Map(sources.decisions.map((decision) => [decision.id, decision]));
  const privateRepoUrls = sources.repos.filter((repo) => repo.visibility === 'private').map((repo) => repo.url);
  const rewriteLink = adrLinkRewriter(new Set(byId.keys()), privateRepoUrls);
  for (const decision of sources.decisions) {
    const directory = join(landingDist, 'architecture', 'decisions', decision.id);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, 'index.html'), renderDecisionPage(template, decision, sources.decisions, byId, rewriteLink));
  }

  const sitemapPath = join(landingDist, 'sitemap.xml');
  const entries = sources.decisions.map((decision) => [
    '  <url>',
    `    <loc>${SITE}${decisionUrl(decision.id)}</loc>`,
    '  </url>',
  ].join('\n'));
  const sitemap = await readFile(sitemapPath, 'utf8');
  await writeFile(sitemapPath, replaceMarker(sitemap, 'decisions', entries.join('\n'), sitemapPath));
}
