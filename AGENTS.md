# khe-sites

Workspace-wide rules (push, review, docs, estate ADRs) are in [khe-workspace
`AGENTS.md`](https://github.com/khelias/khe-workspace/blob/main/AGENTS.md).

Static source for two independently deployed sites: `khe.ee` from
`src/landing/` (with the estate architecture pages at `/architecture/`,
`/architecture/decisions/`, `/agents/` and `/agents/inside/`) and `games.khe.ee` from `src/games/`, the launcher shell. The
game apps (`khe-study`, `khe-ai-adventure`) live and deploy in their own
repos.

Plain HTML, CSS and vanilla JS, built by Node 24 scripts. No framework, no
bundler. One devDependency, `@khelias/ui` (the KHE site header with its
rooms menu and theme toggle, the site footer and the design check), pinned
exactly; run `npm ci` before building.

The look is the KHE family layer
([estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md)):
the khe.ee pages, the games hub and the workshop on one ground,
one accent per room shown in the chrome only in the `.ee`
(the mark's block is Home red in every
room), light and dark following the system
setting; an app may draw its own look. khe-sites owns the family [`DESIGN.md`](DESIGN.md), the one source
of the family values; the apps take the header's, the footer's and the
typeface from `@khelias/ui`, whose colours check compares with it.
`npm run check` starts with `khe-design-lint` from `@khelias/ui`, the family's
design check (estate ADR-035 point 8; usage in khe-ui `AGENTS.md`), over
`src/` against `khe-design-lint-baseline.json`. The
architecture section's own ban on shadow and gradient in `check.mjs` is
stricter and stays.

## Commands

- `npm run check` - build, then static validation of the sources, the
  built pages and `DESIGN.md` against the tokens, after `khe-design-lint`
  and the tests of `scripts/last-good-sources.mjs`; `check:own` is those two
  and `check:sources` the rest, which CI and deploy retry on the last good
  sources (ADR-002)
- `npm run build` - build `dist/landing` and `dist/games`

## Layout

```
src/
  landing/   khe.ee
    architecture/  the home server page: copy.js (en/et strings of all
             four architecture pages), architecture.js; server/ has its
             pictures and films
      decisions/   the decisions as questions and answers, rendered at
             build time; pairs/ has the five largest ones' stages; the ADR
             pages are built beside it
    agents/  agentic development (home room): how a change is made, as
             five rooms, where the agents run; rooms/ has the films
      inside/      the closer look: layers, skills, gate, with real files
  games/     games.khe.ee launcher shell
  shared/    cross-site assets, copied into each site's /assets/ at build
film/        the Blender scenes of the landing's opening, the rooms on
             /agents/, the server's room and the decisions' stages; never
             deployed
scripts/
  build.mjs                build dist/
  check.mjs                static checks
  last-good-sources.mjs    the check step of CI and deploy: the newest sources,
                           else the last good ones (ADR-002)
  architecture-sources.mjs reads khe-architecture and khe-homelab
  house3d-demo.mjs         runs khe-home-assistant's demo build into
                           dist/landing/ha/demo/ and writes /ha/ around it
  workshop-room.mjs        runs khe-workshop's room build into
                           dist/landing/workshop/
  architecture-model.mjs   the house's parts, what of khe-homelab they and
                           the answers stand for, the decisions' topics
  render-architecture.mjs  fills the four architecture pages, renders the ADR
                           pages and their sitemap entries
  agents-pages.mjs         what the two agents pages are filled with
  language-pages.mjs       the khe.ee pages built once per language: head,
                           redirect, links, sitemap entries
  site-header.mjs          fills each page's site-header, site-theme and
                           site-footer markers through @khelias/ui
  asset-versions.mjs       stamps ?v=<content hash> on asset links
  markdown.mjs             strict Markdown subset for the ADRs
  templates/decision.html  the ADR page
  templates/house3d-header.html  the header marker and script the build puts
                           on /ha/demo/
  templates/house3d-frame.html   the /ha/ page: title and the demo's window
  templates/workshop-header.html  the same for /workshop/
```

## Rules

1. **A third site is a structural change.** `scripts/build.mjs` has a
   hardcoded `apps = ['landing', 'games']`; a new `src/foo/` does nothing
   until that array, `deploy.yml` and the homelab nginx routing change
   together.
2. **`src/shared/` holds only files used by both sites.** The build copies
   a hardcoded list from it, so a new shared file needs its own `copyFile`
   line in `build.mjs`.
3. **Each `src/<site>/` is its own deployable root.** No relative paths
   between `landing/` and `games/`; both reach `shared/` only through the
   build-time copy.
4. **No bundler, no framework** without an ADR. The "static, no surprises"
   model is why this repo exists beside the React app repos.
5. **The architecture page reads `khe-architecture` at build**
   (`scripts/architecture-sources.mjs`) and keeps no copy of an ADR or of
   `ESTATE.md`; only a decision's question and answer are written here
   ([estate ADR-012](https://github.com/khelias/khe-architecture/blob/main/decisions/012-estate-architecture-is-public.md)).
6. **The landing links the khe-trips demo at `/trips/`, built and deployed
   by khe-trips and served by khe-homelab's landing container.** Its trips
   are invented, to real places, with a family that does not exist; nothing
   of the family's is in it (a decision in khe-trips' own records).
   It is not in the sitemap and `robots.txt` does not disallow it, so a
   crawler reads its `noindex`.
7. **Shared UI comes from versioned packages, never automerged.** The KHE
   site header, its theme toggle and the site footer are `@khelias/ui` from
   khe-ui, a devDependency pinned exactly: their markup comes from
   `renderSiteHeader` and `renderSiteFooter`, the theme rules from
   `@khelias/ui/theme`, the CSS from the package, and a fix to any of them
   is made in khe-ui
   ([estate ADR-014](https://github.com/khelias/khe-architecture/blob/main/decisions/014-shared-ui-packages.md) points 6-8). A shared package holds presentation
   only, is pinned, and is merged here by hand: the last rule in
   `renovate.json` turns automerge off for it
   ([estate ADR-014](https://github.com/khelias/khe-architecture/blob/main/decisions/014-shared-ui-packages.md)).

## Deployment

`deploy.yml` runs on push to main on the self-hosted homelab runner:
`dist/landing` goes to `/srv/data/sites/khe`, `dist/games` to
`/srv/data/games/launcher`, each through khe-homelab's
`scripts/publish-static.sh` from the runner's checkout. khe-study deploys to `/srv/data/games/study/`,
which the homelab nginx stack bind-mounts at `/study/`. khe-ai-adventure is
not a static deploy: the same nginx proxies `/adventure/` to the
`adventure-web` and `adventure-proxy` containers, pulled from GHCR
(khe-homelab `services/apps/games/`).

Each site's `404.html` is the page the homelab nginx and the edge fallback
answer an unknown address with.

What this repo publishes on `khe.ee` and `games.khe.ee` is also copied
hourly to the Cloudflare edge fallback ([estate ADR-016](https://github.com/khelias/khe-architecture/blob/main/decisions/016-static-fallback-at-the-edge.md)), which serves it
when the homelab is down, so it must be fit for a third-party host.

Because deploy runs on that runner, a fork PR's run is approved as the
workspace `AGENTS.md` says
([estate ADR-023](https://github.com/khelias/khe-architecture/blob/main/decisions/023-agent-pushes-where-its-session-allows.md)
point 5).

This repo is `pr: true`: agent work reaches `main` by the pull-request route
in the workspace `AGENTS.md` (estate ADR-023 point 3). It merges once
the two required checks pass, "Static site quality" and "Personal-data
scan". The scan job in `ci.yml` runs khe-workspace's
`scripts/pii-scan-range.sh` with its `.claude/hooks/pii-rules.toml`, checked
out at the commit pinned in the "Checkout khe-workspace" step. When
khe-workspace changes the script or the rules, move the pin here in a
commit of its own, once that khe-workspace commit is on GitHub. The gitleaks
version and its SHA-256 are the job's `env`. A diff under
`.github/workflows/` gets a security review before the push, since a PR can
weaken its own required job; one that widens permissions, secrets or runner
access is the operator's to push.

Automated writers
([estate ADR-007](https://github.com/khelias/khe-architecture/blob/main/decisions/007-automated-writers.md)): Renovate
automerges npm patch and minor updates of stable packages, 0.x patches of
devDependencies, GitHub Actions minor and patch updates, digests and pins
(`renovate.json`); every merge to `main` deploys, and the weekly schedule
redeploys from the current sources. An npm or Actions update is raised only
once its release is three days old. Lock file maintenance is not held by
that, so its weekly PR waits for a merge by hand. The way back from a
bad merge here is a branch that reverts it (`git revert -m 1` for a merge
commit), taken through a PR like any change, whose merge redeploys the
previous state; a bad page from a source repo is reverted there and
reaches khe.ee at the next deploy here.

## Gotchas

- The khe.ee landing, privacy notice and architecture pages are one static
  page per language
  ([ADR-001](docs/decisions/001-khe-ee-pages-are-one-static-page-per-language.md)):
  Estonian at the path, English under `/en/` (`localePath` and `PAGE_LINKS` in
  `site-locale.js`). `scripts/language-pages.mjs` lists them in
  `LANGUAGE_PAGES` and, after the architecture build, writes both languages
  from one source: `<html lang>`, the empty `data-i18n` elements and the
  `aria-label`s from the page's copy, the `data-link` hrefs, the consent
  banner's privacy URL, a `data-i18n-placeholder`'s placeholder, the inline
  `COPY` cut to the page's language, and at
  the `<!-- page-meta -->` marker the title, description, self canonical,
  absolute hreflang (`x-default` Estonian), the redirect script, the Open
  Graph tags with `og:site_name` KHE and a share image per language
  (`og-image-et.png`, `og-image.png`) or the page's own `picture`, and the
  JSON-LD. Check holds each pair
  to it and the sitemap to exactly the indexed pages. The redirect script
  opens the other page when `?lang` or the stored language differs from the
  page's; khe-homelab's landing nginx and the edge fallback answer a
  mismatched `?lang` with a 301 first. The privacy pages, khe.ee's and
  games.khe.ee's, are `noindex` and out of their sitemaps. The ADR pages are one page each, with no
  hreflang: their text is English, their question, answer and chrome translate in place, and
  `404.html` stays one page, translated in place, English under `/en/`.
- `createLocaleController` stores the language (`app_locale`) only when the
  visitor presses the switcher; a `?lang` only picks the page's language. On a
  page per language (`alternatePages`) it shows the page's own language,
  never writes `?lang` into the address bar and goes to the other page's
  pathname on a switch. On every page it fills a `data-link` named in
  `PAGE_LINKS`, unless the page's `links` name it, with `pageHref`, which
  keeps the page's `?lang` so an asked language holds over a stored one, and
  swaps the `?lang` of any other `data-link` (the ADR links) to the page's
  language with `withLang`, as the build does. On games.khe.ee the key is shared with
  Nupukas and AI Seiklus; its pages and `/ha/`, translating in place,
  start in Estonian (ADR-001 point 8), and every room link carries a
  `?lang` whether or not one was.
- Build and check read their sources at build time: `ARCHITECTURE_ROOT`
  (khe-architecture: `ESTATE.md`, `decisions/`, `metrics/agent-loop.json`) and `HOMELAB_ROOT`
  (khe-homelab: compose files, the `## Resilience` list in its `ARCHITECTURE.md`), else the sibling
  checkouts next to the main checkout (found through the git common dir, so
  a worktree works). A missing source fails the build naming the variable;
  there is no committed snapshot. CI and deploy check both out into
  `.sources/` at `main`, so the architecture page shows khe-homelab's main,
  not what runs on docker-vm.
- When the check fails on the sources' `main`, CI and deploy check the
  commits of the last deploy that passed with the newest ones
  ([ADR-002](docs/decisions/002-a-broken-source-does-not-block-khe-ee.md)):
  CI passes with a warning, the deploy publishes and ends red naming what it
  held back. So a green CI run can carry that warning; read it on a change
  that goes with a source change. A source repo that khe.ee newly reads
  joins `SOURCES` in `scripts/last-good-sources.mjs`.
- `/ha/` is the Home Assistant 3D view on khe-home-assistant's made-up
  test house, shown in a window under the page's title. The demo itself is
  `/ha/demo/`: the build runs that repo's `python3 -I
  scripts/house3d-build.py --demo` (so the build needs `python3`) from
  `HOME_ASSISTANT_ROOT`, else the sibling checkout, which CI and deploy
  check out into `.sources/` too. A change there reaches khe.ee at the next
  deploy here: a push, the weekly schedule or `gh workflow run deploy.yml`.
  The old `/house3d/` answers 301 to the same path under `/ha/` (khe-homelab's
  landing nginx). The build then puts the site header (`scripts/templates/house3d-header.html`),
  the favicon, `noindex` (with no canonical, which would carry it over to
  `/ha/`) and the share card for `/ha/`
  (`pageShareCard` in `language-pages.mjs`, from the demo's own title and
  description, so the build fails without them) on the demo, and writes
  `/ha/` from `scripts/templates/house3d-frame.html` with the same head. The
  demo starts its fixed bars and views below `--host-h`, which the header's
  script sets to its height, and the build fails on a demo without it.
  Inside a frame the demo marks `<html data-embedded>`, hides its header
  (so the script measures `--host-h` as 0), loads no consent script and opens a link that
  leaves it in the whole tab; only `/ha/demo/` may be framed, by khe.ee
  itself (khe-homelab `SECURITY.md`). `/ha/` passes its language, `?light`
  and hash into the window and copies the demo's hash back to the address
  bar. The switcher translates the header and the title and reloads the
  page: the demo reads `?lang` once at load and shows itself in that
  language (khe-home-assistant ADR-003, its `*.en.json` files, which the
  check requires), so `/ha/` translates in place (ADR-001 point 5).
- `/workshop/` is Töökoda, the household's printed parts ([estate
  ADR-043](https://github.com/khelias/khe-architecture/blob/main/decisions/043-household-parts-are-public-source-built-into-khe-sites.md)):
  the build runs khe-workshop's `python3 -I scripts/site_build.py <out> --base
  /workshop/` from `WORKSHOP_ROOT`, else the sibling checkout, which CI and
  deploy check out into `.sources/`; a part published there reaches khe.ee at
  the next deploy here. `scripts/workshop-room.mjs` fills each page's four
  `khe:` markers with the family head and each page's share card (`pageShareCard`,
  a part's with its own `card.jpg`, the index's with `share/workshop.jpg`), the header
  (`scripts/templates/workshop-header.html`), the footer and the consent
  script, and lists every page at the sitemap's `<!-- workshop -->`. The room
  has one page per language (`/workshop/...`, `/workshop/en/...`) rather than
  translating in place, under the room's own `/workshop/en/` rather than
  `/en/workshop/` (ADR-001 point 5), with the same redirect script
  from `language-pages.mjs` at the top of `<head>`. Its modules import each other root-relative, so the
  stamper versions the whole module graph and three.js has one URL (check);
  its STL and replay files carry khe-workshop's own `?v=`. The page links
  `site-header.css` and the room's `room.css`, not `site.css`.
- The built `/assets/site-header.css` is `@khelias/ui`'s font, header and
  footer CSS from `node_modules`, followed by `src/shared/site-header.css`, which holds only
  the family tokens and the room's accent on `.site-header`; the header's
  other values are the package's defaults, which check compares with
  `DESIGN.md`'s Colors table;
  no rule here restyles a `.site-header__*` part. Every page links it
  before `site.css`; `/ha/demo/`, with Home Assistant's own styles, links
  only it. The package sets its defaults on `.site-header`, so a value on
  `:root` never reaches the header.
- The site header markup comes from `@khelias/ui`'s `renderSiteHeader`, called
  only by `scripts/site-header.mjs`. A page
  carries `<!-- site-header home=… [rooms[=<room>]] [theme] [fixed] [demo] -->` on a line
  of its own, and the build replaces it with the header in the page's
  `<html lang>`, at the marker's indent. `home` names where the mark leads,
  always the khe.ee front page (`landing` is `/`, `khe.ee` its full address
  from games.khe.ee). Its strings are `SITE_HEADER_COPY`
  in `src/shared/site-locale.js` (both languages, the `header*` keys), which
  `createLocaleController` merges under every page's copy. Every
  built page must have exactly one header (check).
- The rooms menu (estate ADR-035): `rooms` on the marker renders the menu and,
  after its button, the page's logo and name, from the page's `<html data-room>`,
  or from `rooms=agents` on `/agents/`, whose accent stays Home red; every page
  but the khe.ee landing has it, the landing none (check). The room names and
  addresses are the package's (`@khelias/ui/rooms`), and so are the logos and the
  box pictures, which the build copies to `/assets/menu/`;
  the build copies its `dist/rooms.js` to `/assets/rooms.js`, and on a page
  with the button `createLocaleController` imports it once the page shows a
  language other than the one it was built in, and calls `setRoomsLocale`
  from `applyLocale`, so a first locale of `et` and every switch after it
  rewrite the names and `?lang` of every room link.
- Theme (estate ADR-014 points 6-7): every page but `/ha/` and `/ha/demo/` follows the system setting
  until the visitor presses the header's toggle (`theme` on the marker,
  label `headerTheme`). The choice is stored under `THEME_STORAGE_KEY`
  (`khe-theme`, in `site-locale.js`) per origin, so khe.ee and games.khe.ee
  keep their own, and a choice equal to the system clears it. A
  `<!-- site-theme -->` marker in `<head>`, after the `theme-color` metas and
  before the first stylesheet, becomes the package's inline
  `themeInitScript`, which sets `data-theme` on `<html>` before first paint;
  the CSP allows it through `'unsafe-inline'`. `createLocaleController`
  loads `/assets/theme.js` (the package's `dist/theme.js`, copied by the
  build) only on a page with the toggle, which also has a `modulepreload` for
  it, and calls `wireThemeToggle`. A dark
  rule in `site-header.css` or `site.css` follows the family pattern, under
  the media query on `:root:not([data-theme="light"])` and again on
  `:root[data-theme="dark"]`, or the override misses it (check).
  `/ha/` and `/ha/demo/` have neither the toggle nor the script: they stay dark. The favicon
  is the block mark, one drawing for both themes.
- The footer is a `<!-- site-footer -->` marker filled at build by
  `renderSiteFooter` in the page's language: GitHub and LinkedIn with their
  marks, Privacy (`data-link="privacy"`), and the hosting line. Its strings
  are `SITE_FOOTER_COPY` in `site-locale.js`, merged like the header's;
  its look is the package's, and `site.css` sets only its focus colour and
  places it per page. Every page but `/ha/` and `/ha/demo/` has exactly one (check).
- Nothing in the sources carries `?v=`: after the pages are built, the build
  stamps every root-relative `.css`, `.js`, `.json`, picture and film URL in
  them, and in the `.css` and `.js` files those link, with the first 10 hex
  of the built file's SHA-256, so a change to `site.css` or a replaced
  picture needs no hand edit. The share images' absolute URLs are not
  stamped. Check fails on a
  hand-written `?v=` in a source and on a built link whose hash does not
  match its file. Relative URLs (khe-home-assistant's files under `/ha/`) and
  fonts are not stamped.
- `scripts/architecture-model.mjs` ties `/architecture/` to khe-homelab: every
  service group has a part in the house (`serviceGroupParts`), and every layer
  of its `## Resilience` list, by its title, the answer that tells of it or
  `null` (`resilienceAnswers`). A group or a title that changes there fails
  the build here, which asks for a look at the page's words; no text is copied.
- The four pages share `copy.js`, `architecture.js` and the
  `architecture-page` body class; `body[data-page]` picks each one's title
  and description (`title` for the server page, `<page>PageTitle` for the
  others). `/architecture/` (server room; `DESIGN.md` "The server's room"): the
  room with its four answers, the house taken apart (`#estate`), the weak spots
  (`#uptime`) and a line to the decisions and agents pages (`#shipping`); the
  ids are older links' addresses.
  `/architecture/decisions/` (server room; `DESIGN.md` "The decisions"): every
  decision in force (Proposed, Accepted) once, as a question and its answer,
  `q<id>` and `a<id>` in `copy.js`. The five in `keyDecisions` in the model
  open the page under `#key-decisions`, each with `why<id>`, `price<id>`,
  `other<id>` and two stages from `decisions/pairs/`; the rest are rows under
  `#decisions`, by topic in `decisionClusters`. A new ADR fails the build here
  until it has a topic and its question and answer in both languages; one whose
  meaning changes does not, so reread its words then. Every stub
  (Superseded, Moved, Deprecated) is folded in a `<details>`; its page shows
  its status and the link onward and no article. An ADR page opens with the
  question and answer, then the decision's English text, the decisions it
  supersedes and relates to, and the previous and next one in its list;
  `repoDecisionDirs` in the model lists the public repos that keep
  their own decisions; the ADR pages' breadcrumb links it, and
  khe-homelab's landing nginx and edge fallback serve the bare directory
  (no redirect). `/agents/` (home room): the house
  of five rooms (`DESIGN.md` "The house"), then `#where` (estate ADR-027) and
  `#weak`. The numbers in its sentences are from khe-architecture's
  `metrics/agent-loop.json`, which the workspace agent refreshes weekly
  ([estate ADR-044](https://github.com/khelias/khe-architecture/blob/main/decisions/044-agent-loop-numbers-are-a-counts-only-snapshot-here.md)).
  The build throws on a snapshot with a missing or unknown key or a count
  that is not whole (`parseAgentLoop`) and fills each `data-metric` element;
  check fails on an empty one. A sentence with a number is split around it in
  `copy.js`, since the page's script writes its strings again.
- `scripts/agents-pages.mjs` renders `/agents/` and, behind its strip,
  `/agents/inside/` (home room; `DESIGN.md` "The layers"). The checks' counts
  are the snapshot's; the skills' sessions and the "before" counts are counted
  by hand and stand there beside their dates, which change with them (estate
  ADR-044 point 6). The file excerpts
  in its `index.html` are shortened copies of khe-workspace's files: when one
  of those changes, compare them.
- The server's room: an inline script turns the four headings into buttons and
  lays a film or a picture over the resting picture. An answer without a `film`
  in its `TRIES` shows its picture alone, so a film is added by rendering it
  (`film/README.md`) and naming it there, whole, for the stamper. `stays` says
  that the film ends in the answer's picture, not back at rest. Check wants
  every answer's picture in both shapes, and no file in
  `src/landing/architecture/server/` that the page does not name. The house has a film and a first picture per theme and shape, laid over its
  open picture until it has come apart; any trouble shows the open picture. The names on
  it lie at the points in `film/names-*.json`, which its render writes.
- A room on `/agents/` is a still, with a film over it that plays once. An
  inline script puts the film's first picture up before first paint, loads
  the film as the room nears and uncovers the still at the end or on any
  trouble. Each room has six files in `src/landing/agents/rooms/`: still,
  film and first picture, `wide` and `tall` (check). Their addresses stand
  whole in the markup, for the stamper.
- All text uses Familjen Grotesk (`DESIGN.md` "Typography"; the variable latin and
  latin-ext files and their `OFL.txt` come from `@khelias/ui`, and the build
  copies them to `/assets/fonts/`), mono labels the system mono stack. Check fails when the
  built `site-header.css` does not load both, or one was not built.
- This repo's own decisions are in `docs/decisions/`, in the estate ADRs'
  heading and status pattern.
- ADRs render through `scripts/markdown.mjs`, which throws with file and line
  on anything outside its subset (tables, fences, quotes, raw HTML, images,
  deeper nesting, relative links other than `NNN-slug.md`). Extend the
  renderer and its fixtures in `check.mjs` together.
- Every copy key used on the architecture pages lives in `copy.js`, in both
  languages, except the header's; the build fills each language's page from
  its own.
- Touch: `:hover` rules sit inside `@media (hover: hover) and (pointer: fine)`
  so they do not stick after a tap; the press state is `:active` (a row
  mirrors its hover state, plain links and summaries dim through a
  zero-specificity rule). iOS applies `:active` only because
  `createLocaleController` in `site-locale.js` adds a `touchstart` listener.
  Every page has `viewport-fit=cover`, so edge-hugging elements pad with
  `max(<gap>, env(safe-area-inset-*))`.
- The family tokens (`--paper`, `--ink`, `--muted`, the room accents and the
  rest in `DESIGN.md`) sit in `site-header.css` in three blocks: light on
  `:root`, dark under `prefers-color-scheme` on
  `:root:not([data-theme="light"])`, and again on `:root[data-theme="dark"]`;
  `:root[data-theme="light"]` sets only `color-scheme: light`. Check fails when `DESIGN.md`'s frontmatter colours differ from the light
  block or the two dark blocks differ. The pre-family tokens (`--bg`,
  `--text*`, `--border*`, `--card-bg`, `--accent*`, `--display-font`, `--serif`) are
  gone, and check fails when one comes back in a source file. The
  architecture pages' `--a-*` names alias the family tokens. `--a-accent` is the page's
  `--room`, and the accent ink and soft fill are mixed from the room's
  tokens, so `/agents/` (home room) shows no server teal.
- Every built page's `<html>` carries `data-room` (`home`, `server`,
  `trips`, `house`, `games`, `stories`, `workshop`; check), which sets `--room` (fills, dots) and
  `--room-text` (text, the `.ee`, focus). A landing box
  sets its own `data-room` for its hover and focus accent. `/ha/` and
  `/ha/demo/` get `data-room="house" data-theme="dark"`: the house view has
  no light theme yet, so their header stays dark (check).
- The landing opens with a film in which the KHE cube comes apart into its
  eight links (`DESIGN.md` "The opening"). The film (`src/landing/opening/`,
  one per shape and theme) lies over `end-wide.webp` or `end-tall.webp`, the
  page at rest; each link's place is a share of the stage, copied from
  `film/spots-*.json` into its `style`, so a render that moves the boxes
  changes both (check). The inline script names every film and poster as a
  whole string, for the stamper (check). Playing stops for a theme that
  really changed only: `theme.js` rewrites a stored choice as it loads. A
  server without Range (the edge fallback, Python's `http.server`) may leave
  Safari with the still. The scenes and the render commands are in
  [`film/`](film/README.md), which the build ignores.
- A new project on the landing past the eighth: render its box alone
  (`film/README.md`), save it as `src/landing/opening/box-<name>.webp`, and add
  after `.opening__stage` a `<ul class="opening__more">` whose `<li class="box">`
  holds the same link as the others, with the picture as an `<img>` in
  `.box__picture`. The film stays as it is.
- The landing and games pages, and their privacy pages, keep their copy in an
  inline `COPY` (the header and footer strings come from `site-locale.js`); check fails when a `data-i18n`, `data-i18n-html` or
  `data-i18n-aria` key of the source page is missing from its `et` or `en`.
- `src/landing/share/` holds the pictures that chats show for a shared link,
  one per box of the landing (`film/README.md`). `/ha/`, `/workshop/`,
  `/architecture/` and `/agents/` use theirs here; `stories`, `study`,
  `adventure` and `trips` are linked by the pages of khe-stories, khe-study,
  khe-ai-adventure and khe-trips. Chat apps keep a picture by its URL, so a
  changed one gets a new file name, there too; check wants all eight.
- The favicon is `@khelias/ui`'s `mark.svg`, which the build copies to the
  landing's `/logo.svg` (a bump of the package changes it); the share images
  (`og-image.svg`) hold a hand copy of the block, redrawn when the package's
  mark changes, and draw their text as paths, so `rsvg-convert
  -w 1200 -h 630` renders the PNGs without installed fonts.
- The Cloudflare Web Analytics tokens in the HTML are public beacon tokens,
  not secrets. The beacon loads only after the visitor consents in the
  banner, `src/shared/analytics-consent.js`, served on both origins at
  `/assets/analytics-consent.js`. /study and /adventure load it unstamped
  from the games root and keep no copy
  ([estate ADR-019](https://github.com/khelias/khe-architecture/blob/main/decisions/019-consent-banner-from-the-origin-root.md)),
  as do khe.ee/stories/ (khe-stories) and khe.ee/trips/ and khe.ee/r/
  (khe-trips) from the khe.ee root, where a change reaches them within the
  30-day browser cache
  ([estate ADR-019](https://github.com/khelias/khe-architecture/blob/main/decisions/019-consent-banner-from-the-origin-root.md) point 5),
  so renaming or moving it, or changing its `data-analytics-token` and
  `data-analytics-privacy-url` attributes, the `khe.analyticsConsent.v1`
  storage key, `window.kheAnalyticsConsent`, `[data-analytics-preferences]`
  or the pill's `.khe-analytics-consent` class, which khe-trips lifts above
  its phone tab bar and khe-study hangs at the top, breaks them; a breaking change goes to a new path. Its colours are its own
  `--khe-consent-*` values in both themes, which check holds equal to
  `site-header.css`, and it reads no page token, since the games define none.
  Its language is `<html lang>`, followed live, so a page keeps that attribute right.
- Demos ([estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md) point 11):
  `demo` on the marker adds the package's note under the page's name,
  `headerDemoNote<Room>` from `SITE_HEADER_COPY`; `/ha/`
  and `/ha/demo/` have it and no other page (check). The menu's link to the real site
  ([khe-ui ADR-006](https://github.com/khelias/khe-ui/blob/main/docs/decisions/006-the-demo-line-links-the-real-site.md))
  has the package's words and the room's `DEMO_LINKS` address from
  `scripts/site-header.mjs`, which throws on a demo room without one; check
  holds both to its one link. No page here is a product page, so none
  has the view script or the footer's KHE.ee link (check).
- `khe.ee/stories/` is Unejänku, built by khe-stories with the stories from
  khe-bunny-tales, which deploys it; khe-homelab's landing serves it from
  its own mount ([estate ADR-031](https://github.com/khelias/khe-architecture/blob/main/decisions/031-stories-public-app-private-stories-audio-outside-git.md)). This repo keeps the landing's row and
  link to it, its sitemap entry, the `stories` room tokens in `DESIGN.md`,
  and the privacy page's lines on its storage, offline cache and AI voice.
