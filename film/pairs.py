"""The five largest decisions on /architecture/decisions/, two small stages each.
render.sh runs it: pair:NAME OUT W H SAMPLES, where NAME is door, one, build, repos or press with -a for what was
chosen or -b for the other way, and OUT is a file under film/out/ without its .png. The ground is transparent."""

import math
import os
import random
import sys
import time

from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

A = sys.argv[sys.argv.index("--") + 1 :]
NAME, OUT = A[0].removeprefix("pair:"), f"{OUT_DIR}/{A[1]}.png"
WX, HY, SPP = map(int, A[2:5])
WALLS = {
    "door": ("2f5d8c", "274d75"),
    "one": ("2c7a72", "24655f"),
    "build": ("b8863b", "9a6e2e"),
    "repos": ("6d568f", "5a4678"),
    "press": ("3f7d4e", "346a41"),
}
TOPIC, _, SIDE = NAME.partition("-")
if TOPIC not in WALLS or SIDE not in ("a", "b"):
    raise SystemExit(f"Error: nothing named {NAME}; there are {', '.join(WALLS)}, each with -a and -b")
W, H, D = 3.0, 2.12, 2.0
WOOD = mat("b07a4a", 0.5, bump=0.2, scale=8, coat=0.15)
CREAM = mat("efe9dc", 0.5, coat=0.2)
RED = mat("d12839", 0.35, coat=0.45)
BRASS = mat("e8b23a", 0.35, 0.25, coat=0.4)
DARK = mat("22333b", 0.5)
STEEL = mat("b9c3c4", 0.3, 1)
WHITE = mat("f3f1ea", 0.35, coat=0.4)
YELLOW, TEAL, ORANGE = "f2b632", "2aa6a0", "e58a2e"


def group(loc, turn=0, par=None, size=1):
    e = empty(par, loc, turn if isinstance(turn, tuple) else (0, 0, turn))
    e.scale = size if isinstance(size, tuple) else (size,) * 3
    return e


def tower(loc, turn, size, on=1):
    e = the_server(None, loc, turn, lambda t: on, lambda t: 0)
    e.scale = size


def stage():
    """floor, back and sides in the decision's own hue, an open front with a cream rim"""
    back, side = (mat(c, 0.95, bump=0.12, scale=30) for c in WALLS[TOPIC])
    box(mat("a06c40", 0.45, bump=0.25, scale=6, coat=0.2), (W, D, 0.08), (0, 0, -0.04), None, bevel=0)
    box(back, (W, 0.08, H), (0, D / 2, H / 2), None, bevel=0)
    box(side, (W + 0.16, D, 0.08), (0, 0, H + 0.04), None, bevel=0)
    for x in (-1, 1):
        box(side, (0.08, D, H), (x * (W / 2 + 0.04), 0, H / 2), None, bevel=0)
        box(CREAM, (0.12, 0.08, H + 0.04), (x * (W / 2 + 0.06), -D / 2, H / 2), None, bevel=0.02)
    for z in (-0.08, H + 0.08):
        box(CREAM, (W + 0.24, 0.08, 0.12), (0, -D / 2, z), None, bevel=0.02)


def house(x, y, door):
    e = group((x, y, 0))
    wall, roof = mat("efe9dc", 0.7, bump=0.05), mat("c8433f", 0.55, bump=0.15, scale=20)
    w, h, d, gap = 1.25, 0.95, 0.8, 0.42
    if door:
        for x in (-1, 1):
            box(wall, ((w - gap) / 2, 0.06, h), (x * (w + gap) / 4, -d / 2, h / 2), e, bevel=0.005)
            box(wall, (0.06, d, h), (x * (w / 2 - 0.03), 0, h / 2), e)
        box(wall, (gap, 0.06, h - 0.66), (0, -d / 2, (h + 0.66) / 2), e, bevel=0.005)
        box(wall, (w, 0.06, h), (0, d / 2, h / 2), e)
        leaf = group((-gap / 2, -d / 2 - 0.03, 0), -1.9, e)
        box(RED, (0.4, 0.04, 0.64), (0.2, 0, 0.33), leaf, bevel=0.01)
        ball(BRASS, 0.028, (0.34, -0.035, 0.33), leaf)
        box(glow("ffd58a", 2.2), (w - 0.2, 0.01, h - 0.1), (0, d / 2 - 0.06, h / 2), e, bevel=0)
        lamp("POINT", e, (0, -0.1, 0.5), 14, (1, 0.8, 0.5), 0.08)
    else:
        box(wall, (w, d, h), (0, 0, h / 2), e, bevel=0.01)
    cut([(-w / 2, h), (0, h + 0.55), (w / 2, h)], -d / 2, wall, e, 0.05)
    slope, length = math.atan2(0.55, w / 2), math.hypot(w / 2, 0.55) + 0.12
    at, z, wide = (0.389, 0.52, 0.2) if door else (0.32, 0.6, 0.26)
    for x in (-1, 1):
        box(roof, (length, d + 0.2, 0.07), (x * (w / 4 + 0.02), 0, h + 0.295), e, (0, x * slope, 0), bevel=0.012)
        box(glow("ffd58a", 1.6), (wide, 0.01, 0.28), (x * at, -d / 2 - 0.035, z), e, bevel=0)
        for dx, dz, sx, sz in (
            (0, 0.155, wide + 0.05, 0.035),
            (0, -0.155, wide + 0.05, 0.035),
            (wide / 2 + 0.01, 0, 0.035, 0.3),
            (-wide / 2 - 0.01, 0, 0.035, 0.3),
            (0, 0, 0.02, 0.3),
        ):
            box(CREAM, (sx, 0.03, sz), (x * at + dx, -d / 2 - 0.045, z + dz), e, bevel=0.004)
    box(mat("a5524a", 0.8), (0.17, 0.17, 0.42), (0.33, 0.1, h + 0.47), e, bevel=0.01)


def mouse(x, y, turn, size):
    """a wind-up mouse"""
    e = group((x, y, 0), turn, size=size)
    grey, pink = mat("8b8f98", 0.6, coat=0.2), mat("e7a6a0", 0.6)
    ball(grey, 0.13, (0, 0, 0.12), e, (1.5, 1, 0.95))
    ball(grey, 0.075, (0.17, 0, 0.13), e, (1.3, 0.9, 0.9))
    ball(DARK, 0.02, (0.265, 0, 0.13), e)
    for y in (-1, 1):
        for m, r, x in ((grey, 0.055, 0.09), (pink, 0.036, 0.094)):
            cyl(m, r, 0.02, (x, y * 0.075, 0.235), e, (0, math.pi / 2, 0))
        ball(DARK, 0.013, (0.225, y * 0.045, 0.165), e)
    tube([(-0.18, 0, 0.1), (-0.3, 0.03, 0.05), (-0.4, -0.03, 0.03), (-0.5, 0.02, 0.03)], 0.012, pink, e, res=10)
    cyl(BRASS, 0.012, 0.12, (-0.03, 0, 0.28), e)
    for x in (-0.075, 0.015):
        cyl(BRASS, 0.045, 0.014, (x, 0, 0.35), e, LAY)


def crate(loc, m, size):
    e = group(loc, size=size)
    t = 0.05
    box(m, (1, 1, t), (0, 0, t / 2), e, bevel=0.01)
    for s in (-1, 1):
        for z in (0.17, 0.47, 0.77):
            box(m, (1, t, 0.27), (0, s * (0.5 - t / 2), z), e, bevel=0.012)
            box(m, (t, 0.9, 0.27), (s * (0.5 - t / 2), 0, z), e, bevel=0.012)
        for x in (-0.43, 0.43):
            box(m, (0.1, 0.03, 0.92), (x, s * 0.51, 0.46), e, bevel=0.008)


def toy(kind, size, loc, turn=0, par=None):
    """one app or one part, the same few toys everywhere"""
    e = group(loc, turn, par, size)
    if kind == "books":
        for i, c in enumerate(("2d62b8", YELLOW, "d12839")):
            box(mat(c, 0.5), (0.42, 0.3, 0.1), (0, 0, 0.05 + 0.11 * i), e, (0, 0, 0.15 * i), bevel=0.015)
    elif kind == "ball":
        ball(mat(YELLOW, 0.35, coat=0.4), 0.24, (0, 0, 0.24), e)
        cyl(RED, 0.243, 0.07, (0, 0, 0.24), e, n=64)
    elif kind == "plane":
        ball(WHITE, 0.1, (0, 0, 0.22), e, (3, 1, 1))
        for part, at in (
            ((0.17, 0.74, 0.025), (0.02, 0, 0.23)),
            ((0.1, 0.26, 0.02), (-0.25, 0, 0.25)),
            ((0.1, 0.02, 0.13), (-0.26, 0, 0.31)),
        ):
            box(RED, part, at, e, bevel=0.008)
    elif kind == "gear":
        m, wheel = mat(TEAL, 0.4, coat=0.3), empty(e, (0, 0, 0.27), LAY)
        cyl(m, 0.2, 0.1, (0, 0, 0), wheel, bevel=0.01)
        cyl(DARK, 0.06, 0.11, (0, 0, 0), wheel)
        for i in range(10):
            a = i * math.pi / 5
            at = (0.225 * math.cos(a), 0.225 * math.sin(a), 0)
            box(m, (0.09, 0.08, 0.1), at, wheel, (0, 0, a), bevel=0.01)
    elif kind == "dice":
        box(WHITE, (0.36, 0.36, 0.36), (0, 0, 0.18), e, bevel=0.05)
        for x, z in ((-0.09, 0.09), (0.09, -0.09), (0, 0), (0.09, 0.09), (-0.09, -0.09)):
            cyl(DARK, 0.033, 0.01, (x, -0.181, 0.18 + z), e, LAY)
    elif kind == "star":
        point = lambda i: (0.11 if i % 2 else 0.26, i * math.pi / 5)
        cut([(r * math.sin(a), 0.26 + r * math.cos(a)) for r, a in map(point, range(10))], 0, BRASS, e, 0.09, 0.012)


TOYS = ("books", "ball", "plane", "gear", "dice", "star")


def button(x, y):
    e = group((x, y, 0), size=1.05)
    box(mat("f2c230", 0.4, coat=0.3), (0.62, 0.62, 0.34), (0, 0, 0.17), e, bevel=0.04)
    cyl(DARK, 0.24, 0.04, (0, 0, 0.355), e, bevel=0.01)
    cyl(RED, 0.2, 0.13, (0, 0, 0.43), e, n=64, bevel=0.035)


def robot_arm(foot, tip):
    joint = mat(ORANGE, 0.4, coat=0.3)
    e = group(foot)
    cyl(DARK, 0.27, 0.08, (0, 0, 0.04), e, bevel=0.015)
    cyl(WHITE, 0.19, 0.3, (0, 0, 0.22), e, bevel=0.02)
    end = Vector(tip) - Vector(foot)
    shoulder, wrist = Vector((0, 0, 0.45)), end + Vector((0, 0, 0.42))
    elbow = (shoulder + wrist) / 2 + Vector((-0.12, 0, 0.62))
    for a, b, r in ((shoulder, elbow, 0.085), (elbow, wrist, 0.07), (wrist, end + Vector((0, 0, 0.12)), 0.05)):
        o = cyl(WHITE, r, (b - a).length, (a + b) / 2, e, bevel=0.02)
        o.rotation_euler = (b - a).to_track_quat("Z", "Y").to_euler()
    for at, r in ((shoulder, 0.15), (elbow, 0.13), (wrist, 0.1)):
        cyl(joint, r, 0.26, at, e, LAY, bevel=0.02)
    cyl(DARK, 0.085, 0.1, end + Vector((0, 0, 0.06)), e, r2=0.06, bevel=0.01)


def door_a():
    """a house with no door: its one line goes out, up to the cloud"""
    house(-0.45, 0.2, door=False)
    cloud = group((0.72, 0.35, 1.62), size=0.95)
    white = mat("f1f3f9", 0.95)
    for x, z, r in ((-0.42, -0.05, 0.2), (-0.18, 0.08, 0.27), (0.14, 0.1, 0.3), (0.42, -0.03, 0.21)):
        ball(white, r, (x, 0, z), cloud, (1, 0.55, 1))
    box(white, (0.95, 0.2, 0.2), (0, 0, -0.14), cloud, bevel=0.09)
    line = [(-0.12, 0.3, 1.55), (-0.12, 0.3, 1.8), (0.02, 0.32, 1.86), (0.2, 0.35, 1.78), (0.45, 0.35, 1.66)]
    tube(line, 0.035, RED, None, res=14)
    lock = group((0.95, -0.45, 0), -0.3)
    box(BRASS, (0.36, 0.17, 0.3), (0, 0, 0.15), lock, bevel=0.03)
    shackle = [(-0.11, 0, 0.28), (-0.11, 0, 0.42), (0, 0, 0.52), (0.11, 0, 0.42), (0.11, 0, 0.28)]
    tube(shackle, 0.03, STEEL, lock, res=14)
    cyl(DARK, 0.035, 0.02, (0, -0.085, 0.17), lock, LAY)
    box(DARK, (0.025, 0.02, 0.09), (0, -0.085, 0.12), lock, bevel=0)


def door_b():
    """an open door, and who else finds it"""
    house(-0.45, 0.35, door=True)
    for at in ((0.05, -0.42, 2.7, 0.95), (0.55, -0.6, 2.85, 1.05), (1.08, -0.42, 2.9, 1.0), (-0.42, -0.3, 1.7, 0.8)):
        mouse(*at)


def one_a():
    """one machine carries everything"""
    tower((0, 0.2, 0.06), -0.1, (1.02, 0.9, 0.92))
    for x, kind, size, turn in (
        (-0.42, "ball", 0.55, 0),
        (-0.14, "gear", 0.54, -0.2),
        (0.14, "dice", 0.64, 0.2),
        (0.42, "books", 0.55, 0.3),
    ):
        toy(kind, size, (x, 0.2 - 0.1 * x, 1.625), turn)


def one_b():
    """three machines, one of them down, and the cords between them"""
    for x, y, turn, on in ((-0.95, 0.35, 0.1, 1), (0, 0.45, 0, 0), (0.95, 0.35, -0.1, 1)):
        tower((x, y, 0.06), turn, (0.66, 0.75, 0.92), on)
    rnd = random.Random(4)
    for i, c in enumerate(("d12839", YELLOW, "e9e4d6", TEAL, ORANGE, "d12839")):
        a, b = ((-0.95, 0), (0, 0.95), (-0.95, 0.95))[i % 3]
        z = 0.35 + 0.16 * i
        low = [
            (a + (b - a) * t + rnd.uniform(-0.1, 0.1), -0.45 - rnd.uniform(0, 0.35), 0.06 + rnd.uniform(0, 0.12))
            for t in (0.2, 0.4, 0.6, 0.8)
        ]
        ends = [(a + 0.1 * (i % 2), -0.12, z), (a + 0.1, -0.32, z - 0.1)], [(b - 0.1, -0.32, z - 0.15), (b, -0.12, z)]
        tube(ends[0] + low + ends[1], 0.026, mat(c, 0.4, coat=0.3), None, res=14)


def build_a():
    """a lorry brings the server a sealed box"""
    tower((0.88, 0.35, 0.06), -0.2, (0.74, 0.78, 0.95))
    lorry = group((-0.45, -0.25, 0), 0.06)
    blue, glass = mat("2d62b8", 0.35, coat=0.4), mat("bfe0ee", 0.15, coat=0.6)
    box(DARK, (1.35, 0.46, 0.07), (0, 0, 0.2), lorry, bevel=0.01)
    box(blue, (0.36, 0.5, 0.5), (0.52, 0, 0.47), lorry, bevel=0.06)
    box(glass, (0.02, 0.38, 0.2), (0.703, 0, 0.55), lorry, bevel=0.005)
    box(glass, (0.2, 0.01, 0.2), (0.55, -0.252, 0.55), lorry, bevel=0.005)
    for x in (-0.42, 0.45):
        for y in (-0.24, 0.24):
            cyl(DARK, 0.14, 0.1, (x, y, 0.14), lorry, LAY, bevel=0.02)
            cyl(STEEL, 0.06, 0.11, (x, y, 0.14), lorry, LAY)
    load = group((-0.2, 0, 0.24), par=lorry)
    box(mat("d9b37c", 0.7, bump=0.08), (0.82, 0.5, 0.62), (0, 0, 0.31), load, bevel=0.012)
    box(RED, (0.1, 0.51, 0.63), (0, 0, 0.31), load, bevel=0.004)
    cyl(BRASS, 0.11, 0.03, (0, -0.262, 0.34), load, LAY, bevel=0.008)
    toy("star", 0.28, (0, -0.285, 0.27), par=load)


def build_b():
    """the server open, with its panel off and tools and parts on the floor"""
    tower((0.45, 0.4, 0.06), -0.35, (0.8, 0.8, 1.0), on=0)
    panel = group((1.28, -0.1, 0), (-0.12, -0.12, -1.0))
    box(mat("1f8f80", 0.34, coat=0.5), (0.85, 0.05, 1.3), (0, 0, 0.66), panel, bevel=0.02)
    along = (0, math.pi / 2, 0)
    hammer = group((-0.95, -0.45, 0.05), 0.5)
    cyl(WOOD, 0.035, 0.62, (0, 0, 0), hammer, along)
    box(STEEL, (0.12, 0.3, 0.12), (0.31, 0, 0.02), hammer, bevel=0.02)
    driver = group((-0.2, -0.72, 0.045), -0.35)
    cyl(RED, 0.045, 0.26, (-0.2, 0, 0), driver, along, bevel=0.012)
    cyl(STEEL, 0.014, 0.32, (0.08, 0, 0), driver, along)
    toy("gear", 0.9, (-1.0, 0.35, 0), 0.3)
    toy("gear", 0.55, (-0.5, 0.05, 0), -0.4)
    rnd = random.Random(3)
    for i in range(16):
        cyl(BRASS if i % 2 else STEEL, 0.03, 0.03, (rnd.uniform(-1.2, 0.7), rnd.uniform(-0.85, -0.1), 0.016), None, n=6)
    red = [(0.3, -0.05, 0.9), (0.1, -0.35, 0.7), (-0.1, -0.4, 0.25), (-0.35, -0.3, 0.04), (-0.7, -0.12, 0.04)]
    tube(red, 0.026, RED, None, res=14)
    yellow = [(0.5, -0.1, 0.7), (0.45, -0.4, 0.4), (0.6, -0.55, 0.04), (0.9, -0.6, 0.04)]
    tube(yellow, 0.026, mat(YELLOW, 0.4), None, res=14)


def repos_a():
    """a small crate for each"""
    for i, (kind, c) in enumerate(zip(TOYS, ("d12839", YELLOW, "2d62b8", TEAL, ORANGE, "efe9dc"))):
        x, y, z = -0.95 + 0.95 * (i % 3), -0.4, 0
        if i < 3:
            y, z = 0.5, 0.62
            box(WOOD, (0.86, 0.7, z), (x, y, z / 2), None, bevel=0.01)
        crate((x, y, z), mat(c, 0.5, bump=0.1, scale=10), (0.72, 0.62, 0.40))
        toy(kind, 0.9, (x, y, z + 0.18))


def repos_b():
    """everything in one"""
    crate((0, 0.15, 0), WOOD, (2.1, 1.25, 1.0))
    rnd = random.Random(8)
    for i in range(19):
        x = -0.76 + 0.25 * (i % 7) + rnd.uniform(-0.05, 0.05)
        y = -0.08 + 0.26 * (i // 7) + rnd.uniform(-0.05, 0.05)
        z = 0.68 + 0.13 * (i // 7) + 0.16 * math.cos(x * 1.5) + rnd.uniform(0, 0.1)
        toy(TOYS[i % 6], 0.9, (x, y, z), (rnd.uniform(-0.7, 0.7), rnd.uniform(-0.7, 0.7), rnd.uniform(-1, 1)))
    toy("dice", 0.8, (1.2, -0.75, 0), 0.5)
    toy("star", 0.8, (-1.2, -0.8, 0.03), (-1.45, 0, 0.3))


def press_a():
    """the robot presses under three green lights"""
    button(0.68, -0.12)
    robot_arm((-0.28, 0.2, 0), (0.68, -0.12, 0.53))
    lights = group((0.05, 0.93, 1.8))
    box(DARK, (1.55, 0.08, 0.4), (0, 0, 0), lights, bevel=0.04)
    for x in (-0.46, 0, 0.46):
        cyl(glow("38f0a8", 5), 0.125, 0.05, (x, -0.05, 0), lights, LAY, n=48)
        lamp("POINT", lights, (x, -0.25, 0), 1.5, (0.3, 1, 0.7), 0.08)


def press_b():
    """an empty stool, a clock and what piles up"""
    button(0.72, -0.2)
    rnd = random.Random(6)
    for i in range(34):
        at = (-0.78 + rnd.uniform(-0.05, 0.05) + 0.05 * math.sin(i * 0.5), rnd.uniform(-0.03, 0.03), 0.012 + 0.0245 * i)
        paper = mat(("fbf6e9", "efe9dc", "e6dcc6")[i % 3], 0.8)
        box(paper, (0.62, 0.46, 0.022), at, None, (0, 0, rnd.uniform(-0.2, 0.2)), bevel=0.002)
    clock(None, (-0.78, 0, 0.84), -0.2, gold=BRASS)[0].scale = (0.85,) * 3
    stool = group((0.68, 0.62, 0))
    cyl(WOOD, 0.27, 0.07, (0, 0, 0.86), stool, bevel=0.02)
    for a in (0.6, 2.2, 3.7, 5.3):
        c, s = math.cos(a), math.sin(a)
        tube([(0.12 * c, 0.12 * s, 0.84), (0.25 * c, 0.25 * s, 0)], 0.028, WOOD, stool, smooth=False)


stage()
globals()[f"{TOPIC}_{SIDE}"]()
for loc, power, colour, size, at in (
    ((-1.7, -3.4, 3.6), 150, (1, 0.88, 0.72), 1.3, (0, 0.2, 0.8)),
    ((2.4, -3.6, 2.4), 55, (0.85, 0.92, 1), 2, (0, 0.2, 0.9)),
    ((0, -0.3, H - 0.02), 22, (1, 0.93, 0.84), 1.2, (0, 0, 0)),
):
    lamp("AREA", None, loc, power, colour, size, at=at).visible_glossy = False
surroundings("a8b4c0", 0.22)
look_from((0, -11, 2.1), (0, -D / 2, 1.05), 3.4)
bake([0])
sc.frame_set(0)
cycles(SPP, WX, HY)
sc.render.film_transparent = True
t = time.time()
shoot(OUT)
print("FRAME", NAME, round(time.time() - t, 1), flush=True)
