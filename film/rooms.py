"""The five rooms of /agents/: a change as the KHE cube, from the drawing to the finished thing.
render.sh runs it: room:NAME OUT W H SAMPLES FIRST LAST STEP, where OUT is a prefix under film/out/. A picture wider
than tall puts the scene on the right and leaves the left wall to the page's text; a tall one leaves the upper wall.
The last frame is the room's still. A frame that is already there is not rendered again."""

import math
import os
import random
import sys
import time

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

A = sys.argv[sys.argv.index("--") + 1 :]
NAME, OUT = A[0].removeprefix("room:"), f"{OUT_DIR}/{A[1]}"
WX, HY, SPP, F0, F1, ST = map(int, A[2:8])
wide = WX > HY
S = 0.082  # one of the cube's 27 pieces
D45 = math.radians(45)
RED = "d12839"
LETTERED = lettered()
red = mat(RED, 0.32, coat=0.45)
dark = mat("2b2e33", 0.45, coat=0.2)
white = mat("efece4", 0.4, coat=0.3)
faulty = mat("8b9096", 0.5)
teal, yellow, blue = (mat(c, 0.35, coat=0.4) for c in ("2aa6a0", "f2b632", "2d62b8"))
CELLS = [(i, j, k) for k in range(3) for j in range(3) for i in range(3)]


def cell(c, s=S):
    """a piece's centre in the cube, which stands on z 0"""
    return Vector(((c[0] - 1) * s, (c[1] - 1) * s, (c[2] + 0.5) * s))


def piece(c, par, s=S, loc=None, rot=0):
    """one of the 27, with its part of the letters on the faces that end up outside"""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=s * 0.965)
    uvl = bm.loops.layers.uv.new("UV")
    P, T = cell(c, s), 3 * s
    bm.normal_update()
    for f in bm.faces:
        n = f.normal
        for l in f.loops:
            w = l.vert.co + P
            x, y, z = w.x / T + 0.5, w.y / T + 0.5, w.z / T
            g = None
            if n.z > 0.9 and c[2] == 2:
                g = (x, 1 - y, 0)
            elif n.x < -0.9 and c[0] == 0:
                g = (1 - y, 1 - z, 1)
            elif n.y < -0.9 and c[1] == 0:
                g = (x, 1 - z, 2)
            l[uvl].uv = ((clamp(g[0], 0.004, 0.996) + g[2]) / 3, 1 - g[1]) if g else (-1, -1)
    return fin(bm, LETTERED, "piece", par, P if loc is None else loc, (0, 0, rot), bevel=0.073 * s)


def plain(m, par, loc, rot=(0, 0, 0), s=S):
    return box(m, (s * 0.955,) * 3, loc, par, rot, bevel=0.007)


def way(*legs):
    """a path through (from s, to s, point, lift), eased, resting between the legs; the first leg is where it starts"""

    def at(t):
        p = Vector(legs[0][2])
        for a, b, q, lift in legs[1:]:
            if t <= a:
                break
            k = ss(t, a, b)
            p = p.lerp(Vector(q), k) + Vector((0, 0, lift * math.sin(math.pi * k)))
        return p

    return at


def shown(o, a, b=1e9):
    track(o, "hide_render", lambda t: not a <= t < b)


def carried(o, path, a, b):
    """in the gripper from a to b: where it was before, and where it was let go after"""
    track(o, "location", lambda t: path(clamp(t, a, b)))


def arm(par, base, path, m, lens=False):
    """a three-joint arm whose gripper, or lens, has its centre on the path"""
    L1, L2, reach = 0.27, 0.25, 0.10 if lens else 0.038 + S / 2
    base = Vector(base)
    B = empty(par, base)
    cyl(dark, 0.052, 0.035, (0, 0, 0.0175), B, bevel=0.004)

    def pose(t):
        p = path(t) - base
        r, z = math.hypot(p.x, p.y), p.z + reach - 0.09
        d = clamp(math.hypot(r, z), 0.05, L1 + L2 - 0.003)
        q = math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1))
        e = math.pi - math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1))
        return math.atan2(p.x, -p.y), math.atan2(r, z) - q, e

    yaw = empty(B, (0, 0, 0.035))
    cyl(m, 0.040, 0.045, (0, 0, 0.022), yaw, bevel=0.006)
    shoulder = empty(yaw, (0, 0, 0.055))
    ball(dark, 0.031, (0, 0, 0), shoulder)
    box(white, (0.036, 0.044, L1), (0, 0, L1 / 2), shoulder, bevel=0.012)
    elbow = empty(shoulder, (0, 0, L1))
    ball(m, 0.028, (0, 0, 0), elbow)
    box(white, (0.028, 0.034, L2), (0, 0, L2 / 2), elbow, bevel=0.010)
    wrist = empty(elbow, (0, 0, L2))
    ball(dark, 0.020, (0, 0, 0), wrist)
    hand = empty(wrist)
    track(yaw, "rotation_euler", lambda t: pose(t)[0], 2)
    track(shoulder, "rotation_euler", lambda t: pose(t)[1], 0)
    track(elbow, "rotation_euler", lambda t: pose(t)[2], 0)
    track(wrist, "rotation_euler", lambda t: math.pi - pose(t)[1] - pose(t)[2], 0)
    # the hand hangs upside down, so it turns against the yaw to stay square to the cube, or to face the page
    track(hand, "rotation_euler", lambda t: pose(t)[0] - (0 if lens else D45), 2)
    if lens:
        box(m, (0.03, 0.03, 0.03), (0, 0, 0.02), hand, bevel=0.005)
        ring(m, 0.070, 0.009, (0, 0, 0.10), hand, (math.pi / 2, 0, 0))
        return
    box(m, (0.034, 0.034, 0.026), (0, 0, 0.022), hand, bevel=0.005)
    for x in (-0.0445, 0.0445):
        box(dark, (0.007, 0.026, 0.058), (x, 0, 0.058), hand, bevel=0.002)
    box(dark, (0.096, 0.022, 0.009), (0, 0, 0.034), hand, bevel=0.002)


def ring(m, r, thick, loc, par, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=thick, major_segments=128)
    o = bpy.context.object
    o.parent, o.location, o.rotation_euler = par, loc, rot
    o.data.materials.append(m)
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def turntable(par):
    cyl(mat("2b2e33", 0.4, coat=0.3), 0.20, 0.05, (0, 0, 0.025), par, n=96, bevel=0.006)
    cyl(mat("c8ccd0", 0.3, 1), 0.185, 0.006, (0, 0, 0.053), par, n=96)
    return empty(par, (0, 0, 0.056), (0, 0, D45))


def turned(p, origin):
    """a point of the cube, which stands with an edge to the page, in the room"""
    return Matrix.Rotation(D45, 3, "Z") @ Vector(p) + Vector(origin)


def on_table(c):
    return turned(cell(c), (0, 0, 0.056))


# ---- the rooms


def direction(par):
    """the lamp comes on and the drawing of what is wanted draws itself"""
    wood = mat("9a6a42", 0.55, bump=0.15, scale=25)
    box(wood, (1.12, 0.50, 0.03), (0, 0.05, 0.155), par, bevel=0.004)
    for x in (-0.5, 0.5):
        for y in (-0.13, 0.23):
            box(wood, (0.035, 0.035, 0.14), (x, y, 0.07), par)
    top = empty(par, (0, 0, 0.17))
    M = (
        Matrix.Translation((-0.05, 0.13, 0))
        @ Matrix.Rotation(math.radians(4), 4, "Z")
        @ Matrix.Rotation(math.radians(-14), 4, "X")
    )
    sheet = empty(top, M.to_translation(), M.to_euler())
    box(mat("f7f3e8", 0.9), (0.38, 0.006, 0.38), (0, 0, 0.19), sheet, bevel=0.001)
    rnd = random.Random(4)
    r, c = 0.119, (0, 0.195)
    P = [(c[0] + r * math.sin(i * math.pi / 3), c[1] + r * math.cos(i * math.pi / 3)) for i in range(6)]
    strokes = [(P[i], P[(i + 1) % 6]) for i in range(6)] + [(c, P[1]), (c, P[3]), (c, P[5])]
    ink = mat(RED, 0.8)
    t0, each = 0.75, 0.24
    for i, (a, b) in enumerate(strokes):
        for _ in range(2):
            j = lambda p: (p[0] + rnd.uniform(-0.004, 0.004), -0.005, p[1] + rnd.uniform(-0.004, 0.004))
            line = tube([j(a), j(b)], 0.0028, ink, sheet, smooth=False)
            s = t0 + i * each
            track(line.data, "bevel_factor_end", lambda t, s=s: ss(t, s, s + each * 0.9))
            shown(line, s)
    pen = empty(top)
    cyl(red, 0.009, 0.20, (0, 0, 0.140), pen, n=6)
    cyl(mat("e8c79a", 0.7), 0.002, 0.03, (0, 0, 0.025), pen, r2=0.009, n=6)
    cyl(dark, 0.0005, 0.010, (0, 0, 0.005), pen, r2=0.003, n=6)
    done = t0 + len(strokes) * each

    def tip(t):
        k = clamp((t - t0) / each, 0, len(strokes) - 0.001)
        a, b = strokes[int(k)]
        q = ss(k % 1, 0, 0.9)
        return M @ Vector((a[0] + (b[0] - a[0]) * q, -0.008, a[1] + (b[1] - a[1]) * q))

    drawing = Vector((0.45, -0.75, 0.55)).to_track_quat("Z", "Y")
    lying = Vector((1, 0.30, 0)).to_track_quat("Z", "Y")
    rest = Vector((-0.10, -0.10, 0.010))
    pen.rotation_mode = "QUATERNION"
    track(pen, "location", lambda t: tip(t).lerp(rest, ss(t, done, done + 0.7)) + Vector((0, -0.05 * math.sin(math.pi * ss(t, done, done + 0.7)), 0)))
    track(pen, "rotation_quaternion", lambda t: drawing.slerp(lying, ss(t, done, done + 0.7)))
    # the lamp
    e = empty(top, (0.34, 0.12, 0))
    metal = mat("2b2e33", 0.35, coat=0.4)
    cyl(metal, 0.075, 0.018, (0, 0, 0.009), e, bevel=0.004)
    tube([(0, 0, 0.018), (0.05, 0, 0.27)], 0.007, metal, e, smooth=False)
    tube([(0.05, 0, 0.27), (-0.13, -0.03, 0.45)], 0.007, metal, e, smooth=False)
    ball(metal, 0.013, (0.05, 0, 0.27), e)
    head = empty(e, (-0.15, -0.03, 0.44), (0, math.radians(28), 0))
    cyl(mat(RED, 0.35, coat=0.4), 0.075, 0.09, (0, 0, 0), head, r2=0.028, n=48)
    bulb = glow("ffd9a0", 0)
    emit_on(bulb, 9, 0.25, 0.15)
    cyl(bulb, 0.055, 0.004, (0, 0, -0.043), head)
    spot = lamp("SPOT", e, (-0.17, -0.03, 0.38), 0, (1, 0.80, 0.55), 0.05, at=(-0.32, -0.08, 0))
    spot.data.spot_size = 2.2
    light_on(spot, 14, 0.25, 0.15)
    mug = empty(top, (-0.40, 0.06, 0))
    china = mat("efece4", 0.35, coat=0.5)
    cyl(china, 0.036, 0.075, (0, 0, 0.0375), mug, bevel=0.004)
    cyl(mat("3a2015", 0.2), 0.031, 0.002, (0, 0, 0.074), mug)
    ring(china, 0.022, 0.005, (-0.042, 0, 0.038), mug, (math.pi / 2, 0, 0))


def plan(par):
    """the cube is laid out in lines, and a second agent's lens finds the piece that is missing"""
    line = glow("e9f2ff", 1.6)
    box(mat("1f4f9c", 0.6), (0.92, 0.62, 0.02), (0, 0.02, 0.01), par, bevel=0.003)
    grid = [((i * 0.08, -0.27), (i * 0.08, 0.31)) for i in range(-5, 6)]
    grid += [((-0.44, 0.02 + i * 0.08), (0.44, 0.02 + i * 0.08)) for i in range(-3, 4)]
    for a, b in grid:
        tube([(*a, 0.021), (*b, 0.021)], 0.0008, line, par, smooth=False)
    s, z0 = 0.112, 0.02
    T = 3 * s
    origin = (0, 0.02, 0.075)
    e = empty(par, origin, (0, 0, D45))
    faces = [
        (lambda u, v: (u - T / 2, -T / 2, v + z0), 0.2),
        (lambda u, v: (-T / 2, u - T / 2, v + z0), 0.2),
        (lambda u, v: (u - T / 2, v - T / 2, T + z0), 1.1),
    ]
    for at, a in faces:
        for k in range(4):
            r = 0.0034 if k in (0, 3) else 0.0018
            for q, d in (((at(k * s, 0), at(k * s, T)), 0.0), ((at(0, k * s), at(T, k * s)), 0.25 * k)):
                o = tube(q, r, line, e, smooth=False)
                track(o.data, "bevel_factor_end", lambda t, a=a + d: ss(t, a, a + 0.8))
                shown(o, a + d)
    for i, c in enumerate(CELLS[:9]):
        p = cell(c, s)
        o = piece(c, e, s * 0.93, loc=(p.x, p.y, p.z + z0))
        track(o, "scale", lambda t, a=1.0 + i * 0.09: (max(0.001, out(t, a, a + 0.5)),) * 3)
        shown(o, 1.0 + i * 0.09)
    gap = glow("ffd23a", 0)
    emit_on(gap, 2.2, 2.62, 0.2)
    hole = box(gap, (s * 0.9, 0.004, s * 0.9), (s, -T / 2, s * 1.5 + z0), e, bevel=0)
    shown(hole, 2.76)  # lit already, or it would show black
    arm(par, (-0.40, 0.06, 0), way((0, 0, (-0.24, -0.10, 0.20), 0), (0.3, 1.3, (-0.20, -0.06, 0.47), 0), (1.4, 2.4, (-0.29, -0.02, 0.47), 0.03)), teal)
    eye = (Vector((0, CAM_Y, CAM_Z)) - STAGE) / SCALE  # the lens stands between the visitor and what it looks at
    look = lambda p: turned(p, origin).lerp(eye, 0.10)
    high, seen = (0, -T / 2, s * 2.5 + z0), hole.location
    arm(par, (0.42, 0.04, 0), way((0, 0, (0.36, -0.20, 0.42), 0), (1.2, 1.9, look(high), 0), (2.1, 2.75, look(seen), 0)), yellow, lens=True)


def build(par):
    """three arms set the pieces"""
    tt = turntable(par)
    # an arm's base, its colour, where its pieces wait, the cells it fills, where it ends
    crew = [
        ((-0.36, -0.06, 0), teal, (-0.27, -0.24), [(0, 1, 1), (0, 1, 2)], (-0.10, -0.16, 0.36), 0.0),
        ((0.36, -0.04, 0), yellow, (0.30, -0.25), [(1, 0, 1), (2, 1, 1)], (0.17, -0.12, 0.40), 0.25),
        ((0.06, 0.27, 0), blue, (0.36, 0.12), [(1, 2, 2), (1, 1, 1)], (0.02, 0.05, 0.46), 0.5),
    ]
    later = [c for m in crew for c in m[3]]
    gone = [(0, 0, 1), (0, 0, 2), (1, 0, 2), (2, 0, 2), (1, 1, 2), (2, 0, 1), (2, 1, 2), (2, 2, 2)]
    for c in CELLS:
        if c not in later + gone:
            piece(c, tt)
    for base, m, (px, py), cells, end, d in crew:
        upper, lower = Vector((px, py, S * 1.49)), Vector((px, py, S / 2))  # two wait, one on the other
        t1, t2, t3, t4, t5 = (d + x for x in (0.75, 1.45, 2.2, 2.85, 3.45))
        a, b = on_table(cells[0]), on_table(cells[1])
        start = a + Vector((base[0] * 0.3, base[1] * 0.3 - 0.02, 0.17))
        path = way((0, 0, start, 0), (d, t1, a, 0), (t1 + 0.05, t2, upper, 0.12), (t2 + 0.05, t3, b, 0.16), (t3 + 0.05, t4, lower, 0.16), (t4 + 0.05, t5, end, 0.10))
        arm(par, base, path, m)
        carried(piece(cells[0], par, rot=D45), path, -1, t1)
        carried(piece(cells[1], par, rot=D45), path, t2, t3)
        carried(piece((1, 0, 2), par, rot=D45), path, t4, 9)
    for x, y, r in ((-0.38, -0.29, 0.4), (0.42, -0.24, 0.9)):
        plain(red, par, (x, y, S / 2), (0, 0, r))


def check(par):
    """a faulty piece is found, taken to the heap and replaced; then the next one comes out"""
    tt = turntable(par)
    one, two = (0, 0, 2), (0, 1, 2)
    for c in CELLS:
        if c not in (one, two):
            piece(c, tt)
    scan = glow("7dffc0", 9)
    height = way((0, 0, (0, 0, 0.09), 0), (0.0, 0.9, (0, 0, 0.27), 0), (2.2, 3.0, (0, 0, 0.27), 0), (3.1, 3.8, (0, 0, 0.135), 0))
    hoop = ring(scan, 0.27, 0.007, (0, 0, 0.1), par)
    track(hoop, "location", height)
    shine = lamp("POINT", par, (0, -0.33, 0.2), 1.2, (0.5, 1, 0.78), 0.1)
    track(shine, "location", lambda t: height(t) + Vector((0, -0.33, 0.05)))
    # beside the scene, or in front of it where the room is narrow
    heap = Vector((-0.56, -0.12, 0)) if wide else Vector((-0.27, -0.30, 0))
    rnd = random.Random(3)
    pile = [(0, 0, 0), (1, 0, 0), (0, 1, 0), (1, 1, 0), (2, 0, 0), (2, 1, 0), (0.5, 0.5, 1), (1.6, 0.4, 1)]
    if not wide:
        pile = pile[:2]
    for x, y, z in pile:
        p = heap + Vector(((x - 1) * S * 1.12, (y - 0.5) * S * 1.12, S * (0.5 + z)))
        plain(faulty, par, p, (0, 0, rnd.uniform(-0.35, 0.35)))
    A1, A2 = on_table(one), on_table(two)
    drop = heap + (Vector((-0.02, 0, S * 2.5)) if wide else Vector((-S * 0.55, 0, S * 1.5)))
    end = Vector((-0.20, -0.20, 0.42))
    path = way((0, 0, (-0.24, -0.16, 0.44), 0), (0.3, 0.95, A1, 0), (1.0, 1.35, A1 + Vector((-0.02, -0.05, 0.13)), 0), (1.35, 2.0, drop, 0.05), (2.1, 2.95, A2, 0.12), (3.0, 3.8, end, 0.06))
    arm(par, (-0.38, -0.02, 0), path, teal)
    carried(plain(faulty, par, A1, (0, 0, D45)), path, 0.97, 2.05)
    carried(plain(faulty, par, A2, (0, 0, D45)), path, 2.97, 9)
    stock = Vector((0.34, -0.26, S / 2))
    path = way((0, 0, (0.24, -0.18, 0.40), 0), (1.45, 2.15, A1, 0.03), (2.2, 2.85, stock, 0.14), (2.9, 3.8, (0.24, -0.18, 0.40), 0.05))
    arm(par, (0.40, 0.0, 0), path, yellow)
    carried(piece(one, par, rot=D45), path, -1, 2.17)
    carried(piece(two, par, rot=D45), path, 2.87, 9)


def live(par):
    """the finished cube turns to face the visitor"""
    tt = turntable(par)
    for c in CELLS:
        piece(c, tt)
    track(tt, "rotation_euler", lambda t: D45 - math.radians(300) * (1 - out(t, 0.1, 3.3)), 2)


# a room: what happens in it, its wall and floor, its light in a wide and a tall room, the light's
# colour, how large the scene stands in each, how long it takes
ROOMS = {
    "direction": (direction, "c8643c", "8c4426", (5, 5), (1, 0.8, 0.6), (0.896, 0.60), 3.9),
    "plan": (plan, "2458a8", "1b4588", (12, 12), (0.85, 0.92, 1), (1.12, 0.86), 3.3),
    "build": (build, "e6dfd0", "d8d0be", (15, 8), (1, 0.96, 0.9), (1.12, 0.86), 4.1),
    "check": (check, "17605a", "114742", (6, 6), (0.75, 1, 0.92), (1.12, 0.86), 4.0),
    "live": (live, None, "e9cda8", (3.5, 3.5), (1, 0.95, 0.9), (1.456, 1.118), 3.5),
}
if NAME not in ROOMS:
    raise SystemExit(f"Error: no room named {NAME}; there are {', '.join(ROOMS)}")
scene, wall, floor, powers, tint, sizes, seconds = ROOMS[NAME]
H, D = 1.0, 0.95
W = H * WX / HY
power, SCALE = powers[not wide], sizes[not wide]
SHIFT = W * 0.235 + (0.05 if NAME == "check" else 0) if wide else 0  # the check has its heap on the left
STAGE = Vector((SHIFT, 0.06, -H / 2 + 0.006))
CAM_Y, CAM_Z, FAR = -D / 2 - 2.7, 0.20, 2.7
LAST = round(seconds * FPS)
F1 = min(F1, LAST)

paint = mat(wall, 0.95) if wall else gradient([(0, "ffc79a"), (0.45, "f7a98f"), (1, "6fa6dc")], 0.5, 2, -H / 2, H / 2)
box(paint, (W, 0.01, H), (0, D / 2, 0), None, bevel=0)
for x in (-1, 1):
    box(paint, (0.01, D, H), (x * W / 2, 0, 0), None, bevel=0)
box(mat(wall or "8fb4dc", 0.95), (W, D, 0.01), (0, 0, H / 2), None, bevel=0)
box(mat(floor, 0.6), (W, D, 0.01), (0, 0, -H / 2), None, bevel=0)
stage = empty(None, STAGE)
stage.scale = (SCALE,) * 3
scene(stage)
if NAME == "live":
    light_on(lamp("AREA", None, (SHIFT - 0.5, -0.35, 0.40), 0, (1, 0.86, 0.7), 0.3, at=(SHIFT, 0, -0.3)), 7, 0.1, 1.2)
key, fill = (SHIFT - 0.35, -W * 0.25) if wide else (-0.10, 0.12)  # clear of the side walls, or they burn out
lamp("AREA", None, (key, -0.38, 0.44), power, tint, 0.45 if wide else 0.3, at=(SHIFT, 0.05, -0.35))
lamp("AREA", None, (fill, -0.40, 0.44), power * 0.45, tint, 0.5 if wide else 0.3, at=(-W * 0.2, 0.4, 0))
sky = bpy.data.worlds.new("w")
sky.use_nodes = True
sky.node_tree.nodes["Background"].inputs[0].default_value = (0.5, 0.55, 0.65, 1)
sky.node_tree.nodes["Background"].inputs[1].default_value = 0.10
sc.world = sky
# the camera looks straight in and is shifted, so the room's front edge is the picture's edge
c = bpy.data.cameras.new("cam")
c.sensor_width = c.sensor_height = 36
c.sensor_fit = "HORIZONTAL" if wide else "VERTICAL"
c.lens = 36 * FAR / max(W, H)
c.shift_y = -CAM_Z / max(W, H)
sc.camera = link(bpy.data.objects.new("cam", c), None, (0, CAM_Y, CAM_Z), (math.pi / 2, 0, 0))

frames = sorted({*range(F0, F1 + 1, ST), F1})
bake(frames)
cycles(SPP, WX, HY)
sc.render.film_transparent = False
for f in frames:
    t = time.time()
    sc.frame_set(f)
    shoot(f"{OUT}{f:04d}.png")
    print("FRAME", f, round(time.time() - t, 1), flush=True)
