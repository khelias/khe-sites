// What the build renders into /agents/ (the house's rooms and the strip) and into the closer look
// behind it, /agents/inside/ (the layers, a change's way through them, the skills, the gate and the
// tables). The words are in copy.js; names of files and skills are the same in both languages and
// stand here.

import { COST_PARTS } from './architecture-sources.mjs';

const WORKSPACE = 'https://github.com/khelias/khe-workspace';

const text = (key) => `<span data-i18n="${key}"></span>`;
const metric = (name) => `<span data-metric="${name}"></span>`;
const file = (path, label = path.split('/').at(-1)) => `<a class="file" href="${WORKSPACE}/${path.endsWith('/') ? 'tree' : 'blob'}/main/${path}">${label}</a>`;
const skill = (name) => file(`.claude/skills/${name}/SKILL.md`, name);
const agent = (name) => file(`.claude/agents/${name}.md`, name);
const rulesFiles = `${file('AGENTS.md')} ${text('insideAnd')} ${file('CLAUDE.md')}`;

const MONTHS_ET = ['Jaanuar', 'Veebruar', 'Märts', 'Aprill', 'Mai', 'Juuni', 'Juuli', 'August', 'September', 'Oktoober', 'November', 'Detsember'];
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

// A count of none reads as words, not as a 0.
export const publishedSentence = (loop) => (loop.revertedPlans === 0
  ? `${text('roomLiveNoneBefore')} ${metric('pushed')} ${text('roomLiveNoneAfter')}`
  : `${metric('pushed')} ${text('roomLiveBody')} ${metric('reverted')}${text('roomLiveAfter')}`);

// The rooms of the house on /agents/, in the order of a change: each one's name in
// src/landing/agents/rooms/ and its sentence, with the snapshot's numbers inside it.
const rooms = (loop) => [
  { name: 'direction', title: 'roomDirectionTitle', body: text('roomDirectionBody') },
  { name: 'plan', title: 'roomPlanTitle', body: `${text('roomPlanBody')} ${metric('planFixes')} ${text('roomPlanAfter')}` },
  { name: 'build', title: 'roomBuildTitle', body: text('roomBuildBody') },
  { name: 'check', title: 'roomCheckTitle', body: `${text('roomCheckBody')} ${metric('workFixes')} ${text('roomCheckAfter')}` },
  { name: 'live', title: 'roomLiveTitle', body: publishedSentence(loop) },
];

function renderRooms(loop) {
  const items = rooms(loop).map(({ name, title, body }, index) => {
    const file = (rest) => `/agents/rooms/${name}-${rest}`;
    return `<li class="room room--${name}" id="${name}">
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

// The layers' hatches, light to dense, before the solid last one: the denser, the less it leaves to the model.
const HATCHES = [
  '<pattern id="hatch-1" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1.1"/><circle cx="17" cy="17" r="1.1"/></pattern>',
  '<pattern id="hatch-2" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2"/><circle cx="8.5" cy="8.5" r="1.2"/></pattern>',
  '<pattern id="hatch-3" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke-width="2"/></pattern>',
  '<pattern id="hatch-4" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7M0 0H7" stroke-width="3.4"/></pattern>',
];
const hatches = () => `<svg class="hatches" width="0" height="0" aria-hidden="true" focusable="false"><defs>${HATCHES.join('')}</defs></svg>`;
const hatch = (number) => `<svg class="hatch" aria-hidden="true" focusable="false"><rect width="100%" height="100%" fill="${number > HATCHES.length ? 'currentColor' : `url(#hatch-${number})`}"/></svg>`;

// Red lines over the layers, in hundredths of their box. Each has a paper-coloured edge under it.
const lines = (kind, line, head) => `<svg class="lines${kind ? ` lines--${kind}` : ''}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="lines__edge" d="${line}"/><path d="${line}${head}"/></svg>`;

function renderStrip() {
  return `${hatches()}
  <a class="strip" href="/agents/inside/?lang=et" data-link="inside">
    <span class="strip__layers">${layers.map((_, index) => hatch(index + 1)).join('')}${lines('', 'M-1.5 50H101.5', 'M100.2 40L101.5 50L100.2 60')}</span>
    <strong data-i18n="insideStripTitle"></strong>
    <span data-i18n="insideStripBody"></span>
  </a>`;
}

const layers = [
  { name: 'Rules', source: rulesFiles },
  { name: 'Skills', source: file('.claude/skills/', 'SKILL.md') },
  { name: 'Agents', source: file('.claude/agents/', text('layerAgentsSource')) },
  { name: 'Gate', source: file('.claude/hooks/commit-gate.sh') },
  { name: 'GitHub', source: '<a class="file" href="/architecture/decisions/023/" data-i18n="layerGitHubSource"></a>' },
];

function renderLayers() {
  const items = layers.map(({ name, source }, index) => `<li>${hatch(index + 1)}<div>
        <h3 data-i18n="layer${name}Title"></h3>
        <p class="source">${source}</p>
        <p data-i18n="layer${name}Body"></p>
      </div></li>`);
  // Three changes stop at a check, the fourth gets through.
  const wide = lines('wide', 'M-1.5 72H101.5M-1.5 22H40M-1.5 38H60M-1.5 54H80', 'M100.2 68.5L101.5 72L100.2 75.5M40 16V28M60 32V44M80 48V60');
  const tall = lines('tall', 'M72 -1.5V101.5M22 -1.5V40M38 -1.5V60M54 -1.5V80', 'M66 100.4L72 101.5L78 100.4M16 40H28M32 60H44M48 80H60');
  return `${hatches()}<div class="layers">
      <p class="layers__ends"><span data-i18n="insideGuides"></span><span data-i18n="insideChecks"></span></p>
      <ol>${items.join('')}</ol>${wide}${tall}
    </div>`;
}

const bar = (share) => `<span class="bar" aria-hidden="true"><i style="width: ${(100 * share).toFixed(1)}%"></i></span>`;

// The "before" counts of the first two are counted by hand once, from the session logs of these
// dates, and the third is a trial, dated in insideShiftsNoteAfter; the later counts of the first two are the snapshot's.
const BEFORE = ['2026-09-25', '2026-10-17'];
function renderShifts(loop) {
  const shifts = [
    { name: 'Review', before: [21, 39], after: [loop.plans - loop.codeReview.notRun, loop.plans] },
    { name: 'Check', before: [1, 16], after: [loop.plans - loop.planCheck.notRun, loop.plans] },
    { name: 'Skill', before: [0, 6], after: [11, 11] },
  ];
  const half = (key, [done, all]) => `<div>
          <p data-i18n="${key}"></p>
          ${bar(done / all)}
          <p class="count"><b>${done}</b> / ${all} ${text(`${key}Unit`)}</p>
        </div>`;
  const items = shifts.map(({ name, before, after }) => `<li>
        <h3 data-i18n="shift${name}Title"></h3>
        ${half(`shift${name}Before`, before)}
        ${half(`shift${name}After`, after)}
      </li>`);
  return `<ul class="shifts">${items.join('')}</ul>`;
}

const LANES = ['Me', 'Agent', 'Reviewer', 'Script'];
const steps = [
  { name: 'Task', lane: 'Me', who: text('laneMe') },
  { name: 'Plan', lane: 'Agent', who: `${text('insideAgentSkill')} ${skill('plan-file')}` },
  { name: 'PlanReview', lane: 'Reviewer', who: agent('plan-reviewer'), found: 'planReview' },
  { name: 'Approval', lane: 'Me', who: text('laneMe') },
  { name: 'Work', lane: 'Agent', who: text('laneAgent') },
  { name: 'PlanCheck', lane: 'Reviewer', who: agent('plan-checker'), found: 'planCheck' },
  { name: 'CodeReview', lane: 'Reviewer', who: agent('code-reviewer'), found: 'codeReview' },
  { name: 'SecurityReview', lane: 'Reviewer', who: agent('security-reviewer'), found: 'securityReview' },
  { name: 'Gate', lane: 'Script', who: file('.claude/hooks/commit-gate.sh') },
  { name: 'GitHub', lane: 'Script', who: 'CI' },
  { name: 'Retro', lane: 'Agent', who: `${text('insideAgentSkill')} ${skill('retro')}` },
];

function renderWay(loop) {
  const x = (step) => (LANES.indexOf(step.lane) + 0.5) * (100 / LANES.length);
  const most = Math.max(1, ...steps.filter(({ found }) => found).map(({ found }) => loop[found].acted));
  const items = steps.map((step, index) => {
    const next = steps[index + 1];
    const line = `${index ? `M${x(step)} 0V50` : ''}${next ? `M${x(step)} 50V100H${x(next)}` : ''}`;
    const found = step.found ? `<div class="way__found">${bar(loop[step.found].acted / most)}<p class="count"><b data-metric="${step.found}"></b> ${text('insideFixes')}</p></div>` : '';
    return `<li>
        <div class="way__lanes" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false"><path d="${line}"/></svg><i class="way__stop way__stop--${step.lane.toLowerCase()}" style="left: ${x(step)}%"></i></div>
        <div class="way__step">
          <h3 data-i18n="step${step.name}Title"></h3>
          <p class="source">${step.who}</p>
          <p data-i18n="step${step.name}Body"></p>
        </div>${found}
      </li>`;
  });
  return `<div class="way__head" aria-hidden="true">${LANES.map((lane) => text(`lane${lane}`)).join('')}</div>
    <ol class="way">${items.join('')}</ol>`;
}

const sum = (counts) => Object.values(counts).reduce((total, count) => total + count, 0);
const grouped = (count, by) => String(count).replace(/\B(?=(\d{3})+$)/g, by);
// A text in both languages, for what copy.js does not hold; html[lang] picks one (site.css).
export const both = (et, en) => `<span class="arch-period"><span lang="et">${et}</span><span lang="en">${en}</span></span>`;
const dollars = (count) => both(`${grouped(count, '&nbsp;')}&nbsp;$`, `$${grouped(count, ',')}`);

// What one change cost across full months (leaving out the unfinished month of until when full ones exist).
export function changeCost(cost) {
  const entries = Object.entries(cost.months);
  const full = entries.filter(([month]) => month < cost.until.slice(0, 7));
  const each = (full.length ? full : entries).filter(([, { changes }]) => changes).map(([, { dollars: spent, changes }]) => spent / changes);
  if (!each.length) return both('0,00&nbsp;$', '$0.00');
  const [low, high] = [Math.min(...each), Math.max(...each)].map((spent) => spent.toFixed(2));
  if (low === high) return both(`${low.replace('.', ',')}&nbsp;$`, `$${low}`);
  return both(`${low.replace('.', ',')}–${high.replace('.', ',')}&nbsp;$`, `$${low}–${high}`);
}

// The last months, and what a plan's cost went to, in the order of the work.
const MONTHS_SHOWN = 6;
function renderCosts(cost) {
  const months = Object.entries(cost.months).sort().slice(-MONTHS_SHOWN);
  const most = Math.max(1, ...months.map(([, { dollars: spent }]) => spent));
  const all = Math.max(1, sum(cost.parts));
  const largest = Math.max(1, ...Object.values(cost.parts));
  const line = (name, share, count, under = '') => `<li><span>${name}</span>${bar(share)}<p class="count"><b>${count}</b>${under}</p></li>`;
  const named = (month) => both(MONTHS_ET[month.slice(5) - 1], MONTHS_EN[month.slice(5) - 1]);
  const byMonth = months.map(([month, { dollars: spent, changes }]) => line(named(month), spent / most, dollars(spent), `<span>${both(grouped(changes, '&nbsp;'), grouped(changes, ','))} ${text('costChanges')}</span>`));
  const byPart = COST_PARTS.map((part) => line(text(`cost${camel(part)}`), cost.parts[part] / largest, `${Math.round((100 * cost.parts[part]) / all)}%`));
  return `<div class="costs">
      <div><h3 data-i18n="costMonthsTitle"></h3><ol>${byMonth.join('')}</ol></div>
      <div><h3 data-i18n="costPartsTitle"></h3><ul>${byPart.join('')}</ul></div>
    </div>`;
}

// Sessions each skill was used in, counted by hand over these dates.
const SKILLS_COUNTED = ['2026-10-22', '2026-12-24'];
const skills = [
  { group: 'Process', items: [['plan-file', 281], ['retro', 171], ['next', 28], ['agent-metrics', 3]] },
  { group: 'Craft', items: [['blender-render', 17], ['mobile-native', 12], ['docs-standard', 8], ['apple-design', 7]] },
  { group: 'Home', items: [['print-toy', 8], ['relief-map', 2], ['bunny-tale', 2]] },
];
const camel = (name) => name.replace(/(?:^|-)(\w)/g, (match, letter) => letter.toUpperCase());

function renderSkills() {
  const groups = skills.map(({ group, items }) => `<tbody>
        <tr><th colspan="3" scope="rowgroup" data-i18n="skills${group}"></th></tr>
        ${items.map(([name, sessions]) => `<tr><td>${skill(name)}</td><td data-i18n="skill${camel(name)}"></td><td>${sessions}</td></tr>`).join('\n        ')}
      </tbody>`);
  return `<table class="skills">
      <thead><tr><th scope="col" data-i18n="skillsName"></th><th scope="col" data-i18n="skillsDoes"></th><th scope="col" data-i18n="skillsSessions"></th></tr></thead>
      ${groups.join('')}
    </table>`;
}

function renderGate() {
  const questions = ['Bypass', 'Branch', 'Size', 'Review', 'Plan', 'Personal', 'Check'];
  return `<ol class="gate__asks">${questions.map((name) => `<li><strong data-i18n="gate${name}"></strong><span data-i18n="gate${name}How"></span></li>`).join('')}</ol>`;
}

const row = (cells) => `<tr>${cells.join('')}</tr>`;

function renderKnowledge() {
  const rows = [
    ['Rules', rulesFiles],
    ['Repo', text('knowRepoWhere')],
    ['Skills', text('knowSkillsWhere')],
    ['Decisions', `<a href="/architecture/decisions/?lang=et" data-link="register">${metric('decisions')} ${text('knowDecisionsWhere')}</a>`],
    ['Plans', text('knowPlansWhere')],
    ['Memory', text('knowMemoryWhere')],
  ];
  return `<table>
      <thead><tr><th scope="col" data-i18n="knowWhat"></th><th scope="col" data-i18n="knowWhere"></th><th scope="col" data-i18n="knowWhen"></th></tr></thead>
      <tbody>${rows.map(([name, where]) => row([`<th scope="row" data-i18n="know${name}"></th>`, `<td>${where}</td>`, `<td data-i18n="know${name}When"></td>`])).join('')}</tbody>
    </table>`;
}

// On a phone a row's cells stand under each other, so each names its place.
function renderPlaces() {
  const places = ['Vm', 'Laptop', 'GitHub'];
  return `<table class="places">
      <thead><tr><td></td>${places.map((place) => `<th scope="col" data-i18n="place${place}"></th>`).join('')}</tr></thead>
      <tbody>${['For', 'With', 'Limit', 'Writes'].map((what) => row([
    `<th scope="row" data-i18n="places${what}"></th>`,
    ...places.map((place) => `<td><span class="places__name" aria-hidden="true" data-i18n="place${place}"></span>${text(`place${place}${what}`)}</td>`),
  ])).join('')}</tbody>
    </table>`;
}

// Every value a data-metric element on /agents/ and /agents/inside/ can name, as HTML.
export function agentsMetrics({ agentLoop: loop, agentCost: cost, decisions }) {
  return {
    cost: dollars(sum(Object.values(cost.months).map((month) => month.dollars))),
    costChange: changeCost(cost),
    costPeriod: period(cost.since, cost.until),
    costPlans: String(cost.plans),
    costMedian: dollars(cost.medianPlan),
    period: period(loop.since, loop.until),
    beforePeriod: period(...BEFORE),
    skillsPeriod: period(...SKILLS_COUNTED),
    plans: String(loop.plans),
    looked: String(loop.plans - loop.operator.notRun - loop.operator.pending),
    planFixes: String(loop.planReview.acted),
    workFixes: String(loop.planCheck.acted + loop.codeReview.acted + loop.securityReview.acted),
    pushed: String(loop.pushedPlans),
    reverted: String(loop.revertedPlans),
    planReview: String(loop.planReview.acted),
    planCheck: String(loop.planCheck.acted),
    codeReview: String(loop.codeReview.acted),
    securityReview: String(loop.securityReview.acted),
    minutes: String(loop.planToPush.medianMinutes),
    decisions: String(decisions.filter(({ status }) => status === 'Accepted').length),
  };
}

export const agentsMarkers = ({ agentLoop }) => ({ rooms: renderRooms(agentLoop), strip: renderStrip() });

export const insideMarkers = ({ agentLoop, agentCost }) => ({
  layers: renderLayers(),
  shifts: renderShifts(agentLoop),
  way: renderWay(agentLoop),
  costs: renderCosts(agentCost),
  published: publishedSentence(agentLoop),
  skills: renderSkills(),
  gate: renderGate(),
  knowledge: renderKnowledge(),
  places: renderPlaces(),
});
