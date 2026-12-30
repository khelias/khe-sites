"""The landing's boxes past the eighth, which are not in the film, each alone with its top showing as in the row above.
render.sh runs it: more:NAME OUT W H SAMPLES, where NAME is a world of worlds.py or later.py and OUT is a file under
film/out/ without its .png."""

import math
import os
import sys
import time

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import later
import worlds
from kit import *

A = sys.argv[sys.argv.index("--") + 1 :]
NAME, OUT = A[0].removeprefix("more:"), f"{OUT_DIR}/{A[1]}.png"
WX, HY, SPP = map(int, A[2:5])
build = getattr(later, NAME, None) or getattr(worlds, NAME, None)
if not build:
    raise SystemExit(f"Error: no world named {NAME} in worlds.py or later.py")
E = empty()
worlds.shell(E)
build(empty(E, (0, 0, -0.464)), -4.5)  # awake long ago
bake([0, 1, 2])
sc.frame_set(1)
lamp("AREA", None, (-3.6, -5.2, 5.6), 760, (1, 0.95, 0.90), 2.2, at=(0, 0, 0))
lamp("AREA", None, (5.2, -2.2, 1.6), 70, (0.80, 0.88, 1), 2.6, at=(0, 0, 0))
lamp("AREA", None, (-4.6, 3.8, 2.6), 360, (1, 0.55, 0.5), 2.4, at=(0, 0, 0))
lamp("AREA", None, (3.6, 4.2, 3.8), 360, (0.75, 0.82, 1), 2.4, at=(0, 0, 0))
surroundings("8f9bb0", 0.07)

# from a little above, its front kept square by the lens's shift, as the page sees the row above
FAR, UP, WIDE = 8, 1.28, 1.01
c = bpy.data.cameras.new("c")
c.sensor_fit, c.sensor_width = "HORIZONTAL", 36
c.lens = 36 * FAR / WIDE
c.shift_y = (-UP + (HY / WX - 1) * WIDE / 2) / WIDE
sc.camera = link(bpy.data.objects.new("c", c), None, (0, -0.496 - FAR, UP), (math.pi / 2, 0, 0))
cycles(SPP, WX, HY)
sc.render.film_transparent = True
sc.cycles.transparent_max_bounces = 32
t = time.time()
shoot(OUT)
print("FRAME", NAME, round(time.time() - t, 1), flush=True)
