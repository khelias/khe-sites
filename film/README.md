# The films of khe.ee

The Blender scenes behind khe.ee's first six seconds, the pictures of its
shared links and the rooms on `/agents/`. Nothing here is deployed; the results
are in `src/landing/opening/`, `src/landing/share/` and
`src/landing/agents/rooms/`. `kit.py` holds the
helpers both share.

It runs on a Mac with Blender 5.3 (another place: `BLENDER`) and an Apple font,
beside checkouts of khe-house3d (the demo house) and khe-workshop (the printed
parts), or with `KHE_REPOS` naming their folder; the rooms need neither. The
scripts run with `python` need numpy, Pillow and imageio-ffmpeg:
`uv run --with numpy,pillow,imageio-ffmpeg python film/enc.py wide`.

## The opening

`worlds.py` models the eight boxes, `film.py` closes them into the KHE cube
and flies them to the page's grid.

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
boxes land, for the links' `style` in `src/landing/index.html`.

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
