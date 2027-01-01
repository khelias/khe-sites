// The year's story: one sentence a beat, told by the globe of globe.js (built by film/2026/).
import { createLocaleController } from '/assets/site-locale.js?v=ead78e88b9';
import { createBeats } from '/2026/beats.js?v=1d5f113c1f';

/* global Globe */
const find = (name) => document.querySelector(`[data-${name}]`);
const description = document.querySelector('meta[name="description"]');
const lines = [...find('story').children];
const written = (nodes) => Object.fromEntries([...nodes].map((node) => [node.dataset.i18n, node.textContent]));

const COPY = {
  et: {
    title: document.title,
    description: description.content,
    ...written(document.querySelectorAll('main [data-i18n]')),
    back: 'Tagasi',
    games: 'Õppemängud', server: 'Koduserver', trips: 'Reisiatlas', adventure: 'AI Seiklus', home: 'Nutikodu',
    agentsRoom: 'Agendid', stories: 'Unejutud', prints: '3D-prindid', model: 'Maja makett', globe: 'Lumekuul',
    plates: ['KHE 2026', 'KHE 2026', 'jaanuar', 'kevad', 'sügis', 'november', 'november', 'november', 'detsember', 'detsember', 'Head uut aastat!'],
  },
  en: {
    title: 'One game grew into a whole house | KHE 2026',
    description: 'The year 2026 in a snow globe: the seasons go round and ten rooms light up, each one thing I made for family and friends.',
    year: 'This was 2026 at our home.',
    rooms: 'Every lit room is one thing I made for family and friends.',
    january: 'In January AI helped me make a game for the kids.',
    spring: 'Spring brought a server, a trip atlas and a party game.',
    autumn: 'In autumn the house began to tell us what was going on.',
    agents: 'Then AI learned to do whole jobs from start to finish.',
    flakes: 'Every snowflake is one small step that got done.',
    november: 'November brought stories, 3D prints and a model house.',
    december: 'The year ended with a snow globe you can send to a friend.',
    thinking: 'AI makes things fast, but what and for whom is still up to me.',
    house: 'One game grew into a whole house.',
    failed: 'This browser cannot show the 3D globe, but you can read on.',
    back: 'Back',
    next: 'Next',
    invite: 'Put your house in a globe',
    games: 'Games', server: 'Home server', trips: 'Trip atlas', adventure: 'AI Adventure', home: 'Smart home',
    agentsRoom: 'Agents', stories: 'Stories', prints: '3D prints', model: 'Model house', globe: 'Snow globe',
    plates: ['KHE 2026', 'KHE 2026', 'January', 'Spring', 'Autumn', 'November', 'November', 'November', 'December', 'December', 'Happy New Year!'],
  },
};

// The rooms in the order they light, as they stand in the house (film/2026/globe.ts), each with its data-link,
// by which the locale controller keeps the address in the page's language.
const ROOMS = [
  ['games', '/2026/games.webp?v=2cd1bcb979', 'lallipall', 'https://lallipall.ee/?lang=et'],
  ['server', '/2026/server.webp?v=a16c8536ef', 'architecture', '/architecture/?lang=et'],
  ['trips', '/2026/trips.webp?v=db814c3dc8', 'trips', '/trips/?lang=et'],
  ['adventure', '/2026/adventure.webp?v=8846db5dec', 'adventure', 'https://games.khe.ee/adventure/?lang=et'],
  ['home', '/2026/home.webp?v=6ee17611e5', 'house', '/ha/?lang=et'],
  ['agentsRoom', '/2026/agents.webp?v=6d8dfc2d45', 'agents', '/agents/?lang=et'],
  ['stories', '/2026/stories.webp?v=5a1f6f542c', 'stories', '/stories/?lang=et'],
  ['prints', '/2026/prints.webp?v=212d5953b7', 'workshop', '/workshop/?lang=et'],
  ['model', '/2026/model.webp?v=8ecafb7651', 'makett', 'https://taskukodu.ee/'],
  ['globe', '/2026/globe.webp?v=2cfd99a1c4', 'globe', 'https://kuul.khe.ee/?lang=et'],
];

const BARE = { men: 0, dog: false, cat: false, car: false, sledge: false };
const SNOWMAN = { ...BARE, men: 1 };
const EVERYONE = { men: 2, dog: true, cat: true, car: false, sledge: true };
// A beat: how many flakes have come down by then (the year's commits so far) and in how many seconds,
// when rooms light, the season as [at, 0 winter .. 3 autumn .. 4 winter, seconds], and the camera.
const BEATS = [
  { flakes: 30, over: 3, near: 1.12 },
  { flakes: 60, over: 3, near: 1 },
  { flakes: 97, over: 3, lights: [0.6], near: 1.07 },
  { flakes: 677, over: 3, lights: [1.2, 2.4, 3.6], season: [[0, 1, 1.9], [2.7, 2, 2.4]], near: 1.03 },
  { flakes: 1148, over: 3, lights: [0.6], season: [[0, 3, 1.6]], near: 1 },
  { flakes: 2600, over: 2.6, lights: [0.6], season: [[0.4, 3.55, 1.6]], storm: true, near: 1.04 },
  { flakes: 3600, over: 2, season: [[0, 4, 1.4]], storm: true, yard: SNOWMAN, near: 1.08 },
  { flakes: 4017, over: 3, lights: [1.2, 2.4, 3.6], season: [[0, 4, 1]], yard: SNOWMAN, near: 1.02 },
  { flakes: 5600, over: 3, lights: [0.6], season: [[0, 4, 1]], sky: 1, yard: SNOWMAN, near: 1 },
  { flakes: 7250, over: 2.4, season: [[0, 4, 1]], sky: 1, storm: true, yard: SNOWMAN, near: 1.05 },
  { flakes: 7250, over: 0, season: [[0, 4, 1]], sky: 1, party: true, yard: EVERYONE, near: 1.03 },
].map((beat) => ({ lights: [], season: [[0, 0, 1]], sky: 0, yard: BARE, ...beat }));
const LAST = BEATS.length - 1;
const litBefore = (beat) => BEATS.slice(0, beat).reduce((sum, { lights }) => sum + lights.length, 0);

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const card = ([name, picture, link, href]) => `<li><a data-link="${link}" href="${href}"><img data-src="${picture}" alt=""><span data-i18n="${name}">${COPY.et[name]}</span></a></li>`;
find('things').innerHTML = find('all').innerHTML = ROOMS.map(card).join('');
find('progress').innerHTML = BEATS.map(() => '<i></i>').join('');
const things = [...find('things').children];
const marks = [...find('progress').children];

// The rooms' pictures leave the network to the globe until it is here or somebody goes on.
const showPictures = () => document.querySelectorAll('[data-src]').forEach((image) => {
  image.src = image.dataset.src;
  image.removeAttribute('data-src');
});

let globe = null;
let yard = BARE;
let plates = COPY.et.plates;
const { told, go } = createBeats(LAST, tell);
let now = told();
let waiting = [];

const later = (at, act) => waiting.push(setTimeout(act, at * 1000));

function light(count) {
  globe?.rooms(count);
  things.forEach((thing, k) => thing.classList.toggle('lit', k < count));
}

// A flash where the room comes on.
function flash({ x, y, z }) {
  const at = globe.where(x, y, z);
  if (!at || still) return;
  Object.assign(find('spark').style, { left: `${at[0]}px`, top: `${at[1]}px` });
  find('spark').animate([{ opacity: 0, scale: 0.35 }, { opacity: 1, scale: 0.7, offset: 0.3 }, { opacity: 0, scale: 1.45 }], 1600);
}

function begin(index, forward, opening = false) {
  const beat = BEATS[index];
  const first = litBefore(index);
  waiting.forEach(clearTimeout);
  waiting = [];
  light(forward ? first : first + beat.lights.length);
  if (forward) {
    beat.lights.forEach((at, k) => later(at, () => {
      light(first + k + 1);
      if (globe) flash(Globe.spots[first + k]);
    }));
  }
  if (!globe) return;
  if (beat.yard !== yard) globe.yard(yard = beat.yard);
  globe.mood({ sky: beat.sky, festive: Boolean(beat.party), whirl: Boolean(beat.storm) });
  globe.fill(beat.flakes, forward ? beat.over : 0);
  globe.name(plates[index]);
  if (still) globe.season(beat.season.at(-1)[1], 0);
  else if (forward) beat.season.forEach(([at, season, seconds]) => later(at, () => globe.season(season, seconds)));
  else globe.season(beat.season.at(-1)[1], 1.2);
  if (!still) globe.zoom(beat.near, opening ? 0.7 : 0.55, opening ? 1.75 : undefined);
  if (forward && !still && beat.storm) [[0.2, 1], [1.6, -1], [3, 1]].forEach(([at, way]) => later(at, () => globe.shake(0.8, way * 0.5, 1)));
  if (forward && beat.party) later(0.2, () => globe.swing());
}

// The rooms of this beat stand under its words, as large as there is space for.
function layThings() {
  const [first, count] = [litBefore(now), BEATS[now].lights.length];
  const row = find('things').getBoundingClientRect();
  const size = Math.max(60, Math.min((row.width - 24) / 3, 190, row.bottom - 21 - lines[now].getBoundingClientRect().bottom - 16));
  things.forEach((thing, k) => {
    thing.hidden = k < first || k >= first + count;
    thing.style.width = `${size}px`;
  });
}

function tell(next) {
  if (next === now) return;
  showPictures();
  const forward = next > now;
  now = next;
  begin(next, forward);
  layThings();
  controls();
  find('said').textContent = lines[next].textContent;
}

function controls() {
  find('back').hidden = now === 0;
  find('next').hidden = now === LAST;
  find('invite').hidden = now !== LAST;
  marks.forEach((mark, k) => mark.classList.toggle('told', k <= now));
  lines.forEach((line, k) => line.classList.toggle('now', k === now));
  document.body.classList.toggle('ended', now === LAST);
}

// A tap on the right goes on and on the left back, so does a swipe or the wheel; a slow drag turns the globe.
let press = null;
addEventListener('pointerdown', (event) => {
  press = event.button || !event.isPrimary || event.target.closest('a, button, header') ? null : { x: event.clientX, y: event.clientY, at: event.timeStamp };
});
addEventListener('pointercancel', () => { press = null; });
addEventListener('pointerup', (event) => {
  if (!press) return;
  const [x, y, took] = [event.clientX - press.x, event.clientY - press.y, event.timeStamp - press.at];
  press = null;
  if (Math.abs(y) > 45 && Math.abs(y) > 1.6 * Math.abs(x) && took < 600) go(now + (y < 0 ? 1 : -1));
  else if (Math.hypot(x, y) <= 9 && took <= 380) {
    const back = event.clientX < innerWidth * 0.3;
    if (now === LAST && !back) globe?.swing();
    else go(now + (back ? -1 : 1));
  }
});
// One turn of the wheel is one beat: a trackpad goes on sending smaller ones after it, now and then a little larger.
const wheel = { at: -Infinity, by: 0, until: 0 };
addEventListener('wheel', (event) => {
  const size = Math.abs(event.deltaY);
  const fading = event.timeStamp - wheel.at < 200 && size <= wheel.by * 1.5;
  Object.assign(wheel, { at: event.timeStamp, by: size });
  if (event.ctrlKey || size < 8 || fading || event.timeStamp < wheel.until) return;
  wheel.until = event.timeStamp + 750;
  go(now + (event.deltaY > 0 ? 1 : -1));
}, { passive: true });
addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(event.key)) go(now + 1);
  else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) go(now - 1);
  else if (event.key === ' ' && event.target === document.body) now === LAST ? globe?.swing() : go(now + 1);
});
find('next').addEventListener('click', () => go(now + 1));
find('back').addEventListener('click', () => go(now - 1));
addEventListener('resize', layThings);

createLocaleController({ copy: COPY });
// The plate in the globe is drawn, not text: it follows the page's language here.
const readPlates = () => {
  plates = COPY[document.documentElement.lang].plates;
  globe?.name(plates[now]);
  if (find('said').textContent) find('said').textContent = lines[now].textContent;
  layThings();
};
new MutationObserver(readPlates).observe(document.documentElement, { attributeFilter: ['lang'] });

if (now > 0) showPictures();
begin(now, true);
controls();
readPlates();

// The words do not wait for the globe, which joins the beat it finds.
const engine = new Promise((resolve, reject) => {
  const script = Object.assign(document.createElement('script'), { src: '/2026/globe.js?v=ec5c4ffba5', onload: resolve, onerror: reject });
  document.head.append(script);
});
try {
  await Promise.all([engine.then(() => Globe.ready), document.fonts.load("400 20px 'Libre Caslon Text'").catch(() => {})]);
  globe = Globe.open(find('globe'), plates[now]);
} catch (error) {
  console.error(error);
}
find('failed').hidden = Boolean(globe);
find('waits').hidden = !globe;
showPictures();
if (globe) begin(now, true, true);
