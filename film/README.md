# The films of khe.ee

The Blender scenes behind khe.ee's first six seconds, the pictures of its
shared links, the rooms on `/agents/`, the server's room on
`/architecture/`, the stages on `/architecture/decisions/` and the shelf on
`/architecture/services/`. Nothing here is deployed; the results are in
`src/landing/opening/`, `src/landing/share/`, `src/landing/agents/rooms/`,
`src/landing/architecture/server/`, `src/landing/architecture/decisions/pairs/`
and `src/landing/architecture/services/`. `kit.py` holds the helpers they share.

It runs on a Mac with Blender 5.3 (another place: `BLENDER`) and an Apple font,
beside checkouts of khe-house3d (the demo house) and khe-workshop (the printed
parts), or with `KHE_REPOS` naming their folder; the rooms need neither. The
scripts run with `python` need numpy, Pillow and imageio-ffmpeg:
`uv run --with numpy,pillow,imageio-ffmpeg python film/enc.py wide`.

## The opening

`worlds.py` models the first eight worlds and `later.py` those that came after them.
`film.py` takes the page's eight, in its order (`LANDING`), closes them into the KHE cube
and flies them to the page's grid.

Two of them need a model from another repo beside this one: Lallipall, whose face stays out of
this one's git, and Taskukodu's house, from the parts that khe-makett, a private repo, builds.

    (cd ../khe-study && node art/him.mjs "$OLDPWD/film/out/him" none)

### A look at one box

    film/house.sh                                        # once, the demo house
    film/render.sh world:trips solo/trips- 800 800 64 190 190 1

### The whole film

    film/render.sh wide wide/ 1440 820 30 0 190 1
    film/render.sh tall tall/ 660 1760 30 0 190 1
    film/render.sh wide big/wide- 2880 1640 64 190 190 2
    film/render.sh tall big/tall- 1170 3120 64 190 190 2

    python film/edge.py 'film/out/wide/*.png' 'film/out/tall/*.png'
    python film/enc.py wide && python film/enc.py tall
    python film/stills.py film/out/big/wide-0190.png film/out/big/tall-0190.png

These are long runs. A frame that exists is skipped, so a stopped render goes on where it was, and a
changed scene needs its frames in `film/out/` deleted first. The frames of
the flight are rendered as four moments each, which `enc.py` averages into
motion blur. Each run writes `spots-wide.json` or `spots-tall.json`: where the
boxes land, for the links' `style` in `src/landing/index.html`, and prints where the
board of Taskukodu's sign lies, for `.box__sign` in `site.css`.

### The boxes past the eighth

`more.py` renders any world alone and with its top showing.

    film/render.sh more:server more/server 760 840 160
    film/render.sh more:agents more/agents 760 840 160
    python film/enc_stills.py                                   # every render to its picture

### The boxes on the games hub

    film/render.sh more:lallipall games/study 760 840 160
    film/render.sh more:adventure games/adventure 760 840 160
    python film/enc_stills.py

### The pictures of shared links

The inside of a box, without its red edge, for the pages the box leads to:

    film/render.sh share:trips share/trips- 1200 630 128 190 190 1
    python film/share.py film/out/share/trips-0190.png

## The rooms on /agents/

`rooms.py` models the five rooms, `direction`, `plan`, `build`, `check` and
`live`, each in a wide shape with the scene on the right and a tall one with
the scene below. A room's last frame is its still, rendered again larger.

    film/render.sh room:check look/check- 720 308 16 0 999 25    # a look

    film/render.sh room:check rooms/check-wide/ 1440 616 32 0 999 1
    film/render.sh room:check rooms/check-tall/ 780 960 32 0 999 1
    film/render.sh room:check rooms/big/check-wide- 2160 924 96 999 999 1
    film/render.sh room:check rooms/big/check-tall- 1170 1440 96 999 999 1

    python film/enc_rooms.py check

A new wall colour changes
`--wall` in `site.css` too, which shows until the picture is there.

## The server's room on /architecture/

`server.py` models the room, whose four films `open`, `app`, `hang` and `power`
start from the same picture, and the `house` that comes apart. It has the eight
boxes of `worlds.py`, so it needs the demo house too (`film/house.sh`). An
answer's picture is its film's last frame, or for `app` and `hang`, which end
as they began, one from the middle.

    film/render.sh server:power look/power- 576 310 16 0 999 10    # a look

    film/render.sh server:open server/big/rest-wide- 2160 1161 72 0 0 1
    film/render.sh server:open server/big/open-wide- 2160 1161 72 999 999 1
    film/render.sh server:app server/big/app-wide- 2160 1161 72 36 36 1
    film/render.sh server:hang server/big/hang-wide- 2160 1161 72 50 50 1
    film/render.sh server:power server/big/power-wide- 2160 1161 72 999 999 1
    film/render.sh server:house server/big/house-wide- 2160 1719 72 999 999 1

    film/render.sh server:power server/power-wide/ 1440 774 40 0 999 1
    film/render.sh server:house server/house-wide/ 1440 1146 48 0 999 1

The tall ones are 1170 by 1752 and 780 by 1168, the house 1170 by 2970 and 780
by 1980.

    python film/enc_server.py rest open app hang power house    # the pictures
    python film/enc_server.py film:power                        # and a film

The house's render writes `names-wide.json` and `names-tall.json`, where its
parts' names go on the page.

## The stages on /architecture/decisions/

`pairs.py` models two stages for each of the five largest decisions, `door`, `one`,
`build`, `repos` and `press`: `-a` is what was chosen, `-b` the other way. About five
seconds each at this size.

    film/render.sh pair:door-a pair/door-a 1040 758 96
    python film/enc_stills.py                                   # every render to its picture

## The shelf on /architecture/services/

`shelf.py` models a thing for each program: six stand on the shelf, `wide` and
`tall`, and all twelve alone, by the program's id in
`scripts/architecture-model.mjs`. A few seconds each. The names' places under the
things are `.shelf` in `site.css`.

    film/render.sh shelf:wide shelf/shelf-wide 2160 780 96
    film/render.sh shelf:tall shelf/shelf-tall 1170 1100 96
    film/render.sh shelf:immich shelf/immich 416 416 96
    python film/enc_stills.py                                   # every render to its picture

## The year in a globe

`film/2026/` builds `src/landing/2026/globe.js` from khe-kuul's engine at the commit `build.sh` names, changed by
`globe.patch` (the seasons, the ten rooms) and opened by `globe.ts`:

    film/2026/build.sh ../khe-kuul

It takes khe-kuul's installed dependencies. The rooms' pictures in `rooms/` are cut from `end-wide.webp` and the boxes
`box-server.webp` and `box-agents.webp` in `src/landing/opening/`, and so are those beside the page.

`waits.webp` stands on the page until the globe is drawn. It is the frame that the opening move begins with, so make it
again when the globe or that move changes, with the built site served. The house on the front page's band
(`src/landing/opening/year.webp`) is cut from the same frame:

    node film/2026/still.mjs ../khe-kuul http://127.0.0.1:8000
