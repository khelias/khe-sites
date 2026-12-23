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
  for (const { id } of keyDecisions) if (!inForce.has(id)) problems.push(`The key decisions name ADR-${id}, which is not a decision in force`);
  for (const id of inForce) {
    if (!COPY.en[`q${id}`] || !COPY.en[`a${id}`]) problems.push(`ADR-${id} is in force and has no question and answer: add q${id} and a${id} to copy.js, in both languages`);
  }
  for (const [, id] of Object.keys(COPY.en).map((key) => key.match(/^q(\d{3})$/)).filter(Boolean)) {
    if (!inForce.has(id)) problems.push(`copy.js asks q${id}, but ADR-${id} is not a decision in force`);
  }
  return problems;
}

const statusKey = (status) => `status${status}`;
const decisionUrl = (id) => `/architecture/decisions/${id}/`;
// ?lang=en is a seed: the build and the page swap it to the reader's language (withLang).
const decisionLink = (id) => `href="${decisionUrl(id)}?lang=en" data-link="decision"`;
// The same for an ADR link the Markdown renderer wrote.
const seedDecisionLinks = (html) => html && html.replace(/href="\/architecture\/decisions\/(\d{3})\/(#[^"]*)?"/g, (match, id, hash = '') => `${decisionLink(id).replace('" data-link', `${hash}" data-link`)}`);

const englishTitle = (decision) => `<span lang="en">${escapeHtml(decision.title)}</span>`;

// A decision in force is a question and its answer, wherever it is named.
const choice = (id) => `<span class="choice__q">${i18n(`q${id}`)}</span> <span class="choice__a">${i18n(`a${id}`)}</span>`;

// What was chosen beside the other way, each a small stage with its words under it.
function renderPair({ id, pair }, lazy = false) {
  const stage = (side) => `<img src="/architecture/decisions/pairs/${pair}-${side}.webp" width="1040" height="758" alt=""${lazy ? ' loading="lazy"' : ''}>`;
  const words = (label, key) => `<p>${i18n(label, 'strong')} ${i18n(`${key}${id}`)}</p>`;
  return `<div class="choice__pair"><div>${stage('a')}${words('whyLabel', 'why')}${words('priceLabel', 'price')}</div><div>${stage('b')}${words('otherLabel', 'other')}</div></div>`;
}

function renderKeyDecisions() {
  const items = keyDecisions.map((key, index) => `<li class="choice"><h2><a ${decisionLink(key.id)}>${choice(key.id)}</a></h2>${renderPair(key, index > 0)}</li>`);
  return `<ol class="choices">${items.join('')}</ol>`;
}

const statusTag = (decision) => (decision.status === 'Accepted' ? '' : ` ${i18n(statusKey(decision.status), 'small')}`);

// The rest of the decisions in force by topic, a question and its answer a row. Then those that are
// not in force any more, folded: each keeps its page, which points onward.
function renderRegister(decisions) {
  const byId = new Map(decisions.map((decision) => [decision.id, decision]));
  const first = new Set(keyDecisions.map(({ id }) => id));
  const topics = decisionClusters.map(({ key, label, ids }) => {
    const rows = ids.filter((id) => !first.has(id)).map((id) => `<li><a ${decisionLink(id)}>${choice(id)}${statusTag(byId.get(id))}</a></li>`);
    return `<section aria-labelledby="topic-${key}">${i18n(label, 'h3', ` id="topic-${key}"`)}<ul class="choice-rows">${rows.join('')}</ul></section>`;
  });
  const stubs = decisions.filter((decision) => !decision.inForce);
  const history = stubs.length ? `<details class="arch-history"><summary>${i18n('regHistory')} <span class="arch-history__count">${stubs.length}</span></summary><ul class="arch-history__list">${stubs.map((decision) => `<li><a ${decisionLink(decision.id)}><span class="arch-history__id">ADR-${decision.id}</span> ${englishTitle(decision)}</a> ${i18n(statusKey(decision.status), 'span', ' class="arch-history__status"')}</li>`).join('')}</ul></details>` : '';
  return `${topics.join('')}${i18n('decisionsAfter', 'p', ' class="arch-prose choice-after"')}${history}`;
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

// A decision's name in a link: its question, or its English title once it is not in force.
const decisionName = (decision) => (decision.inForce ? i18n(`q${decision.id}`) : englishTitle(decision));

function linkedDecisions(key, ids, byId) {
  if (!ids.length) return '';
  const links = ids.map((id) => `<li><a ${decisionLink(id)}>${decisionName(byId.get(id))}</a></li>`);
  return `<section class="arch-linked">${i18n(key, 'h2')}<ul>${links.join('')}</ul></section>`;
}

// The previous and next decision in the same list: in force beside in force, a stub beside stubs.
function neighbours(decision, decisions) {
  const list = decisions.filter((other) => other.inForce === decision.inForce);
  const index = list.findIndex((other) => other.id === decision.id);
  return [list[index - 1], list[index + 1]];
}

function neighbourLink(decision, key, className = '') {
  if (!decision) return '';
  return `<a class="arch-neighbour${className}" ${decisionLink(decision.id)}>${i18n(key, 'span', ' class="arch-neighbour__dir"')}<span class="arch-neighbour__title">${decisionName(decision)}</span></a>`;
}

// The question and its answer in the reader's language, for the five largest with their two stages,
// then the decision's own text in English and where it leads. A decision not in force has neither
// question nor body: its page is its English title and the notice onward.
function renderDecisionPage(template, decision, decisions, byId, rewriteLink) {
  const url = `${SITE}${decisionUrl(decision.id)}`;
  const key = keyDecisions.find(({ id }) => id === decision.id);
  const title = englishTitle(decision);
  const facts = `ADR-${decision.id}, ${i18n(statusKey(decision.status))}, <time datetime="${decision.date}">${decision.date}</time>, <a href="${SOURCE_BASE}${decision.file}" data-i18n="sourceOnGithub"></a>`;
  const notice = seedDecisionLinks(onward(decision, byId, rewriteLink));
  const body = decision.stub ? '' : seedDecisionLinks(renderMarkdown(decision.body, { file: decision.file, firstLine: decision.bodyStartLine, rewriteLink }));
  const text = decision.inForce ? `${i18n('decisionFull', 'p', ' class="arch-full"')}<h2 class="arch-decision__title">${title}</h2><p class="arch-facts">${facts}</p>` : `<p class="arch-facts">${facts}</p>`;
  const article = body ? `    <article class="arch-adr" lang="en">\n${body}\n    </article>` : '';
  const linked = linkedDecisions('metaSupersedes', decision.supersedes, byId) + linkedDecisions('metaRelated', decision.related, byId);
  const [previous, next] = neighbours(decision, decisions);
  const pager = previous || next ? `    <nav class="arch-neighbours" aria-label="Neighbouring decisions" data-i18n-aria="railNeighbours">${neighbourLink(previous, 'railPrevious')}${neighbourLink(next, 'railNext', ' arch-neighbour--next')}</nav>` : '';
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
    heading: decision.inForce ? choice(decision.id) : title,
    pair: key ? `    ${renderPair(key)}` : '',
    text: `    ${text}`,
    notice: notice ? `    <p class="arch-notice">${notice}</p>` : '',
    article,
    linked: linked && `    ${linked}`,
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
      'key-decisions': renderKeyDecisions(),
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
