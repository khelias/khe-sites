"""The home server's page: a room that can be broken, and the house taken apart.
render.sh runs it: server:NAME OUT W H SAMPLES FIRST LAST STEP, where NAME is open, app, hang, power or house and
OUT is a prefix under film/out/. A picture wider than tall is the wide shape, any other the tall one. The four films
of the room start from the same picture; the house writes names-SHAPE.json, where its parts' names go on the page.
A frame that is already there is not rendered again."""

import json
import math
import os
import random
import sys
import time

import bmesh
import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import worlds
from kit import *

A = sys.argv[sys.argv.index("--") + 1 :]
NAME, OUT = A[0].removeprefix("server:"), f"{OUT_DIR}/{A[1]}"
WX, HY, SPP, F0, F1, ST = map(int, A[2:8])
wide = WX > HY
SECONDS = {"open": 112 / 30, "app": 4.2, "hang": 4.8, "power": 4.6, "house": 2.6}
if NAME not in SECONDS:
    raise SystemExit(f"Error: nothing named {NAME}; there are {', '.join(SECONDS)}")
LAST = round(SECONDS[NAME] * FPS)
LAY = (math.pi / 2, 0, 0)  # turns what is built standing to face the front
D2 = math.radians
WARM = "fff0c8"
each_frame = []  # fn(t), for what cannot be keyed: the points of a cord


def lerp(a, b, k):
    return tuple(x + (y - x) * k for x, y in zip(a, b))


def bump(t, a, b, c, d):
    """up over a..b, down over c..d"""
    return ss(t, a, b) * (1 - ss(t, c, d))


def inside(o):
    for c in o.children:
        yield c
        yield from inside(c)


def world(i, par, loc, turn=0):
    """one of the landing's eight boxes, awake and standing still"""
    e = empty(par, loc, (0, 0, turn))
    worlds.shell(e)
    known, moving = set(bpy.data.materials), len(TR)
    worlds.WORLDS[i](empty(e, (0, 0, -0.464)), -4.5)
    TR[moving:] = [(o, p, lambda t, v=fn(0): v, ix) for o, p, fn, ix in TR[moving:]]
    return e, [m for m in bpy.data.materials if m not in known]


def level(own, path, k):
    """multiplies a light, moving or not, by k(t)"""
    for n, (o, p, fn, ix) in enumerate(TR):
        if o == own and p == path:
            TR[n] = (o, p, lambda t, fn=fn: fn(t) * k(t), ix)
            return
    v = getattr(own, path)
    if v:
        track(own, path, lambda t: v * k(t))


def dim(e, materials, k):
    """all the light of one box"""
    for o in inside(e):
        if o.type == "LIGHT":
            level(o.data, "energy", k)
    for m in materials:
        b = m.node_tree.nodes.get("Principled BSDF")
        if not b:
            continue
        s = b.inputs["Emission Strength"]
        if s.links:
            times = m.node_tree.nodes.new("ShaderNodeMath")
            times.operation = "MULTIPLY"
            m.node_tree.links.new(s.links[0].from_socket, times.inputs[0])
            m.node_tree.links.new(times.outputs[0], s)
            track(times.inputs[1], "default_value", k)
        else:
            level(s, "default_value", k)


def tint(m, a, b, k):
    track(
        m.node_tree.nodes["Principled BSDF"].inputs["Base Color"], "default_value", lambda t: lerp(lin(a), lin(b), k(t))
    )


def lit(base, shine, power, k, name="lit"):
    """a surface that can also shine"""
    m = mat(base, 0.6, name=name)
    m.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = lin(shine)
    track(estr(m), "default_value", lambda t: power * k(t))
    return m


def surroundings(colour, power, colour2=None, power2=0, k=None):
    s = bpy.data.worlds.new("w")
    s.use_nodes = True
    c, p = s.node_tree.nodes["Background"].inputs[:2]
    c.default_value = lin(colour)
    p.default_value = power
    if colour2:
        track(c, "default_value", lambda t: lerp(lin(colour), lin(colour2), k(t)))
        track(p, "default_value", lambda t: power + (power2 - power) * k(t))
    sc.world = s


def clock(par, loc, turn, hand=None):
    """the wind-up clock that keeps watch; hand(t) is how far its long hand has run"""
    red, gold = mat("d12839", 0.35, coat=0.45), mat("e3b34a", 0.25, 1)
    ink = mat("22333b", 0.5)
    c = empty(par, loc, (0, 0, turn))
    cyl(red, 0.24, 0.17, (0, 0, 0.33), c, LAY, n=80, bevel=0.02)
    cyl(mat("fbf6e9", 0.5), 0.20, 0.01, (0, -0.09, 0.33), c, LAY, n=80)
    for x in (-1, 1):
        ball(gold, 0.105, (x * 0.145, 0, 0.60), c, (1, 1, 0.75))
        tube([(x * 0.12, 0, 0.12), (x * 0.19, 0, 0)], 0.02, red, c, smooth=False)
        cyl(red, 0.012, 0.09, (x * 0.13, 0, 0.53), c, (0, -x * 0.3, 0))
    for q in range(12):
        a = q * math.pi / 6
        at = (0.165 * math.sin(a), -0.097, 0.33 + 0.165 * math.cos(a))
        box(ink, (0.012, 0.006, 0.04), at, c, (0, a, 0), bevel=0)
    for a, l, w, runs in ((-0.9, 0.10, 0.022, None), (0.75, 0.15, 0.014, hand)):
        h = empty(c, (0, -0.104, 0.33), (0, a, 0))
        box(ink, (w, 0.006, l), (0, 0, l / 2), h, bevel=0.002)
        if runs:
            track(h, "rotation_euler", lambda t, a=a, runs=runs: a + runs(t), 1)
    hammer = box(gold, (0.03, 0.03, 0.11), (0, 0, 0.64), c, bevel=0.01)
    return c, hammer


def cord_moves(curve, a, b, k):
    """a cord whose points go from a to b as k(t) goes from 0 to 1"""
    points = curve.data.splines[0].points

    def move(t):
        for p, q, r in zip(points, a, b):
            p.co = (*lerp(q, r, k(t)), 1)

    each_frame.append(move)


def light_runs(path, r, a, b, tail=None, behind=None):
    """light along a cord from a to b seconds, with a lamp on its head; with a tail it passes, without one it stays;
    the lamp is out while its head is between the two heights of behind, where a box hides the cord"""
    o = tube(path, r, glow(WARM, 9), None, res=24)
    o.data.bevel_factor_mapping_start = o.data.bevel_factor_mapping_end = "SPLINE"
    track(o.data, "bevel_factor_end", lambda t: ss(t, a, b))
    if tail:
        track(o.data, "bevel_factor_start", lambda t: ss(t, a + tail, b + tail))
    track(o, "hide_render", lambda t: t <= a + 0.02 or bool(tail) and t >= b + tail - 0.02)
    v = [Vector(p) for p in path]
    far = [0]
    for p, q in zip(v, v[1:]):
        far.append(far[-1] + (q - p).length)

    def head(k):
        d = clamp(k) * far[-1]
        i = clamp(sum(x <= d for x in far) - 1, 0, len(v) - 2)
        return v[i].lerp(v[i + 1], (d - far[i]) / max(1e-6, far[i + 1] - far[i]))

    l = lamp("POINT", None, path[0], 0, (1, 0.85, 0.6), 0.08)
    track(l, "location", lambda t: head(ss(t, a, b)) + Vector((0, -0.35, 0)))
    fade = 1 if tail else 0.6
    seen = lambda t: 1
    if behind:
        seen = lambda t, z=behind: 1 - bump(head(ss(t, a, b)).z, z[0] - 0.12, z[0], z[1], z[1] + 0.12)
    track(l.data, "energy", lambda t: 16 * seen(t) * ss(t, a, a + 0.15) * (1 - fade * ss(t, b, b + 0.5)))


def room():
    """what each film does: how bright the day, the server and each box are, how far the fans have turned"""
    blade = 2 * math.pi / 7  # a fan that has turned whole blades looks as it did
    still = lambda t: 1
    day = server_on = still
    fans = lambda t: 9 * t
    boxes = [still] * 8
    night = lambda t: 0
    if NAME == "open":
        calm = lambda t: 1 - ss(t, 0.15, 0.9)
        day = lambda t: 0.5 + 0.5 * calm(t)
        boxes = [lambda t: 0.3 + 0.7 * calm(t)] * 8
        boxes[2] = lambda t: 1 + 0.55 * ss(t, 2.45, 2.75) - 0.25 * ss(t, 2.9, 3.5)
        fans = lambda t: 9 * (t - 0.35 * ss(t, 2.6, 3.7) * (t - 2.6))
    elif NAME == "app":
        calm = lambda t: 1 - bump(t, 0.2, 0.8, 3.2, 4.0)
        day = lambda t: 0.6 + 0.4 * calm(t)
        boxes = [lambda t: 0.45 + 0.55 * calm(t)] * 8
        boxes[7] = lambda t: max((1 - ss(t, 0.42, 0.5)) + 0.5 * bump(t, 0.54, 0.58, 0.6, 0.68), ss(t, 3.15, 3.5))
        server_on = lambda t: 1 + 1.2 * bump(t, 1.35, 1.55, 1.65, 1.95)
        fans = lambda t: blade * 6 * t / SECONDS["app"]
    elif NAME == "hang":
        day = lambda t: 1 - 0.62 * bump(t, 0.3, 1.0, 3.4, 4.4)
        boxes = [
            lambda t, i=i: 1 - bump(t, 0.35 + 0.05 * i, 0.5 + 0.05 * i, 3.5 + 0.09 * i, 3.8 + 0.09 * i)
            for i in range(8)
        ]
        server_on = lambda t: 1 - bump(t, 0.3, 0.42, 3.2, 3.45)
        fans = lambda t: 9 * min(t, 0.3) + (2 * blade - 2.7) * ss(t, 0.3, 0.7) + 3 * blade * ss(t, 3.2, 4.8)
    elif NAME == "power":
        off = lambda t: (1 - ss(t, 0.60, 0.68)) + 0.35 * bump(t, 0.72, 0.75, 0.77, 0.84)
        day = server_on = off
        boxes = [off] * 8
        night = lambda t: ss(t, 0.8, 1.9)
        fans = lambda t: 9 * min(t, 0.6) + 7 * out(t, 0.6, 2.7)

    wall = mat("2c7a72", 0.95, bump=0.12, scale=30)
    wood = mat("b07a4a", 0.5, bump=0.2, scale=8, coat=0.15)
    cream = mat("efe9dc", 0.5, coat=0.2)
    red = mat("d12839", 0.35, coat=0.45)
    y0 = 1.0  # the wall's face
    # the window's middle and size, the server's place, the eight boxes
    wx, wz, ww, wh = (-4.9, 4.5, 3.3, 3.5) if wide else (-1.62, 7.35, 2.5, 2.9)
    tx, tz = (-1.05, 1.45) if wide else (1.35, 5.15)
    if wide:
        spots = [(1.95 + 1.42 * (i % 4), 5.35 - 1.68 * (i // 4)) for i in range(8)]
    else:
        spots = [(-2.19 + 1.46 * (i % 4), 3.05 - 1.62 * (i // 4)) for i in range(8)]

    for a, b, c, d in (
        (-14, wx - ww / 2, -1, 14),
        (wx + ww / 2, 14, -1, 14),
        (wx - ww / 2, wx + ww / 2, -1, wz - wh / 2),
        (wx - ww / 2, wx + ww / 2, wz + wh / 2, 14),
    ):
        box(wall, (b - a, 0.12, d - c), ((a + b) / 2, y0 + 0.06, (c + d) / 2), None, bevel=0)
    box(mat("8a5a36", 0.45, bump=0.25, scale=6, coat=0.2), (28, 9, 0.1), (0, -3.4, -0.05), None, bevel=0)
    box(cream, (28, 0.05, 0.28), (0, y0 - 0.02, 0.14), None, bevel=0.01)

    # the window and the sky
    for x in (-1, 1):
        box(cream, (0.14, 0.3, wh + 0.28), (wx + x * (ww / 2 + 0.03), y0, wz), None, bevel=0.015)
    box(cream, (ww + 0.34, 0.3, 0.14), (wx, y0, wz + wh / 2 + 0.03), None, bevel=0.015)
    box(cream, (ww + 0.34, 0.55, 0.14), (wx, y0 - 0.1, wz - wh / 2 - 0.03), None, bevel=0.015)
    box(cream, (0.07, 0.1, wh), (wx, y0 + 0.05, wz), None, bevel=0.01)
    sky = gradient([(0, "3b4d8f"), (0.5, "1c2a63"), (1, "0b1235")], 0.55, 2, -3, 4, "sky")
    track(estr(sky), "default_value", lambda t: 0.55 + 0.25 * night(t))
    box(sky, (16, 0.02, 14), (wx, y0 + 7, wz), None, bevel=0)
    rnd = random.Random(5)
    for _ in range(46):
        x, z = wx + rnd.uniform(-4, 4), wz + rnd.uniform(-1.5, 4)
        ball(glow("fff3cf", 3), rnd.uniform(0.012, 0.028), (x, y0 + 6.8, z), None, n=10)
    hills = [(-9 + 0.3 * i, -1.35 + 0.35 * math.sin(i * 0.33) + 0.12 * math.sin(i * 0.9)) for i in range(61)]
    cut([(-9, -8), *hills, (9, -8)], y0 + 6, mat("1b2857", 0.95), None, loc=(wx, wz))

    # the copy, outside the home: a cloud of cut paper with the same boxes in white
    cloud = empty(None, (wx - 0.02, y0 + 2.6, wz + (0.30 if wide else 0.35)))
    cloud.scale = (1.0 if wide else 0.80,) * 3
    disc = [(math.cos(2 * math.pi * q / 64), math.sin(2 * math.pi * q / 64)) for q in range(64)]
    for y, by_day, by_night, dx, dz, k in (
        (0.40, "b9c4e6", "7d8dc4", 0.12, 0.10, 1.04),
        (0, "f1f3f9", "b9c4ea", 0, 0, 1),
    ):
        paper = mat(by_day, 0.95, name=f"cloud{y}")
        tint(paper, by_day, by_night, night)
        for x, z, r in (
            (-1.12, -0.42, 0.42),
            (-0.66, -0.12, 0.55),
            (0.02, 0.10, 0.66),
            (0.70, -0.10, 0.56),
            (1.16, -0.44, 0.40),
        ):
            cut([(dx + x * k + r * k * a, dz + z * k + r * k * b) for a, b in disc], y, paper, cloud, 0.02)
        box(paper, (2.3 * k, 0.04, 0.62 * k), (dx, y, dz - 0.52 * k), cloud, bevel=0)
    white = mat("f4f3ee", 0.9)
    hint = mat("f4f3ee", 0.9, name="hint")
    tint(hint, "f4f3ee", "5a3f2a", night)
    oval = lambda x, z, a, b: [(x + a * p, z + b * q) for p, q in disc[::2]]
    for i in range(7):
        x, z = ((i % 4) - 1.5, 0) if i < 4 else (i - 5, 1)
        b = empty(cloud, (x * 0.52, -0.34, z * 0.50 - 0.52))
        for sx, sy, sz, px, py, pz in (
            (0.44, 0.4, 0.03, 0, 0, -0.205),
            (0.44, 0.4, 0.03, 0, 0, 0.205),
            (0.03, 0.4, 0.44, -0.205, 0, 0),
            (0.03, 0.4, 0.44, 0.205, 0, 0),
        ):
            box(white, (sx, sy, sz), (px, py, pz), b, bevel=0.008)
        wakes = lambda t, i=i: ss(t, 1.9 + 0.12 * i, 2.3 + 0.12 * i) if NAME == "power" else 0
        box(lit("f4f3ee", "ffe2ad", 1.5, wakes, f"copy{i}"), (0.44, 0.03, 0.44), (0, 0.19, 0), b, bevel=0.008)
        if NAME == "power":
            track(lamp("POINT", b, (0, -0.05, 0), 0, (1, 0.8, 0.5), 0.05).data, "energy", lambda t, w=wakes: 1.1 * w(t))
        if i == 0:
            cut([(-0.12, -0.18), (-0.12, -0.02), (0, 0.09), (0.12, -0.02), (0.12, -0.18)], 0.05, hint, b, 0.01)
        elif i == 1:
            ball(hint, 0.085, (0, 0.05, -0.08), b, (1, 1, 1.3))
        elif i == 2:
            for x0 in (-0.07, 0.06):
                for shape in (
                    oval(x0, -0.1, 0.045, 0.075),
                    oval(x0 - 0.02, 0.04, 0.014, 0.07),
                    oval(x0 + 0.02, 0.04, 0.014, 0.07),
                ):
                    cut(shape, 0.05, hint, b, 0.01)
        elif i == 3:
            cut([(-0.18, -0.18), (-0.06, 0.06), (0, -0.04), (0.08, 0.1), (0.18, -0.18)], 0.05, hint, b, 0.01)
        elif i == 4:
            for q in range(3):
                box(hint, (0.2, 0.1, 0.07), (0, 0.05, -0.13 + 0.09 * q), b, bevel=0.006)
        elif i == 5:
            for q in range(4):
                at = (-0.055 + 0.11 * (q % 2), 0.05, -0.13 + 0.10 * (q // 2))
                box(hint, (0.09,) * 3, at, b, (0, 0, 0.2), bevel=0.006)
        else:
            text("4", 0.26, hint, b, (0, 0.05, -0.05))

    # the table, a shelf on the tall wall
    top = 1.45
    table = empty(None, (tx, 0, tz - top))
    box(wood, (2.7, 1.5, 0.10), (0, 0.15, top - 0.05), table, bevel=0.02)
    if wide:
        for x in (-1.22, 1.22):
            for y in (-0.45, 0.75):
                cyl(wood, 0.045, top - 0.1, (x, y, (top - 0.1) / 2), table, r2=0.06)
    else:
        for x in (-1.0, 1.0):
            cut([(0, 0), (0, -0.6), (0.05, -0.6), (0.05, 0)], 0.3, wood, table, 0.4, loc=(x, top - 0.1))
    case = the_server(table, (-0.12, 0.15, top + 0.06), D2(-7), server_on, fans)
    case.scale = (1.28, 1.1, 1.28)

    runs = (lambda t: 2 * math.pi * ss(t, 0.9, 3.0)) if NAME == "hang" else None
    watch, hammer = clock(table, (1.0, -0.3, top), -0.25, runs)
    if NAME == "hang":
        rings = lambda t: math.sin(t * 60) * bump(t, 2.95, 3.0, 3.3, 3.5)
        track(watch, "rotation_euler", lambda t: 0.05 * rings(t), 1)
        track(hammer, "location", lambda t: 0.05 * rings(t), 0)
        track(
            lamp("POINT", watch, (0.1, -0.9, 0.6), 0, (1, 0.85, 0.65), 0.15).data,
            "energy",
            lambda t: 11 * bump(t, 0.7, 1.2, 3.3, 4.2),
        )

    # the phone that gets the alert
    phone = empty(table, (-1.12, -0.33, top + 0.27), (-0.28, 0, 0.35))
    alert = (lambda t: ss(t, 3.3, 3.45)) if NAME == "power" else (lambda t: 0)
    box(mat("121317", 0.3, coat=0.6), (0.27, 0.03, 0.54), (0, 0, 0), phone, bevel=0.015)
    box(lit("26303a", "dfe8ff", 1.2, alert, "screen"), (0.24, 0.004, 0.49), (0, -0.017, 0), phone, bevel=0)
    if NAME == "power":
        dot = cyl(glow("e11d2e", 3), 0.062, 0.006, (0, -0.021, 0.06), phone, LAY)
        track(dot, "hide_render", lambda t: t < 3.36)
        track(dot, "scale", lambda t: (max(0.01, ss(t, 3.35, 3.5) + 0.35 * bump(t, 3.45, 3.6, 3.65, 3.85)),) * 2 + (1,))
        track(lamp("POINT", phone, (0, -0.25, 0.05), 0, (1, 0.55, 0.5), 0.1).data, "energy", lambda t: 2.4 * alert(t))

    # the socket and the red cord
    sx, sz = (-2.95, 0.95) if wide else (0.12, 5.62)
    box(cream, (0.42, 0.05, 0.42), (sx, y0 - 0.03, sz), None, bevel=0.03)
    cyl(mat("cfc8b8", 0.6), 0.145, 0.02, (sx, y0 - 0.06, sz), None, LAY)
    back = (tx - 0.35, 0.85, top + 0.35) if wide else (tx - 0.4, 0.85, tz + 0.3)
    drop = 0 if wide else 0.05
    inn = [
        (sx, y0 - 0.17, sz),
        (sx, y0 - 0.42, sz - 0.03),
        (sx + 0.1, y0 - 0.40, sz - 0.5 + drop),
        ((sx + back[0]) / 2, 0.8, sz - 0.62 + 0.07 * (not wide)),
        (back[0] - 0.2, 0.88, back[2] - 0.5),
        back,
    ]
    cord = tube(inn, 0.036, red, None, res=16)
    plug = empty(None, (sx, y0 - 0.12, sz), (0, 0, math.pi))
    cyl(red, 0.125, 0.14, (0, 0, 0), plug, LAY, bevel=0.02)
    for q in (-0.05, 0.05):
        cyl(mat("d9d9d9", 0.25, 1), 0.02, 0.14, (q, -0.12, 0), plug, LAY)
    if NAME == "power":
        if wide:
            px, py, pz = sx + 0.2, 0.55, 0.13
            turn = (0, 0, 0.6)
            fallen = [
                (px - 0.04, py + 0.07, pz),
                (px + 0.12, py + 0.25, 0.08),
                (px + 0.6, py + 0.2, 0.05),
                (back[0] - 0.5, 0.75, 0.05),
                (back[0] - 0.25, 0.9, 0.8),
                back,
            ]
        else:
            px, py, pz = sx - 0.35, 0.8, sz - 1.0
            turn = (math.pi / 2, 0, 0)
            fallen = [
                (px, py, pz + 0.05),
                (px, py, pz + 0.4),
                (px + 0.3, 0.85, pz + 0.75),
                (px + 0.7, 0.85, pz + 0.5),
                (back[0] - 0.3, 0.88, back[2] - 0.2),
                back,
            ]
        # a jerk out of the wall, the fall, and a small bounce or swing
        pull = lambda t: ss(t, 0.25, 0.45)
        fall = lambda t: clamp((t - 0.42) / 0.45) ** 2
        after = lambda t: abs(math.sin((t - 0.87) * 11)) * math.exp(-(t - 0.87) * 6) if t > 0.87 else 0

        def at(t):
            k, p = fall(t), pull(t)
            y = y0 - 0.12 - 0.3 * p
            return (
                sx + (px - sx) * k + (0 if wide else 0.12 * after(t)),
                y + (py - y) * k,
                sz + (pz - sz) * k + (0.16 * after(t) if wide else 0),
            )

        track(plug, "location", at)
        track(plug, "rotation_euler", lambda t: lerp((0, 0, math.pi), turn, ss(t, 0.45, 0.95)))
        cord_moves(cord, inn, fallen, lambda t: 0.08 * pull(t) + 0.92 * fall(t))
        held = each_frame[-1]

        def hold(t, cord=cord):  # the cord's end stays in the plug
            held(t)
            gap = (
                Vector(at(t))
                + (Vector(fallen[0]) - Vector((px, py, pz))) * fall(t)
                + Vector((0, -0.05, 0)) * (1 - fall(t))
            )
            cord.data.splines[0].points[0].co = (*gap, 1)

        each_frame[-1] = hold
        lamp_on_plug = lamp("POINT", None, (px, py - 0.7, pz + 0.6), 0, (0.75, 0.82, 1), 0.2)
        track(lamp_on_plug.data, "energy", lambda t: 5 * night(t))

    # the one line from outside, through the window's frame into the server
    if wide:
        line = [
            (wx + ww / 2 - 0.1, y0 - 0.05, 3.35),
            (wx + ww / 2 + 0.25, y0 - 0.16, 3.35),
            (-2.75, y0 - 0.16, 3.3),
            (-2.45, y0 - 0.1, 2.6),
            (tx - 0.95, 0.75, 2.45),
            (tx - 0.6, 0.6, 2.45),
        ]
    else:
        line = [
            (wx + ww / 2 - 0.1, y0 - 0.05, 6.75),
            (wx + ww / 2 + 0.2, y0 - 0.16, 6.75),
            (0.1, y0 - 0.16, 6.75),
            (0.25, y0 - 0.1, 6.35),
            (0.45, 0.8, 6.2),
            (tx - 0.6, 0.6, 6.2),
        ]
    tube(line, 0.05, mat("dfe9e6", 0.4, coat=0.3), None, res=16)

    # the eight, with a cord each
    colours = ["d12839", "f2b632", "e9e4d6", "2d62b8", "2aa6a0", "f3f1ea", "e58a2e", "8a4fa8"]
    for i, (x, z) in enumerate(spots):
        e, materials = world(i, None, (x, y0 - 0.52, z), D2(-3.5) * (x - (spots[0][0] + spots[3][0]) / 2))
        dim(e, materials, boxes[i])
        colour = mat(colours[i], 0.45)
        if wide:
            a, y, low = (tx + 0.5, 0.86, top + 0.45 + 0.13 * i), y0 - 0.02, z - 0.62 - 0.045 * (3 - i % 4)
            path = [
                a,
                (a[0] + 0.5, y - 0.05, a[2]),
                (1.0 - 0.05 * (i % 4), y - 0.03, low + 0.1),
                (1.25, y - 0.03, low),
                (x - 0.3, y - 0.03, low),
                (x, y - 0.03, low + 0.02),
                (x, y - 0.02, z - 0.46),
            ]
        else:
            a, y, low = (tx - 0.35 + 0.1 * i, 0.86, tz - 0.1), y0 - 0.03, z + 0.60 + 0.045 * (i % 4)
            gx = -2.19 + 1.46 * (i % 4) if i > 3 else x
            path = [
                a,
                (a[0], y, tz - 0.55 - 0.05 * (i % 4)),
                (gx, y, 3.95 + 0.05 * (i % 4)),
                (gx, y, 3.7),
                (gx, y, low + 0.05),
                (x, y, low),
                (x, y, z + 0.45),
            ]
        cord = tube(path, 0.021, colour, None, res=12)
        if NAME == "open" and i == 2:
            light_runs(line, 0.056, 0.35, 1.25)
            light_runs(path, 0.034, 1.45, 2.55)
        if NAME == "app" and i == 7:
            # on a phone it passes behind the box above, whose back is thin: nearer the wall, or it shows through
            near, up = (path, None) if wide else ([*path[:3], *((q, w + 0.007, h) for q, w, h in path[3:])], spots[3][1])
            light_runs(near, 0.030 if wide else 0.032, 2.55, 3.15, 0.35, None if wide else (up - 0.5, up + 0.5))
            loose = [*path[:-2], (x - 0.35, y - 0.55, low - 0.12), (x - 0.12, y - 0.75, low - 0.28)]
            swing = lambda t: math.exp(-(t - 0.55) * 2.6) * math.cos((t - 0.55) * 9) if t > 0.55 else 0
            hangs = lambda t: ss(t, 0.3, 0.55) * (1 - ss(t, 1.95, 2.5)) * (1 + 0.28 * swing(t))
            cord_moves(cord, path, loose, hangs)
            end = empty(None, path[-1])
            cyl(colour, 0.05, 0.12, (0, 0, 0), end, bevel=0.01)
            track(end, "location", lambda t, a=path[-1], b=loose[-1]: lerp(a, b, hangs(t)))
            track(end, "rotation_euler", lambda t: lerp((0, 0, 0), (0, 0.9, 0.5), hangs(t)))
            track(end, "hide_render", lambda t: hangs(t) < 0.02)
    if NAME == "open":
        inner = lamp("POINT", case, (0, -0.7, 0.9), 0, (0.75, 1, 0.9), 0.3)
        track(inner.data, "energy", lambda t: 26 * ss(t, 1.15, 1.45) * (1 - 0.75 * ss(t, 1.5, 2.4)))
    if NAME == "app":
        inner = lamp("POINT", case, (0, -0.7, 0.9), 0, (0.75, 1, 0.9), 0.3)
        track(inner.data, "energy", lambda t: 22 * bump(t, 1.35, 1.55, 1.65, 2.0))

    # the room's light: a lamp from the front by day, the window by night
    suns = [
        (
            lamp(
                "AREA",
                None,
                (tx - 1.0, -3.2, 7.6 if wide else 9.4),
                340 if wide else 230,
                (1, 0.86, 0.68),
                1.6,
                at=(0, 1, 2.6 if wide else 4.2),
            ),
            day,
        ),
        (lamp("AREA", None, (6, -4, 6.5), 150 if wide else 80, (1, 0.93, 0.85), 2.5, at=(3, 1, 3)), day),
        (lamp("AREA", None, (wx, y0 + 2, wz), 40, (0.6, 0.72, 1), 2.0, at=(wx, -3, 0)), lambda t: 1 - night(t)),
    ]
    if NAME == "power":
        suns += [
            (lamp("AREA", None, (wx, y0 + 0.6, wz + 0.6), 330, (0.55, 0.68, 1), 2.4, at=(wx + 2.6, -3.4, 0)), night),
            (lamp("AREA", None, (1, -6, 8), 95, (0.45, 0.55, 1), 4, at=(1, 1, 3)), night),
        ]
    for l, k in suns:
        level(l.data, "energy", k)
        l.visible_glossy = False
    for x in (-1, 1):
        l = lamp("POINT", cloud, (x * 0.9, -1.2, 0.5), 16, (1, 0.95, 0.9), 0.4)
        track(l.data, "energy", lambda t: 16 - 8 * night(t))
        track(l.data, "color", lambda t: lerp((1, 0.95, 0.9), (0.75, 0.85, 1), night(t)))
    surroundings("8fa3b8", 0.16, "4a5f9c", 0.10, night)
    if wide:
        look_from((0.1, -19, 4.4), (0.22, 1, 3.72), 14.3)
    else:
        look_from((0, -24, 5.6), (0, 1, 4.75), 6.25)


def look_from(loc, at, width):
    """width is what the picture's width shows at the target"""
    loc, at = Vector(loc), Vector(at)
    c = bpy.data.cameras.new("c")
    c.sensor_width = c.sensor_height = 36
    c.sensor_fit = "HORIZONTAL"
    c.lens = 36 * (loc - at).length / width
    c.clip_end = 500
    sc.camera = link(bpy.data.objects.new("c", c), None, loc, (at - loc).to_track_quat("-Z", "Y").to_euler())


def the_server(par, loc, turn, on, turned):
    """one tower: a teal case, a lit front with two discs, two fans and one button"""
    w, h, d, t = 1.15, 1.7, 1.0, 0.055
    e = empty(par, loc, (0, 0, turn))
    teal, dark, grey = mat("1f8f80", 0.34, coat=0.5), mat("2f3b3f", 0.4, 0.3), mat("d7e2df", 0.4)
    for x in (-1, 1):
        box(teal, (t, d, h), (x * (w - t) / 2, 0, h / 2), e, bevel=0.02)
        for y in (-0.35, 0.35):
            cyl(mat("2b2e33", 0.6), 0.05, 0.06, (x * 0.4, y, -0.03), e)
    for z in (t / 2, h - t / 2):
        box(teal, (w, d, t), (0, 0, z), e, bevel=0.02)
    box(mat("12201f", 0.5), (w - t, 0.03, h - t), (0, d / 2 - 0.03, h / 2), e, bevel=0)
    box(mat("1a2b2b", 0.5), (w - 0.12, d - 0.1, 0.03), (0, 0, h * 0.50), e, bevel=0.004)
    for x in (-1, 1):
        # a disc with its arm; both are the same
        c = empty(e, (x * w * 0.225, -0.34, h * 0.265))
        arm = mat("d12839", 0.35, coat=0.4)
        box(dark, (w * 0.40, 0.12, h * 0.38), (0, 0.05, 0), c, bevel=0.012)
        cyl(mat("b9c3c4", 0.28, 1), w * 0.165, 0.02, (0, -0.02, h * 0.035), c, LAY, n=80, bevel=0.004)
        cyl(mat("2f3b3f", 0.3, 1), w * 0.045, 0.03, (0, -0.03, h * 0.035), c, LAY, bevel=0.004)
        tube([(w * 0.13, -0.045, -h * 0.13), (w * 0.05, -0.045, -h * 0.03)], 0.011, arm, c, smooth=False)
        ball(arm, 0.028, (w * 0.13, -0.045, -h * 0.13), c)
        f, r = empty(e, (x * w * 0.215, -0.36, h * 0.70)), w * 0.175
        bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=r * 0.09, major_segments=64)
        ring = bpy.context.object
        ring.parent, ring.rotation_euler = f, LAY
        ring.data.materials.append(grey)
        for p in ring.data.polygons:
            p.use_smooth = True
        for i in range(7):
            a = i * 2 * math.pi / 7
            box(
                grey,
                (r * 0.34, 0.008, r * 0.62),
                (r * 0.5 * math.sin(a), 0, r * 0.5 * math.cos(a)),
                f,
                (0, a + 0.5, 0),
                bevel=0.003,
            )
        cyl(grey, r * 0.24, 0.03, (0, 0, 0), f, LAY, bevel=0.004)
        track(f, "rotation_euler", turned, 1)
    strip, button = glow("d8fff2", 7), glow("38f0a8", 9)
    box(strip, (w * 0.8, 0.02, 0.018), (0, -0.40, h - 0.075), e, bevel=0)
    cyl(button, 0.03, 0.02, (w * 0.36, -d / 2 - 0.004, 0.0275), e, LAY)
    lamps = [
        lamp("AREA", e, (0, -0.46, h * 0.93), 7, (0.72, 1, 0.92), 0.5, at=(0, 0.1, h * 0.4)),
        lamp("POINT", e, (0, 0.25, h * 0.72), 4, (0.2, 1, 0.8), 0.1),
    ]
    for own, path in [
        (estr(strip), "default_value"),
        (estr(button), "default_value"),
        *((l.data, "energy") for l in lamps),
    ]:
        level(own, path, on)
    return e


def house():
    """the house's floors on their own lines, closed at first; every part stands for one thing the server does"""
    teal, deep = mat("1f8f80", 0.36, coat=0.45), mat("17605a", 0.45, coat=0.3)
    red, white, dark = mat("d12839", 0.32, coat=0.5), mat("f3f0e8", 0.55, coat=0.15), mat("22292d", 0.45, coat=0.3)
    steel, gold = mat("c3cbcd", 0.28, 1), mat("e9b43a", 0.3, 0.6, coat=0.3)
    wood, paper = mat("b98352", 0.5, bump=0.15, scale=8, coat=0.2), mat("e4edf6", 0.85)
    mint, glass = mat("d9ebe5", 0.6), mat("8fc3e4", 0.3, coat=0.6)
    # each floor's height when apart, when closed, and when it starts to move
    apart = (0, 2.35, 4.8, 7.75) if wide else (0, 4.7, 7.75, 10.95)
    closed = (0, 0.66, 2.12, 4.35)
    lift = (apart[3] - closed[3]) / 2  # the closed house stands in the middle of the picture
    floors = []
    for up, low, a in zip(apart, closed, (0.75, 0.65, 0.5, 0.35)):
        f = empty(None, (0, 0, up))
        f["z"] = up
        track(f, "location", lambda t, up=up, low=low + lift, a=a: low + (up - low) * ss(t, a, a + 1.6), 2)
        floors.append(f)
    discs, tray, roof, cloud = floors
    names = {}

    # the two discs
    box(deep, (5.2, 2.5, 0.26), (0, 0, 0.13), discs, bevel=0.06)
    for x in (-1.25, 1.25):
        box(dark, (2.25, 2.05, 0.24), (x, 0, 0.38), discs, bevel=0.08)
        cyl(steel, 0.84, 0.05, (x, 0.06, 0.53), discs, n=96, bevel=0.012)
        cyl(dark, 0.24, 0.07, (x, 0.06, 0.55), discs, n=64, bevel=0.01)
        tube([(x + 0.88, -0.78, 0.58), (x + 0.42, -0.28, 0.60)], 0.05, red, discs, smooth=False)
        cyl(red, 0.13, 0.12, (x + 0.88, -0.78, 0.56), discs, bevel=0.02)

    # the server's floor: the apps' machine, and the agent's own beside it
    tx, top = -0.85, 0.265
    box(teal, (5.5, 2.5, 0.24), (tx, 0, 0.12), tray, bevel=0.06)
    box(mint, (5.2, 2.2, 0.03), (tx, 0, 0.25), tray, bevel=0.02)
    s = 0.46
    for i in range(8):
        e, _ = world(i, tray, (tx - 2.24 + (i % 4) * 0.50, 0.40, top + 0.235 + 0.49 * (1 - i // 4)), D2(-14))
        e.scale = (s,) * 3
        for o in inside(e):
            if o.type == "LIGHT":
                level(o.data, "energy", lambda t: s * s * 0.6)
    names["pages"] = (tray, (tx - 1.5, 0.4, top + 1.0))
    for x, y, turn, back, front in (
        (tx - 0.02, 0.55, -0.25, "8fc3e4", "3f8f5a"),
        (tx + 0.34, 0.18, -0.10, "f2b58a", "b5503f"),
    ):
        p = empty(tray, (x, y, top + 0.36), (-0.12, 0, turn))
        box(wood, (0.72, 0.06, 0.60), (0, 0, 0), p, bevel=0.015)
        box(mat(back, 0.8), (0.60, 0.02, 0.48), (0, -0.03, 0), p, bevel=0)
        cut(
            [(-0.30, -0.24), (-0.12, 0.05), (0.02, -0.10), (0.14, 0.10), (0.30, -0.24)],
            -0.045,
            mat(front, 0.8),
            p,
            0.004,
        )
        cyl(mat("fff3cf", 0.6), 0.055, 0.006, (0.17, -0.043, 0.13), p, LAY)
    names["photos"] = (tray, (tx - 0.3, 0.5, top + 0.72))  # clear of the line down the chimney
    p = empty(tray, (tx + 1.12, 0.28, top), (0, 0, -0.2))
    box(gold, (0.52, 0.26, 0.44), (0, 0, 0.22), p, bevel=0.05)
    tube(
        [(-0.16, 0, 0.40), (-0.17, 0, 0.66), (-0.10, 0, 0.80), (0.10, 0, 0.80), (0.17, 0, 0.66), (0.16, 0, 0.40)],
        0.05,
        steel,
        p,
    )
    cyl(dark, 0.055, 0.02, (0, -0.13, 0.25), p, LAY)
    box(dark, (0.04, 0.02, 0.12), (0, -0.13, 0.17), p, bevel=0.005)
    names["passwords"] = (tray, (tx + 1.24, 0.28, top + 0.86))
    p = empty(tray, (tx + 1.98, 0.42, top), (0, 0, -0.2))
    box(white, (0.62, 0.5, 0.42), (0, 0, 0.21), p, bevel=0.01)
    cut([(-0.40, 0.40), (0, 0.76), (0.40, 0.40), (0.34, 0.36), (0, 0.67), (-0.34, 0.36)], 0, red, p, 0.30)
    cut([(-0.31, 0.41), (0, 0.68), (0.31, 0.41)], 0, white, p, 0.24)
    for x in (-0.15, 0.15):
        box(glow("ffc266", 2.6), (0.15, 0.01, 0.16), (x, -0.252, 0.24), p, bevel=0)
    names["home"] = (tray, (tx + 1.98, 0.42, top + 0.80))
    watch, _ = clock(tray, (tx + 1.62, -0.55, top), -0.25)
    watch.scale = (0.95,) * 3
    names["watch"] = (tray, (tx + 1.62, -0.75, top + 0.02))
    door = (tx + 0.02, -0.55)  # where the one line comes in
    cyl(deep, 0.24, 0.14, (*door, top + 0.07), tray, bevel=0.02)

    ax = 3.1 if wide else 2.95
    box(teal, (1.9, 2.5, 0.24), (ax, 0, 0.12), tray, bevel=0.06)
    box(mint, (1.65, 2.2, 0.03), (ax, 0, 0.25), tray, bevel=0.02)
    arm(empty(tray, (ax - 0.05, 0.12, top), (0, 0, -0.3)), white, dark, gold, red)
    dome = bpy.data.materials.new("dome")
    dome.use_nodes = True
    b = dome.node_tree.nodes["Principled BSDF"].inputs
    b["Base Color"].default_value = lin("cfeee6")
    b["Roughness"].default_value, b["Alpha"].default_value, b["Coat Weight"].default_value = 0.05, 0.16, 1
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=64, v_segments=32, radius=0.80)
    parts = bm.verts[:] + bm.edges[:] + bm.faces[:]
    bmesh.ops.bisect_plane(bm, geom=parts, plane_co=(0, 0, 0), plane_no=(0, 0, -1), clear_outer=True)
    bmesh.ops.scale(bm, vec=(1, 1, 1.35), verts=bm.verts)
    fin(bm, dome, "dome", tray, (ax, 0.05, top), (0, 0, 0), smooth=True).visible_shadow = False
    bpy.ops.mesh.primitive_torus_add(major_radius=0.80, minor_radius=0.035, major_segments=96)
    rim = bpy.context.object
    rim.parent, rim.location = tray, (ax, 0.05, top + 0.02)
    rim.data.materials.append(gold)
    names["agent"] = (tray, (ax, 0.05, top + 1.12))
    # code arrives on a belt
    belt = empty(tray, (4.95, -0.5, 0) if wide else (2.95, -2.25, 0), (0, 0, 0 if wide else math.pi / 2))
    box(dark, (1.5 if wide else 1.3, 0.62, 0.12), (0, 0, 0.18), belt, bevel=0.05)
    for i in range(5):
        cyl(steel, 0.07, 0.66, ((-0.6 + 0.3 * i) if wide else (-0.5 + 0.25 * i), 0, 0.20), belt, LAY)
    for x in (-0.33, 0.32):
        box(red, (0.34,) * 3, (x, 0, 0.43), belt, (0, 0, 0.2), bevel=0.03)
    names["code"] = (tray, (4.95, -0.5, 0.72) if wide else (2.95, -3.0, 0.05))
    # the owner's phone, with an alert on it
    mx, my, mz = (-4.75, -0.4, 0) if wide else (-2.75, -2.6, -0.55)
    p = empty(tray, (mx, my, mz + 0.62), (-0.2, 0, -0.35))
    box(mat("121317", 0.3, coat=0.6), (0.58, 0.07, 1.12), (0, 0, 0), p, bevel=0.035)
    box(glow("eef3f7", 0.9), (0.52, 0.006, 1.04), (0, -0.037, 0), p, bevel=0)
    cyl(glow("e11d2e", 1.6), 0.13, 0.01, (0, -0.045, 0.14), p, LAY)
    box(mat("8f999e", 0.6), (0.32, 0.006, 0.05), (0, -0.043, -0.12), p, bevel=0)
    names["phone"] = (tray, (mx, my, mz - 0.02))

    # what hangs above throws no shadow on the floor under it
    grounded = set(bpy.data.objects)
    half, high, deepth, cx = 3.35, 1.15, 1.45, -0.05
    slope = math.atan2(high, half)
    for x in (-1, 1):
        box(
            red,
            (math.hypot(half, high) + 0.12, deepth * 2, 0.14),
            (cx + x * half / 2, 0, high / 2),
            roof,
            (0, x * slope, 0),
            bevel=0.03,
        )
        cut([(-half + 0.28, 0), (0, high - 0.09), (half - 0.28, 0)], x * deepth * 0.86, white, roof, 0.03, loc=(cx, 0))
    cyl(glass, 0.20, 0.05, (cx + 0.55, -deepth * 0.86 - 0.04, 0.42), roof, LAY, n=64, bevel=0.01)
    ridge = high * (1 - abs(door[0] - cx) / half)
    box(mat("a8232f", 0.7, bump=0.4, scale=20), (0.62, 0.62, 0.95), (*door, ridge + 0.25), roof, bevel=0.02)
    box(white, (0.74, 0.74, 0.10), (*door, ridge + 0.75), roof, bevel=0.02)

    # the cloud, with a gate, the copies and the safe
    for x, y, r in (
        (-2.3, 0, 0.72), (-1.5, 0.45, 0.85), (-1.45, -0.5, 0.75), (-0.5, 0.5, 0.9), (-0.45, -0.55, 0.8),
        (0.5, 0.45, 0.9), (0.55, -0.5, 0.82), (1.5, 0.4, 0.85), (1.45, -0.5, 0.75), (2.3, 0, 0.72),
    ):  # fmt: skip
        ball(paper, r, (x, y, -0.12), cloud, (1, 1, 0.62), n=64)
    box(paper, (4.5, 1.7, 0.3), (0, 0, 0.24), cloud, bevel=0.12)
    q = 0.39
    gate = empty(cloud, (door[0], -0.25, q))
    for x in (-0.42, 0.42):
        box(teal, (0.18, 0.26, 1.05), (x, 0, 0.52), gate, bevel=0.03)
    box(teal, (1.06, 0.30, 0.20), (0, 0, 1.12), gate, bevel=0.04)
    cyl(red, 0.05, 0.8, (0, 0, 0.45), gate)
    for a in (0.5, 0.5 + math.pi / 2):
        box(red, (0.66, 0.05, 0.07), (0, 0, 0.50), gate, (0, 0, a), bevel=0.02)
    names["gate"] = (cloud, (door[0], -0.25, q + 1.28))
    c = 0.42
    for i in range(4):
        e = empty(cloud, (0.42 + 0.46 * (i % 2), 0.12, q + 0.22 + 0.44 * (i // 2)), (0, 0, D2(-14)))
        for size, at in (
            ((1, 1, 0.06), (0, 0, -0.47)), ((1, 1, 0.06), (0, 0, 0.47)), ((0.06, 1, 1), (-0.47, 0, 0)),
            ((0.06, 1, 1), (0.47, 0, 0)), ((1, 0.06, 1), (0, 0.47, 0)),
        ):  # fmt: skip
            box(mat("ffffff", 0.8), [v * c for v in size], [v * c for v in at], e, bevel=0.006)
    names["copies"] = (cloud, (0.65, 0.12, q + 0.96))
    safe = empty(cloud, (1.85, 0, q), (0, 0, -0.2))
    box(dark, (0.78, 0.62, 0.80), (0, 0, 0.42), safe, bevel=0.05)
    box(mat("3b464c", 0.4, 0.4), (0.60, 0.03, 0.62), (0, -0.32, 0.42), safe, bevel=0.03)
    cyl(steel, 0.13, 0.06, (0, -0.36, 0.42), safe, LAY, bevel=0.01)
    for a in (0, math.pi / 3, -math.pi / 3):
        box(steel, (0.36, 0.03, 0.035), (0, -0.40, 0.42), safe, (0, a, 0), bevel=0.01)
    names["backups"] = (cloud, (1.85, 0, q + 0.88))

    # the visitor's phone, and the one line all the way down
    vx, vy, vz = (-4.6, -0.3, q + 0.62) if wide else (-2.35, -0.2, q + 2.0)
    p = empty(cloud, (vx, vy, vz), (-0.1, 0, -0.3))
    box(mat("15171b", 0.25, coat=0.7), (0.62, 0.08, 1.2), (0, 0, 0), p, bevel=0.04)
    box(glow("f6f6f2", 0.9), (0.55, 0.006, 1.1), (0, -0.043, 0), p, bevel=0)
    box(red, (0.2, 0.03, 0.2), (0, -0.05, 0.14), p, (0, D2(45), 0), bevel=0.01)
    box(dark, (0.34, 0.006, 0.045), (0, -0.05, -0.16), p, bevel=0)
    names["visitor"] = (cloud, (vx, vy, vz + 0.68))
    line = mat("e2303f", 0.28, coat=0.7)
    into = [(door[0] - (1.0 if wide else 0.7), -0.25, q + 0.45), (door[0] - 0.1, -0.25, q + 0.45)]
    if wide:
        path = [(vx + 0.3, vy, vz - 0.1), (vx + 1.0, vy, vz - 0.1), (vx + 1.6, -0.3, q + 0.45), *into]
    else:
        path = [(vx + 0.3, vy, vz - 0.1), (vx + 0.8, vy, vz - 0.1), (vx + 1.0, -0.3, q + 0.8), *into]
    tube(path, 0.075, line, cloud, res=16)
    for high_floor, a, low_floor, b in ((cloud, -0.2, roof, 1.7), (roof, 0.6, tray, top + 0.1)):
        o = tube([(*door, 0), (*door, 1)], 0.085, line, None, smooth=False)

        def stretch(t, o=o, up=high_floor, a=a, low=low_floor, b=b):
            foot = low.location.z + b
            o.location.z, o.scale.z = foot, max(0.01, up.location.z + a - foot)

        each_frame.append(stretch)
    for o in set(bpy.data.objects) - grounded:
        o.visible_shadow = False

    for l in (
        lamp("AREA", None, (-6, -9, 15), 1250, (1, 0.96, 0.9), 4, at=(0, 0, 4)),
        lamp("AREA", None, (7, -7, 4), 200, (0.85, 0.92, 1), 4, at=(0, 0, 3)),
        lamp("AREA", None, (-7, -6, 1), 110, (1, 0.95, 0.9), 3, at=(0, 0, 1)),
    ):
        l.visible_glossy = False
    surroundings("dbe4ee", 0.42)
    turn, tilt = D2(16), D2(24)
    away = Vector((-math.sin(turn) * math.cos(tilt), -math.cos(turn) * math.cos(tilt), math.sin(tilt)))
    middle = Vector((0.15, 0, (apart[3] + 0.45) / 2)) if wide else Vector((0.22, 0, (apart[3] + 1.75) / 2))
    c = bpy.data.cameras.new("c")
    c.type, c.sensor_fit, c.ortho_scale = "ORTHO", "HORIZONTAL", 12.6 if wide else 8.05
    sc.camera = link(bpy.data.objects.new("c", c), None, middle + away * 40, away.to_track_quat("Z", "Y").to_euler())

    # where the names go, in hundredths of the picture, with the house apart
    sc.render.resolution_x, sc.render.resolution_y = WX, HY
    bpy.context.view_layer.update()
    at = {}
    for name, (floor, p) in names.items():
        v = world_to_camera_view(sc, sc.camera, Vector(p) + Vector((0, 0, floor["z"])))
        at[name] = [round(100 * v.x, 2), round(100 - 100 * v.y, 2)]
    (HERE / f"names-{'wide' if wide else 'tall'}.json").write_text(json.dumps(at, indent=2) + "\n")


def arm(p, white, dark, gold, red):
    """the agent at work: a robot's arm that stacks red blocks"""
    p.scale = (2.1,) * 3
    cyl(dark, 0.052, 0.035, (0, 0, 0.0175), p, bevel=0.004)
    cyl(gold, 0.04, 0.045, (0, 0, 0.055), p, bevel=0.006)
    joints = [Vector(j) for j in ((0, 0, 0.09), (-0.075, 0, 0.27), (0.10, -0.02, 0.35))]
    for a, b, w in ((joints[0], joints[1], 0.036), (joints[1], joints[2], 0.028)):
        o = box(white, (w, w * 1.15, (b - a).length), (a + b) / 2, p, bevel=0.01)
        o.rotation_euler = (b - a).to_track_quat("Z", "Y").to_euler()
    for j, r, m in zip(joints, (0.031, 0.028, 0.020), (dark, gold, dark)):
        ball(m, r, j, p)
    box(gold, (0.034, 0.034, 0.02), (0.10, -0.02, 0.325), p, bevel=0.004)
    for x in (-0.036, 0.036):
        box(dark, (0.007, 0.022, 0.05), (0.10 + x, -0.02, 0.293), p, bevel=0.002)
    for at in ((0.10, -0.02, 0.268), (0.10, -0.02, 0.031), (0.166, -0.02, 0.031), (0.10, 0.046, 0.031)):
        box(red, (0.062,) * 3, at, p, bevel=0.006)


house() if NAME == "house" else room()
last = min(F1, LAST)
frames = sorted({*range(F0, last + 1, ST), last})
bake(frames)
cycles(SPP, WX, HY)
sc.render.film_transparent = NAME == "house"
for f in frames:
    t = time.time()
    sc.frame_set(f)
    for fn in each_frame:
        fn(f / FPS)
    shoot(f"{OUT}{f:04d}.png")
    print("FRAME", f, round(time.time() - t, 1), flush=True)
