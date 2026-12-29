"""The shelf on /architecture/services/, a thing for each program, and each thing alone.
render.sh runs it: shelf:NAME OUT W H SAMPLES, where NAME is wide or tall for the shelf or a program's id for its
thing, and OUT is a file under film/out/ without its .png."""

import math
import os
import random
import sys
import time

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

A = sys.argv[sys.argv.index("--") + 1 :]
NAME, OUT = A[0].removeprefix("shelf:"), f"{OUT_DIR}/{A[1]}.png"
W, H, SPP = map(int, A[2:5])
wide = NAME == "wide"
WOOD = mat("b9834f", 0.5, bump=0.2, scale=8, coat=0.15)
CREAM = mat("efe9dc", 0.5, coat=0.2)
RED = mat("d12839", 0.35, coat=0.45)
BRASS = mat("e8b23a", 0.35, 0.25, coat=0.4)
DARK = mat("2b2e33", 0.4, coat=0.3)
STEEL = mat("c3cbcc", 0.28, 1)
WHITE = mat("f3f1ea", 0.35, coat=0.4)
YEL = mat("f2b632", 0.38, coat=0.4)
TEAL = mat("2aa6a0", 0.38, coat=0.4)
BLUE = mat("2d62b8", 0.4, coat=0.35)
ORANGE = mat("e58a2e", 0.45, coat=0.3)
GREEN = mat("4f9a55", 0.45, coat=0.3)


def torus(m, R, r, loc, par, rot=(0, 0, 0), half=False):
    n, arc = 48, math.pi if half else 2 * math.pi
    pts = [(R * math.cos(arc * i / n), R * math.sin(arc * i / n), 0) for i in range(n + half)]
    o = tube(pts, r, m, par, loc, smooth=False)
    o.rotation_euler = rot
    o.data.splines[0].use_cyclic_u = not half
    return o


def camera_(p):
    e = group(p, 0.12)
    box(DARK, (0.74, 0.27, 0.46), (0, 0, 0.23), e, bevel=0.035)
    box(RED, (0.75, 0.275, 0.24), (0, 0, 0.215), e, bevel=0.012)
    box(DARK, (0.26, 0.22, 0.1), (0, 0, 0.49), e, bevel=0.03)
    cyl(STEEL, 0.045, 0.06, (0.27, 0, 0.485), e, bevel=0.01)
    cyl(CREAM, 0.185, 0.08, (0, -0.16, 0.225), e, LAY, n=72, bevel=0.012)
    cyl(DARK, 0.155, 0.16, (0, -0.2, 0.225), e, LAY, n=72, bevel=0.012)
    ball(mat("16324a", 0.08, coat=1), 0.115, (0, -0.265, 0.225), e, (1, 0.35, 1), n=48)
    box(WHITE, (0.12, 0.02, 0.065), (-0.26, -0.135, 0.4), e, bevel=0.008)
    # a print leaning behind it
    f = group((-0.36, 0.2, 0.0), (-0.16, 0, 0), e)
    box(WHITE, (0.5, 0.02, 0.6), (0, 0, 0.42), f, bevel=0.004)
    box(mat("8fc4e0", 0.6), (0.42, 0.01, 0.42), (0, -0.012, 0.46), f, bevel=0)
    cut([(-0.21, 0.25), (-0.21, 0.42), (-0.09, 0.55), (0.02, 0.43), (0.09, 0.49), (0.21, 0.36), (0.21, 0.25)], -0.02, GREEN, f, 0.004)
    cyl(YEL, 0.045, 0.01, (0.11, -0.02, 0.59), f, LAY)


def padlock(p):
    e = group(p, -0.12)
    box(YEL, (0.6, 0.26, 0.5), (0, 0, 0.25), e, bevel=0.06)
    tube([(-0.19, 0, 0.45), (-0.19, 0, 0.62)], 0.047, STEEL, e, smooth=False)
    tube([(0.19, 0, 0.45), (0.19, 0, 0.62)], 0.047, STEEL, e, smooth=False)
    torus(STEEL, 0.19, 0.047, (0, 0, 0.615), e, LAY, half=True)
    cyl(DARK, 0.062, 0.02, (0, -0.131, 0.3), e, LAY)
    box(DARK, (0.05, 0.02, 0.15), (0, -0.131, 0.21), e, bevel=0.004)
    k = group((0.47, -0.02, 0.4), (0.12, 1.42, 0.0), e)
    torus(RED, 0.075, 0.022, (0, 0, 0), k)
    tube([(0.09, 0, 0), (0.34, 0, 0)], 0.02, RED, k, smooth=False)
    for x in (0.26, 0.32):
        box(RED, (0.028, 0.08, 0.028), (x, -0.05, 0), k, bevel=0.004)


def papers(p):
    e = group(p, 0)
    for i, (m, h) in enumerate(((TEAL, 0.78), (BLUE, 0.78), (RED, 0.72))):
        x = -0.27 + 0.19 * i
        box(m, (0.175, 0.5, h), (x, 0, h / 2), e, bevel=0.012)
        box(WHITE, (0.1, 0.01, 0.24), (x, -0.252, h * 0.68), e, bevel=0.002)
        torus(STEEL, 0.03, 0.008, (x, -0.256, h * 0.2), e, LAY)
    r = random.Random(3)
    for i in range(11):
        box(
            mat(("fbf6e9", "efe9dc", "e6dcc6")[i % 3], 0.8),
            (0.34, 0.46, 0.02),
            (0.36 + r.uniform(-0.015, 0.015), -0.02, 0.011 + 0.022 * i),
            e,
            (0, 0, r.uniform(-0.09, 0.09)),
            bevel=0.002,
        )


def suitcase(p):
    e = group(p, -0.08)
    box(ORANGE, (0.8, 0.3, 0.56), (0, 0, 0.3), e, bevel=0.05)
    for x in (-0.24, 0.24):
        box(mat("8a4a1c", 0.6), (0.075, 0.31, 0.57), (x, 0, 0.3), e, bevel=0.012)
        box(BRASS, (0.1, 0.02, 0.07), (x, -0.16, 0.42), e, bevel=0.01)
    tube([(-0.13, 0, 0.57), (-0.12, 0, 0.68), (0.12, 0, 0.68), (0.13, 0, 0.57)], 0.025, mat("8a4a1c", 0.6), e)
    for x, z, m, r_ in ((0.02, 0.22, TEAL, 0.075), (-0.06, 0.4, WHITE, 0.06), (0.1, 0.38, RED, 0.05)):
        cyl(m, r_, 0.008, (x, -0.153, z), e, LAY, n=48)


def house(p):
    e = group(p, 0, size=0.62)
    wall, roof = mat("efe9dc", 0.7, bump=0.05), mat("c8433f", 0.55, bump=0.15, scale=20)
    w, h, d = 1.2, 0.72, 0.8
    box(wall, (w, d, h), (0, 0, h / 2), e, bevel=0.01)
    cut([(-w / 2, h), (0, h + 0.5), (w / 2, h)], -d / 2 + 0.05, wall, e, 0.05)
    s, L = math.atan2(0.5, w / 2), math.hypot(w / 2, 0.5) + 0.12
    for x in (-1, 1):
        box(roof, (L, d + 0.2, 0.07), (x * (w / 4 + 0.02), 0, h + 0.27), e, (0, x * s, 0), bevel=0.012)
    for x in (-0.36, 0.36):
        box(glow("ffd58a", 2.4), (0.26, 0.01, 0.26), (x, -d / 2 - 0.03, 0.42), e, bevel=0)
        for dx, dz, sx, sz in ((0, 0.15, 0.33, 0.04), (0, -0.15, 0.33, 0.04), (0.15, 0, 0.04, 0.3), (-0.15, 0, 0.04, 0.3), (0, 0, 0.025, 0.3)):
            box(CREAM, (sx, 0.03, sz), (x + dx, -d / 2 - 0.04, 0.42 + dz), e, bevel=0.004)
    box(BLUE, (0.26, 0.04, 0.5), (0, -d / 2 - 0.01, 0.25), e, bevel=0.01)
    ball(BRASS, 0.025, (0.08, -d / 2 - 0.05, 0.25), e)
    box(mat("a5524a", 0.8), (0.16, 0.16, 0.4), (0.33, 0.1, h + 0.43), e, bevel=0.01)


def megaphone(par, loc, turn, size):
    e = group(loc, turn, par, size)
    ax = (0, math.pi / 2, 0)
    cyl(RED, 0.09, 0.36, (0, 0, 0), e, (0, -math.pi / 2, 0), n=64)
    cyl(RED, 0.09, 0.34, (0.32, 0, 0), e, ax, r2=0.25, n=64)
    torus(WHITE, 0.25, 0.022, (0.49, 0, 0), e, ax)
    cyl(mat("7d1420", 0.6), 0.235, 0.012, (0.482, 0, 0), e, ax, n=64)
    cyl(WHITE, 0.1, 0.06, (-0.19, 0, 0), e, ax, bevel=0.01)
    tube([(-0.05, 0, -0.08), (-0.07, 0, -0.2), (0.0, 0, -0.24)], 0.028, DARK, e)


def bell(p):
    e = group(p)
    cyl(WOOD, 0.42, 0.07, (0, 0, 0.035), e, n=80, bevel=0.015)
    megaphone(e, (-0.09, 0, 0.36), (0, -0.12, -0.5), 0.72)
    cyl(DARK, 0.02, 0.2, (-0.06, 0.02, 0.15), e)
    g = bpy.data.materials.new("glass")
    g.use_nodes = True
    b = g.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.93, 0.98, 1, 1)
    b.inputs["Roughness"].default_value = 0.02
    b.inputs["Transmission Weight"].default_value = 1
    b.inputs["IOR"].default_value = 1.06
    b.inputs["Coat Weight"].default_value = 1
    b.inputs["Coat Roughness"].default_value = 0.03
    prof = [(0.37, 0.07), (0.37, 0.55)] + [(0.37 * math.cos(a), 0.55 + 0.33 * math.sin(a)) for a in [i * math.pi / 2 / 14 for i in range(1, 15)]]
    bm = bmesh.new()
    N = 96
    rings = []
    for r, z in prof[:-1]:
        rings.append([bm.verts.new((r * math.cos(2 * math.pi * i / N), r * math.sin(2 * math.pi * i / N), z)) for i in range(N)])
    top = bm.verts.new((0, 0, prof[-1][1]))
    for a, c in zip(rings, rings[1:]):
        for i in range(N):
            bm.faces.new((a[i], a[(i + 1) % N], c[(i + 1) % N], c[i]))
    for i in range(N):
        bm.faces.new((rings[-1][i], rings[-1][(i + 1) % N], top))
    o = fin(bm, g, "bell", e, (0, 0, 0), (0, 0, 0), smooth=True)
    s = o.modifiers.new("s", "SOLIDIFY")
    s.thickness = 0.012
    o.visible_shadow = False
    ball(BRASS, 0.045, (0, 0, 0.92), e)


# what keeps them running
def drawers(p):
    """one chest, a drawer for each machine"""
    e = group(p, 0.1)
    box(DARK, (0.72, 0.42, 0.8), (0, 0, 0.4), e, bevel=0.03)
    for i, (m, out_) in enumerate(((TEAL, 0.0), (YEL, 0.2), (RED, 0.0))):
        z = 0.15 + 0.25 * i
        box(m, (0.62, 0.4, 0.21), (0, -0.03 - out_, z), e, bevel=0.018)
        cyl(CREAM, 0.03, 0.05, (0, -0.25 - out_, z), e, LAY, bevel=0.008)
    box(mat("1c1f23", 0.7), (0.54, 0.16, 0.01), (0, -0.33, 0.506), e, bevel=0)


def signpost(p):
    e = group(p)
    cyl(WOOD, 0.24, 0.05, (0, 0, 0.025), e, n=64, bevel=0.012)
    cyl(CREAM, 0.035, 0.98, (0, 0, 0.5), e, bevel=0.01)
    ball(RED, 0.055, (0, 0, 1.0), e)
    for z, d, m, t in ((0.82, 1, BLUE, -0.12), (0.6, -1, YEL, 0.1), (0.38, 1, GREEN, -0.05)):
        a = group((0, -0.045, z), (0, 0, t), e)
        cut([(-0.16 * d, -0.085), (0.3 * d, -0.085), (0.42 * d, 0), (0.3 * d, 0.085), (-0.16 * d, 0.085)], 0, m, a, 0.022, 0.006)


def tunnel(p):
    """a hill, a way through it and a train coming out"""
    e = group(p)
    arc = lambda r, n=24: [(r * math.cos(math.pi * i / n), r * math.sin(math.pi * i / n)) for i in range(n + 1)]
    cut(arc(0.56), 0.12, GREEN, e, 0.16, 0.02)
    cut([(x, z * 1.05) for x, z in arc(0.36)], -0.06, CREAM, e, 0.03, 0.01)
    cut([(x, z * 1.05) for x, z in arc(0.27)], -0.1, mat("14171a", 0.9), e, 0.012, 0.002)
    t = group((0, -0.24, 0), 0, e)
    box(RED, (0.3, 0.3, 0.24), (0, 0, 0.17), t, bevel=0.04)
    box(mat("bfe3f2", 0.15, coat=1), (0.21, 0.02, 0.09), (0, -0.15, 0.22), t, bevel=0.01)
    for x in (-0.09, 0.09):
        cyl(glow("ffe2a0", 3), 0.026, 0.02, (x, -0.152, 0.115), t, LAY)
        cyl(DARK, 0.05, 0.04, (x, -0.13, 0.05), t, LAY, bevel=0.008)
    for x, z, h in ((-0.33, 0.44, 0.24), (0.37, 0.41, 0.2)):
        cyl(mat("2f6f3c", 0.6), 0.09, h, (x, 0.1, z + h / 2), e, r2=0.004)


def phone_home(p):
    """a phone with the way home on its screen"""
    e = group(p, 0.1)
    f = group((0, 0, 0.0), (-0.13, 0, 0), e)
    box(DARK, (0.46, 0.05, 0.9), (0, 0, 0.45), f, bevel=0.045)
    box(mat("2d62b8", 0.35), (0.4, 0.012, 0.8), (0, -0.024, 0.45), f, bevel=0.004)
    cut([(-0.11, 0.42), (-0.11, 0.56), (-0.15, 0.56), (0, 0.7), (0.15, 0.56), (0.11, 0.56), (0.11, 0.42)], -0.036, WHITE, f, 0.006)
    for i, z in enumerate((0.34, 0.27, 0.2, 0.13)):
        ball(YEL, 0.021, (0.03 * math.sin(i * 1.7), -0.04, z), f)


def alarm(p):
    c = clock(None, p, 0.12, gold=BRASS)
    c[0].scale = (1.28,) * 3


def magnifier(p):
    """a long paper of lines, one of them red under the glass"""
    e = group(p)
    f = group((-0.08, 0.06, 0), (-0.12, 0, 0), e)
    box(WHITE, (0.66, 0.03, 0.86), (0, 0, 0.43), f, bevel=0.006)
    r = random.Random(5)
    for i in range(8):
        w = r.uniform(0.28, 0.5)
        box(RED if i == 3 else mat("9aa3a8", 0.7), (w, 0.008, 0.034), (-0.26 + w / 2, -0.02, 0.75 - 0.092 * i), f, bevel=0)
    g = group((0.12, -0.2, 0.47), (0, 0.0, 0), e)
    torus(BLUE, 0.2, 0.032, (0, 0, 0), g, LAY)
    cyl(mat("dff1f7", 0.05, coat=1), 0.19, 0.008, (0, 0.012, 0), g, LAY, n=72).visible_camera = False
    tube([(0.15, 0, -0.15), (0.34, 0, -0.42)], 0.036, WOOD, g, smooth=False)


WALL = mat("35698c", 0.95, bump=0.1, scale=30)
box(WALL, (30, 0.1, 14), (0, 1.05, 5), None, bevel=0)
box(mat("a06c40", 0.42, bump=0.25, scale=6, coat=0.25), (30, 9, 0.1), (0, -3.4, -0.05), None, bevel=0)
box(CREAM, (30, 0.06, 0.2), (0, 0.98, 0.1), None, bevel=0.01)


def shelf(z, w):
    box(WOOD, (w, 0.86, 0.09), (0, 0.57, z - 0.045), None, bevel=0.012)
    for x in (-2.34, 2.34) if wide else (-0.6, 0.6):
        box(RED, (0.06, 0.6, 0.06), (x, 0.66, z - 0.12), None, bevel=0.01)
        box(RED, (0.06, 0.06, 0.4), (x, 0.96, z - 0.29), None, bevel=0.01)


ON_SHELF = {"immich": camera_, "vaultwarden": padlock, "paperless": papers, "trek": suitcase, "homeassistant": house, "adguard": bell}
ALONE = ON_SHELF | {"proxmox": drawers, "npm": signpost, "tunnel": tunnel, "tailscale": phone_home, "kuma": alarm, "grafana": magnifier}
if NAME not in ("wide", "tall", *ALONE):
    raise SystemExit(f"Error: nothing named {NAME}; there are wide, tall, {', '.join(ALONE)}")
if NAME in ALONE:  # one thing, with room for the program's logo in the lower right corner
    shelf(2.35, 30)
    ALONE[NAME]((0, 0.5, 2.35))
    look_from((0.05, -15, 2.9), (0.05, 0.3, 2.77), 1.44)
    key, fill = ((-2.4, -5.2, 6.2), 620, 2.6, (0, 0.5, 2.4)), ((4, -5, 3.2), (0, 0.5, 2.4))
elif wide:
    shelf(2.35, 7.2)
    for i, thing in enumerate(ON_SHELF.values()):
        thing(((i - 2.5) * 1.17, 0.5, 2.35))
    look_from((0, -15, 2.9), (0, 0.3, 2.62), 7.6)
    key, fill = ((-3.4, -5.2, 6.2), 620, 2.6, (0, 0.5, 2.5)), ((5, -5, 3.2), (0, 0.5, 1.5))
else:
    for r_ in range(2):
        z = 4.6 - 1.72 * r_
        shelf(z, 3.75)
        for i, thing in enumerate(list(ON_SHELF.values())[r_ * 3 : r_ * 3 + 3]):
            thing(((i - 1) * 1.2, 0.5, z))
    look_from((0, -16, 4.4), (0, 0.3, 4.02), 4.05)
    key, fill = ((-2.6, -5.6, 7.4), 640, 2.4, (0, 0.5, 4)), ((4, -5, 3.4), (0, 0.5, 2.2))
lamp("AREA", None, *key[:2], (1, 0.95, 0.88), key[2], at=key[3]).visible_glossy = False
lamp("AREA", None, fill[0], 170, (0.82, 0.9, 1), 3, at=fill[1]).visible_glossy = False
surroundings("a8b4c0", 0.16)
cycles(SPP, W, H)
t = time.time()
shoot(OUT)
print("FRAME", NAME, round(time.time() - t, 1), flush=True)
