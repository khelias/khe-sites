---
version: alpha
name: KHE family
description: One family across the KHE sites and apps; shared chrome on one ground, one accent per room.
colors:
  paper: "#f6f6f2"
  surface: "#ffffff"
  sunken: "#eaeae4"
  ink: "#111315"
  ink-2: "#3b3f42"
  muted: "#666b6e"
  rule: "#e2e2db"
  rule-strong: "#c6c6bd"
  code-bg: "#e9e9e1"
  chip: "#ecece5"
  obsidian: "#121416"
  obsidian-2: "#1c1f23"
  obsidian-ink: "#f3f3ee"
  obsidian-muted: "#9da3a8"
  obsidian-rule: "#2c3136"
  home: "#d12839"
  server: "#1f685c"
  trips: "#b55231"
  trips-text: "#93411f"
  stories: "#9e2f69"
  workshop: "#586914"
  house: "#1d5ca3"
  house-ground: "#e4eaee"
  games: "#8a5b12"
  adventure: "#9a6420"
  study: "#2f6b3a"
  primary: "#111315"
typography:
  display:
    fontFamily: Familjen Grotesk
    fontSize: clamp(2rem, 4.6vw, 3.375rem)
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: -0.025em
  title:
    fontFamily: Familjen Grotesk
    fontSize: 34px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.02em
  heading:
    fontFamily: Familjen Grotesk
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
  context:
    fontFamily: Familjen Grotesk
    fontSize: 17px
    fontWeight: 500
  header-title:
    fontFamily: Familjen Grotesk
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.25
  lead:
    fontFamily: Familjen Grotesk
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Familjen Grotesk
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: Familjen Grotesk
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  control:
    fontFamily: Familjen Grotesk
    fontSize: 12px
    fontWeight: 600
  label:
    fontFamily: Familjen Grotesk
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  fact:
    fontFamily: ui-monospace
    fontSize: 11px
    fontWeight: 500
rounded:
  focus: 4px
  control: 8px
  picture: 12px
  full: 999px
spacing:
  content: 1080px
  gutter: max(16px, env(safe-area-inset-*))
components:
  mark:
    textColor: "{colors.ink}"
    backgroundColor: "{colors.home}"
  language-switcher:
    backgroundColor: "{colors.chip}"
    rounded: "{rounded.full}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
---

# KHE family

## Overview

The KHE sites and apps are one family of rooms
([estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md)).
They share one ground, one ink
and one type in the chrome (the header, the mark, the language switcher, the
page ground and the type of the page chrome) and in the surfaces, controls,
dialogs, notifications, menus and lists. Each room
has one accent of its own, which the chrome shows in the `.ee` of the mark;
the mark's block is Home red in
every room. The family covers the workshop and the khe.ee pages: the landing, `/architecture/`, its decisions
page and the ADR pages, `/agents/` and `/agents/inside/`, `/workshop/`, the games hub, the privacy
and 404 pages and the `/ha/` page around the demo window. An app may draw its own look, its content only or its
header too, and says so in its own repo; which do is in
[estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md)
points 9 to 17. The ground, ink and obsidian are the "Nordic contrast"
values chosen on 2026-11-23: a pale stone ground with a dark showcase band.

This file is the one source of the family values. Other repos keep only their
own room in their design docs and cite this one. The tokens live in
`src/shared/site-header.css`; `scripts/check.mjs` fails when the frontmatter
differs from its light `:root` block, or when the system-dark block differs
from the `:root[data-theme="dark"]` block. `@khelias/ui` carries the header's
and footer's values and the typeface as its defaults,
so every app gets them from one package; the check fails when a light or dark
colour of the package differs from the Colors table below.

## Rooms

| Room | Where | Accent | Text accent |
|---|---|---|---|
| Home | khe.ee landing, its privacy page, khe.ee/agents and the page behind it | `home` | `home` |
| Server | khe.ee/architecture, its decisions page and the ADR pages | `server` | `server` |
| Trips | khe.ee/trips, khe.ee/r/..., trips.khe.ee | `trips` | `trips-text` |
| Stories | khe.ee/stories, stories.khe.ee (khe-stories) | `stories` | `stories` |
| Workshop | khe.ee/workshop | `workshop` | `workshop` |
| House | khe.ee/ha | `house` | `house` |
| Games | the games.khe.ee hub and its privacy page | `games` | `games` |

AI Seiklus (`adventure`) and Lallipall (`study`) live inside the Games room:
their colours underline their boxes on the hub, and `adventure` the `.ee` of its own
header. Lallipall has no KHE header (estate ADR-035 point 17).

`data-room` on `<html>` maps the room to two properties: `--room` for fills, `--room-text` for text, the `.ee` and the focus ring. Trips is the
one room whose two differ: `trips` passes AA as text only just (4.6:1 on
light `paper`), so its text keeps the darker `trips-text`.

## Colors

The frontmatter holds the light theme. Dark values live only in the CSS, and
the consent banner (`src/shared/analytics-consent.js`) carries its own copy of
the four it uses in both themes, so it renders on the game pages too. The
`obsidian` tokens are the showcase band's, used by the workshop's room
(khe-workshop) and, here, the gate's band and the file excerpts on
`/agents/inside/` ("The layers"): dark in both themes, so
`obsidian-ink` and `obsidian-muted` keep one value.

| Token | Light | Dark | Use |
|---|---|---|---|
| paper | #f6f6f2 | #0c0e0f | page ground, header ground (opaque) |
| surface | #ffffff | #15181a | inputs, the rooms menu, a card's picture well |
| sunken | #eaeae4 | #1d2124 | pressed row, filter buttons |
| ink | #111315 | #f1f2ee | names, titles, the KHE after the block, the landing's sentence |
| ink-2 | #3b3f42 | #c5c9c6 | running text |
| muted | #666b6e | #8b928f | labels, inactive language, on paper and surface |
| rule | #e2e2db | #252a2d | hairlines |
| rule-strong | #c6c6bd | #3d4448 | section rules, the rooms menu's edge |
| code-bg | #e9e9e1 | #202528 | inline code |
| chip | #ecece5 | #202528 | the header's filled buttons; `muted` on it is 4.55:1 and 4.87:1 |
| obsidian | #121416 | #14171a | the showcase band's ground |
| obsidian-2 | #1c1f23 | #1d2226 | a surface inside the band |
| obsidian-ink | #f3f3ee | #f3f3ee | titles on the band |
| obsidian-muted | #9da3a8 | #9da3a8 | labels and running text on the band |
| obsidian-rule | #2c3136 | #2a3036 | the band's edges in dark |
| home | #d12839 | #f65d65 | Home accent and text |
| server | #1f685c | #7ccbb9 | Server accent and text |
| trips | #b55231 | #ea946d | Trips fills and marks |
| trips-text | #93411f | #e8926a | Trips text, its `.ee` |
| stories | #9e2f69 | #f292c3 | Stories accent and text |
| workshop | #586914 | #bdd05e | Workshop accent and text |
| house | #1d5ca3 | #70c3ff | House accent and text |
| house-ground | #e4eaee | #070d1d | the house drawing's ground only |
| games | #8a5b12 | #e2b253 | Games hub accent and text |
| adventure | #9a6420 | #e5ad5e | AI Seiklus (dark only in the game) |
| study | #2f6b3a | #7cc28a | Lallipall on the hub |

`primary` in the frontmatter is `ink`: the family's one filled button is ink
on paper, so no tool invents a primary hue.

Contrast (WCAG AA, 4.5:1 for text), measured on 2026-11-23 for the Nordic
contrast values: `ink`, `ink-2`, `muted` and every text accent pass on `paper`
and `surface` in both themes (`muted` 5.0:1 on light paper, 5.6:1 on dark
surface); `obsidian-ink` and `obsidian-muted` pass on `obsidian` and
`obsidian-2` in both themes (`obsidian-muted` 6.3:1 at worst). No value needed
adjusting. Page text never sits on the band: the band sets its own text tokens.
`trips-text` was measured again against the new ground and kept (6.4:1 light,
8.1:1 dark); `house-ground` keeps its old offset from `paper` per channel,
which moved it to `#e4eaee` and `#070d1d`. `muted` on light `sunken` is 4.47:1, under AA, so
`sunken` carries controls, not muted text. Every room accent
passes as text on `paper` and `surface` in both themes (`trips` and
`adventure` 4.6:1 light at worst).

## Themes

Every room has a light and a dark theme following `prefers-color-scheme`:
light on `:root`, dark under `@media (prefers-color-scheme: dark)` on
`:root:not([data-theme="light"])` and again on `:root[data-theme="dark"]`. A
room may commit its content to one theme when the subject asks for it, and
its header then takes that theme through `data-theme` on `<html>`: `/ha/` is
dark until the 3D house view has a light theme, AI Seiklus is dark by design.
A room that offers both themes may let the visitor override the system
setting, and then does it with the shared header's toggle from
`@khelias/ui`, next to the language switcher: khe.ee, KHE Games and Trips do
([estate ADR-014](https://github.com/khelias/khe-architecture/blob/main/decisions/014-shared-ui-packages.md) points 6-7).
The choice is `data-theme` on `<html>`, set before first paint and stored per
site. Each page carries two `theme-color` metas, `paper` light and dark.

## Footer

Every room with a footer uses `@khelias/ui`'s: the page's own code on GitHub, or the
profile on a page without it, and LinkedIn with their marks, Privacy as text, then the room's lines, ending with "Töötab
koduserveris Eestis" / "Runs on a home server in Estonia" in the page's language. Its
text is `muted`, `ink` on hover, the focus ring the room's text accent;
each room places it on its own page. Below 768px the code link is a `chip` pill on a row of
its own, since the header has no room for it there. Trips has the pill alone, on the demo's shelf.

## The accent rule

The room's accent appears in the shared chrome only in the `.ee` of the mark,
in `--room-text`. The block before it is the family's, Home red in every room.
The page's logo and the menu's boxes keep their own colours; everything else in
the header, the menu's button, the names and the switcher, is ink and muted.

## The header

The KHE.ee mark leads to the khe.ee front page from every page that has it. After it,
on every page but the khe.ee landing, a chevron opens the menu, and then come
the page's logo and its name ("⌄ [logo] Riiul"), the same on every page and at
every width; a room's inner pages keep the room's name, and their own is their
heading. The privacy and 404 pages of khe.ee belong to no app and show the chevron
alone. The menu is the landing's boxes, three to a row, each with its app's
logo in the corner, and the KHE cube to the landing; the current one is outlined in
ink. The boxes are pictures cut from the landing's opening, so they are made again
when the landing's boxes change; one whose thing is still to come hangs the same board as there. The menu, its names, addresses, pictures and logos
come from `@khelias/ui`, so every page has the same one
([estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md)).
A demo says what is made up in two or three muted words under its name, and its
menu ends in the family's link to the real site
([estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md) point 11).
Unejänku has neither: its note is under its list of stories (point 12).

A page links its own code on GitHub in one place of the header: from 768px a `chip`
pill with GitHub's mark before the theme toggle, below that the menu's last row but the
family's link. The services page has a button of its own under the header instead. On
the landing the pill stands by the portrait and leads to the profile; it is the mark
alone where the words do not fit.

## Application shell and state colour

On the khe.ee pages, the games hub and in the workshop, everything around a page's
content uses the values and rules in this file
([estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md) point 1): the page
ground, the type, the surfaces, the controls, dialogs, notifications, menus
and lists. Canvases, maps and drawings keep their own look. An app that has drawn
its own look (point 5) follows its own repo's design docs, and this file for what
it has not claimed. State colour is meaning, not an
accent: on and off, ok, warning, fault, a map state, right or wrong. A room
may use several, each naming a state, at 3:1 for marks and 4.5:1 for text in
both themes. Shared state tokens are a follow-up, once two rooms need the
same ones.

## Typography

One typeface, Familjen Grotesk, for everything in the shell; the system
mono stack for facts: dates, numbers, times and codes. The stack is
`'Familjen Grotesk', system-ui, sans-serif` everywhere.

Why (2026-11-20): the shells used Source Serif 4 over Inter, the look of the
AI assistants' own sites, and the first person shown khe.ee read it as made
with AI. The system font in place of Inter changed nothing visible on Apple
devices (tried 2026-11-17), and system type with a reading serif suits a
story, not a shell. Familjen was chosen over Schibsted Grotesk and Hanken
Grotesk from renders of the landing at desktop and phone width.

- `display` 500, clamp(2rem, 4.6vw, 3.375rem) / 1.06, -0.025em: the games hub
  title and the landing's one sentence, each at its own size; the landing's
  scales with its stage, 22px to 40px, beside the portrait, name and role in
  `context` and `small`, and under them on a phone
- `title` 500 34px, -0.02em; `heading` 500 22px
- `context` 500 17px: a page's context name, such as the landing's name
- `header-title` 500 20px / 1.25, 22px from 1024px and 18px at 520px and
  below: the page's name in the header (see the mark)
- `lead` 400 19px, `body` 400 16px / 1.6, `small` 400 14px
- `control` 600 12px
- `label` 500 13px / 1.4, sentence case, no tracking and no dot: the
  kicker above a title, a list's heading; `muted`, or the room's text accent
  on a page's own kicker
- `fact` mono 500 11px, no capitals or tracking: a date, a number, a code

The variable files (weight 400 to 700, latin and latin-ext, from the
Fontsource build of Google Fonts' release) and their OFL text ship in
`@khelias/ui` as `font.css`; each app serves them itself, and none loads the font from a third-party host; khe-sites' pages
preload the latin one. An app with its own look has its own type (estate ADR-035
point 5): the adventure game's stage its serif, the trips atlas its system
serif. Unejänku sets its own type ([estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md) point 10):
the system font, and `ui-serif` (New York on Apple) for the story, with
its own serif as the fallback.

## Layout

Content is one column, `width: min(1080px, 100%)`, with a gutter of
`max(16px, env(safe-area-inset-*))`; the header's inner row has the same
width, on every page. Only the server's room on `/architecture/` leaves it,
edge to edge up to 1500px ("The server's room"), and `/ha/`, whose demo window
is the screen less 40px a side (24px below 1100px) and fills the height under
the header, which names it, so the dashboard keeps its widest layout; below
736px the window runs edge to edge. The landing's boxes and sentence start and
end with the header's row ("The opening"); the house on `/agents/` stands
10px outside the column a side ("The house"), and the gate's band on
`/agents/inside/` fills the window's width with its text in the column. The header height is
`@khelias/ui`'s own (4.25rem + 1px, 5rem + 1px from 1024px, plus the top
safe-area inset). No page scrolls sideways at 320px.

Grids are equal: two columns, `repeat(2, minmax(0, 1fr))`, one column at
760px and below. No asymmetric splits and no rows that mix two and three
items. The exceptions are the landing's boxes, the ADR page's rail (below) and
the workshop's cabinet, the landing's red box with five, three or two parts on
a shelf by the window's width, and `/agents/inside/`, whose five layers stand
side by side and whose rows give the words more room than the bars, and the
server page's table of what is public, whose first column is the narrower.

### The lit world

The rendered pictures of khe.ee, the landing's boxes, the rooms on `/agents/`,
the home server's page, the shelf of its programs and the decisions' stages,
are one world: a toy theatre, modelled in Blender
with the helpers in `film/kit.py`. A new picture starts from the nearest scene
in `film/`. An app with a look of its own keeps that ([estate
ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md)).

**What stands in it.** A small stage with walls, floor and an open front. On
it one idea, read at a glance at 180px: a subject with a companion or two, or
a few things that say it together, as the printer, the egg and the puzzle do.
Things are toys and models of real ones: simple solid shapes, true in their
parts, a little too thick. The KHE cube, its red box or, in a room without
either, one red thing ties each scene to the family. No people, but Lallipall
in his own box; a hand is a
robot arm. Never the real house, server or family, never a screenshot, no logo
of others: the house is the demo house, the parts in the workshop are
published ones.

**Colour.** One hue fills the walls, deep or pale, never grey, and a row of
scenes never repeats it; a sky is a `gradient()` on the back wall, not a
photo. Taken on the landing: dusk violet, ivory, night blue and sky above;
dark teal, ivory, green and violet below. The things on the stage start from
the toy box: Home red `#d12839`, teal `#2aa6a0`, yellow `#f2b632`, blue
`#2d62b8`, ivory `#efece4`, charcoal `#2b2e33`. Orange, green and purple tell
many small things apart; wood, plants and food keep their own colour.

**Materials.** Walls, paper and grass are matte (roughness 0.8 or more),
things are painted and lacquered (0.3 to 0.45 with a coat), wood lies between
(0.5 to 0.6). A floor is as its place would be, matte or glossy. A thing's
edges are rounded by a bevel that catches the light. Grain, where wood or
grass needs it, is a faint bump; only the demo house brings picture textures.

**Light.** A large soft lamp from the upper front, in the middle or left of
it, lights the stage. Its tint is near white, or leans to the scene's hue:
blue at night, orange by a desk lamp. A weaker one opens the shadows; in the
boxes it has another tint. The sky around stays near dark, so the corners fall
off. A light in the scene, if it has one, is a `glow()` with a small lamp
beside it, and may take over. `film.py` lights the boxes from outside too; a
world adds only its own lamps. The view is `cycles()`'s, AgX.

**Camera.** It looks in from the front, level or a little from above, and is
the same for every box and every `/agents/` room, set by the runner and not
the scene. Everything is sharp.

**Words.** None in the picture, except letters that are things: the cube's K,
H and E, letter and number blocks, a clock's face. Names and text are HTML, so
one picture serves both languages: under a box or the server's room, on
`/agents/` over the wall left empty, beside the scene or above it.

**Movement.** A box wakes with its lights; then one thing happens once, eased
with `ss()` or `out()`, in about 3 to 5 seconds, and it ends in a still that
the page also shows without the film. Small life may go on beside it, such as
blinking diodes. The camera stands still, save in the landing's opening. No
loop, no sound.

**Shapes and weight.** A room is composed twice, wide and tall, not cropped; a
box is square. A still is a WebP of at most 170 KB, a film under 300 KB, the
landing's opening 720 KB. The server page's house taken apart is the one
exception: seen from outside, without perspective, on a pale ground, with the
names beside its parts.

### The opening

The landing is one stage: the KHE cube, eight small cubes, comes apart into
eight open boxes, a small rendered world per project, and the boxes are the
page's links. The order starts with what a stranger can use at once: Lallipall,
the workshop, the stories and the snow globe, then Taskukodu, AI Seiklus and the
two demos, house and trips. The server and the agents, how it is all made, stand
in the row under the stage. The statement and the name sit above them
on the ground, with no band and no card around anything.

The stage keeps the film's shape: 1440 by 820 with four boxes in a row, as wide
as the header's row from the first box to the last, and smaller in a window too
low for all eight, and from 720px down 390 by 1040 with two in
a row, which scrolls. A box is a picture, its app's logo and its room's name as
the menu has it (check), and a short line on what is inside, each on one line;
the logo stands before the name, as in the header, never on the picture. Where the
browser enlarges text past the room under a box, the name stands alone. The name
underlines in the room's accent on hover. The boxes look the same in both themes; only the
ground behind them changes.

A box past the eighth has its own still in a row under the stage and is
not in the film; it shows its top, as the row above does. From twelve on
the film is made again with all of them, or they are grouped. One whose
thing is still to come, though its page is up, shows the thing itself behind a
hanging board that says "Varsti".

### The house

`/agents/` is a red house cut open, five rooms tall, and the rooms tell how a
change is made: the drawing of what is wanted, the plan, the building, the
check and the finished KHE cube. A room keeps its picture's shape, tall from
720px down, and grows when its text needs more. The walls keep their colours in
both themes, each with a text colour of its own.

A room has a title and one short paragraph, no step number, icon or legend.
The numbers stand inside the sentences, from the agent loop's snapshot, and
each sentence stays true at any count. The process is shown in general, never
as one task's story.

### The layers

`/agents/inside/` is the closer look behind the house, flat and drawn in code.
Its one motif is five layers a change passes, from what guides the agent to
what checks it: five hatches in the ink, from sparse dots to solid, with the
change as a line in the room's accent through them. The strip under the house on
`/agents/` is the same drawing and the link here.

The accent is data on this page: a change's line and the length of a bar, each
bar with its count under it. A section shows its point; the file excerpts and
the tables behind it fold under one line each. Real files stand as excerpts on obsidian, cut with
`[...]`, the lines the notes speak of underlined. The gate is the page's one
dark band. The page says how the work is set up; the weak spots stay on
`/agents/`.

### The server's room

`/architecture/` opens with a room the visitor can break: a window with a
cloud outside, the server on a table, and a cord from it to each of the
landing's eight boxes on the wall. Four plain buttons under it open a page,
crash an app, freeze the server or cut the power. The picture changes, or a
film plays, and one short answer says what happens; pressing the same button
again shows it again. The room keeps its colours in both themes and its
corners are 12px from 1500px up, where the page shows beside it. In the tall
shape, from 720px down, the server stands over the boxes and the buttons are
two by two.

Under it the house comes apart once, when the visitor reaches it, into one
floor for each place the server depends on: the cloud, the server, the two
disks. The names show when it is open. A name stands at its thing,
on a short line where it is lifted clear of a neighbour, and is HTML, as is
everything else said there. Then a table says what is public and what is
private, a row for each of the landing's boxes with its picture beside its
name; from 720px down a row's words stack beside the picture. The weak spots
follow, in words.

### The shelf

`/architecture/services/` helps a visitor choose what to run at home: a shelf
with a thing for each of six needs, its name under it a link down the page,
then six programs that keep those running. A program is its thing alone on the
same wall, the need in the muted ink over the name in the ink, what it is, why
this one, what else there is and what to reckon with, and two links: our setup,
with GitHub's mark, and the program's site. The second six are smaller, two
side by side. The one filled button leads to our setup on GitHub.

The programs' own logos are not in the pictures ("The lit world"): each is
HTML in the thing's lower right corner, as its owner drew it, on a white tile
in both themes and smaller than the thing. A tile is left out where the owner
wants no container (Home Assistant), and the logo where its owner's terms do
not clearly allow it; `LICENSE-CONTENT` says which and why.

### The decisions

A decision is a question in the muted ink and its answer right under it in the
ink, at the same size: as a heading, as a row and as an ADR page's title. The
five largest have two small stages side by side, on a phone too: what was
chosen on the left, with why and at what price under it, and the other way on
the right. The two share a hue and tell one story in things ("The lit
world"); their ground is transparent, so one picture serves both themes. The
rest are rows by topic, question left and answer right, stacked on a phone, with
no search. The decisions not in force any more fold under one line with their
count.

An ADR page is one column of prose (46rem) under its question, answer and, for
the five, their stages: the English title, its number, status, date and source
on one line, the text, then the decisions it supersedes and relates to and the
previous and next one, each named by its question. Numbered points keep their
source number in a gutter of their own, set with `position: relative` and
`padding-left` on the item.

## Shapes

- 4px: the focus ring's corner
- 8px: the mark, controls and anything pressable
- 12px: pictures
- 999px: the language switcher, the consent pill and their buttons

## Elevation & Depth

Flat. The header is opaque `paper` with no rule under it, no blur and no
shadow, so its contrast never depends on what scrolls under it. Sections and
rows are separated by space and a `rule` or `rule-strong` hairline; depth
comes from the rendered light of the landing's boxes, the server's room and
the rooms on `/agents/`, not from shadow.
The exceptions float over the page on `surface` with a `rule-strong` edge
and a soft shadow: the rooms menu, and the consent banner, a pill at the
bottom centre with its question and two equal buttons.

## Motion and touch

Hover rules sit inside `@media (hover: hover) and (pointer: fine)`; the press
state is `:active`. Every hit area is at least 44px. The
package's own press scale has no reduced-motion rule yet (a khe-ui follow-up).

The landing's film is the one long movement: 6.4 seconds, silent, on a
visitor's first opening only; after that the boxes are there at once. Any tap,
scroll or key ends it, and until the names show the tap does nothing else. It
lies over the still it ends in, so with reduced motion, a data saver, no script,
or a network that keeps it waiting for 1.5 seconds in all, the page is simply
the still.

A room on `/agents/` moves once, for about four seconds, when most of it
shows, and then stays its still. Nothing waits for it: the page scrolls and
the text reads as usual. The same exceptions leave the still, and the films
load only as their rooms near.

In the server's room "someone opens a page" plays once by itself when most of
the room shows, but not on Back; the rest waits for a press. A film starts
from the resting picture, and a press fades back to it first (0.3 seconds).
With reduced motion, a data saver, no film, or none moving for 4 seconds, the
picture alone changes. Without script the four answers are read under the
resting room.

## Focus

A 2px outline in `--room-text`, offset 2 to 3px, 4px corner; the header's
focus colour is the same property.

## The mark

A red building block with K, H and E on its three faces (Home red `#d12839`
on top, two darker reds on the sides, letters in `#f6f6f2`), drawn once for
both themes, then `KHE` in Familjen Grotesk 700, ink, with `.ee` on the
baseline in `--room-text`, aligned flush with the content column. The drawing
is `@khelias/ui`'s `mark.svg`, which the build copies to `/logo.svg`, the
favicon. On a phone (520px and below) a room's header shows the block alone.
In the header the mark (38px, 44px from 1024px), menu button, logo and title, 44px
contrast-disc theme toggle and `0.75rem` language buttons keep `@khelias/ui`'s
sizes; the family `context`, `control` and `label` sizes apply to page content.

## Header values in the apps

The values are the defaults of `@khelias/ui`'s `--khe-header-*` properties, in
both themes. A room sets `suffix`, its text accent, and what its layout
needs, such as `max-width`, on `.site-header` (and a standalone
`.language-switcher`), never on `:root`, where it would not reach the header:

- `bg` paper, `blur` 0px, `border` transparent (no rule under the row), `text`
  ink, `text-muted` muted
- `font` the family stack (`title-font` follows it), `title-weight` 500,
  `focus` the room's text accent, `suffix` the room's text accent
- `switcher-radius` and `button-radius` 999px, `switcher-border`
  transparent, `switcher-bg` chip, the pressed button paper on ink with
  an ink edge; the theme toggle uses the switcher's chip and stays in ink on
  hover; `menu-divider` rule, the line above a demo's family link in the menu
- `menu-radius` 16px, `menu-bg` surface, `menu-border` rule-strong,
  `menu-current-bg` sunken, `menu-shadow` a soft `0 12px 32px` black at
  14%: the menu floats over the page, the one shadow in the chrome
- footer: `--khe-footer-border` rule over a split row (links start, lines
  end; stacked start on phone)

## Do's and Don'ts

- Do set a room's accent once, through `data-room`, and let `--room` and
  `--room-text` carry it.
- Do add a family colour here, in both themes in `site-header.css`, and, when
  the header or footer uses it, in `@khelias/ui`.
- Do measure text against the header's computed background.
- Don't colour anything in the chrome but the block, the `.ee`, the page's logo and the menu's boxes.
- Don't use a state colour as a room accent, or an accent to mean a state.
- Don't put a blur, a shadow or a translucent ground on the header bar.
- Don't restyle the package's `.site-header__*` parts; set its properties.

### Tells

The habits that make a page read as generated. `khe-design-lint` from
`@khelias/ui` counts the first group in every web app against a baseline that
only shrinks ([estate ADR-035](https://github.com/khelias/khe-architecture/blob/main/decisions/035-family-shell-and-design-check-with-its-exceptions.md) point 8);
a line may opt out with `design-lint-allow <rule>: <reason>`.

- Gradients, backdrop blur and blur filters.
- Shadows, other than the one floating layer (the rooms menu, a dialog, a
  menu) and a `0 0 0 Npx` ring.
- Radii above 12px, other than the 999px pill and a circle.
- Default palette colours (Tailwind's named scales and their hex values)
  instead of the family tokens.
- Capitals by CSS and tracking wider than 0.02em.
- Emoji in interface strings; content (a badge picture, a game's word list)
  may keep them.
- Em dashes in interface strings.

No check sees the rest; review for them:

- A centred hero with a pill badge above the title.
- Three icon feature cards in a row.
- A kicker on every row or section that repeats what its title already says.
- Invented numbers: a statistic nobody measured.
- Emoji used as icons.
- Exclamation copy ("Great job!") and capitalised praise.
- Glow: a coloured shadow or halo behind a control or a title.
- Gradient text.
