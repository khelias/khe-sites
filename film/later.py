"""The worlds that joined the landing after the first eight (worlds.py), built the same way: Lallipall himself, the snow
globe of kuul.khe.ee and Taskukodu's printed house."""

import json
import math
import random

import bmesh
import bpy
import worlds
from kit import *
from mathutils import Vector

R = random.Random(5)
W = worlds.W


def lallipall(par, t0):
    """Lallipall himself over a sum, in the forest of his games; his model is khe-study's (README.md)"""
    worlds.back(gradient([(0, "f4e6c8"), (0.35, "cfe3ea"), (1, "3f8fd0")], 0.6, lo=-0.35, hi=0.45), par)
    f = lambda x, y: 0.03 + 0.10 * ss(y, -0.12, W) + 0.018 * math.sin(x * 7 + 1) * ss(y, -0.2, 0.3)
    n = 60
    g = [(-W + 2 * W * i / n, -W + 2 * W * j / n) for j in range(n + 1) for i in range(n + 1)]
    me = bpy.data.meshes.new("grass")
    me.from_pydata(
        [(x, y, f(x, y)) for x, y in g],
        [],
        [(a, a + 1, a + n + 2, a + n + 1) for j in range(n) for a in range(j * (n + 1), j * (n + 1) + n)],
    )
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    me.materials.append(mat("6fa544", 0.95, bump=0.5, scale=90))
    link(bpy.data.objects.new("grass", me), par)
    box(mat("6b4a33", 0.95), (2 * W, 0.006, 0.03), (0, -W + 0.003, 0.015), par, bevel=0)
    r = random.Random(4)
    fir = [mat(c, 0.9) for c in ("2f6b46", "3b7d4c", "27583d")]
    leaf = [mat(c, 0.85) for c in ("e39a3b", "d9702f", "e8bf4a")]
    bark = mat("6a4a34", 0.9)
    for y, k, lo, hi in ((0.40, 11, 0.34, 0.46), (0.28, 8, 0.28, 0.38), (0.15, 6, 0.20, 0.28)):
        for i in range(k):
            x = -W + 0.05 + (2 * W - 0.10) * (i + r.uniform(0.2, 0.8)) / k
            if y < 0.2 and abs(x) < 0.24:
                continue
            z, h = f(x, y), r.uniform(lo, hi)
            if r.random() < 0.3:
                cyl(mat("eee7da", 0.8), 0.007, h * 0.6, (x, y, z + h * 0.3), par)
                c = r.choice(leaf)
                for dx, dz, q in ((0, 0.84, 0.13), (-0.10, 0.66, 0.15), (0.11, 0.62, 0.15), (0, 0.52, 0.14)):
                    ball(c, h * q, (x + h * dx, y, z + h * dz), par, n=20)
                continue
            cyl(bark, 0.010, h * 0.2, (x, y, z + h * 0.08), par)
            c = r.choice(fir)
            for q in range(4):
                cyl(c, h * (0.25 - 0.045 * q), h * 0.36, (x, y, z + h * (0.30 + 0.18 * q)), par, r2=0, n=14)
    wd = mat("ecd2a4", 0.55, bump=0.25, scale=18)

    def block(s, x, y, z, c, sz, rz):
        b = empty(par, (x, y, z), (0, 0, rz))
        box(wd, (sz,) * 3, (0, 0, sz / 2), b, bevel=0.010)
        text(s, sz * 1.02, mat(c, 0.45), b, (0, -sz / 2 - 0.001, sz * 0.49), ex=0.003)

    for i, (s, c) in enumerate([("3", "14713a"), ("+", "22333b"), ("4", "1d4fa3"), ("=", "22333b"), ("7", "b3161f")]):
        block(s, -0.335 + 0.1675 * i, -0.31, 0.03, c, 0.150, r.uniform(-0.09, 0.09))
    laughs = 8  # his face, by its place in khe-study's art/him-model.ts
    model = OUT_DIR / f"him/none@{laughs}.glb"
    if not model.exists():
        raise SystemExit(f"Error: no {model}; README.md says how khe-study writes it")
    o = empty(par, (0.02, -0.10, 0.455), (0.06, -0.14, 0.10))
    o.scale = (0.235 / 0.78,) * 3
    # he bounces twice as the box wakes, and stays in the air
    track(o, "location", lambda t: 0.455 - 0.10 * abs(math.sin(max(0, t - t0) * 4.2)) * (1 - ss(t, t0, t0 + 2.6)), 2)
    was, had = set(bpy.data.objects), set(bpy.data.materials)
    bpy.ops.import_scene.gltf(filepath=str(model))
    for q in set(bpy.data.objects) - was:
        if q.parent is None:
            q.parent = o
    for m in set(bpy.data.materials) - had:
        b = m.node_tree and m.node_tree.nodes.get("Principled BSDF")
        if b and not b.inputs["Base Color"].links:
            v = b.inputs["Base Color"].default_value
            if max(v[:3]) >= 0.3:  # the film pales a colour that the game shows as it is
                b.inputs["Base Color"].default_value = (*(x**1.6 for x in v[:3]), 1)
    light_on(lamp("AREA", par, (-0.30, -0.40, 0.88), 6.5, (1, 0.93, 0.80), 0.30, at=(0, 0.1, 0.25)), 6.5, t0 - 0.2)
    light_on(lamp("AREA", par, (0.30, -0.455, 0.60), 3, (1, 0.97, 0.92), 0.3, at=(0, -0.1, 0.2)), 3, t0 - 0.2)


def glass():
    m = bpy.data.materials.new("glass")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    L = nt.links.new
    o = nt.nodes.new("ShaderNodeOutputMaterial")
    mx = nt.nodes.new("ShaderNodeMixShader")
    t = nt.nodes.new("ShaderNodeBsdfTransparent")
    g = nt.nodes.new("ShaderNodeBsdfGlossy")
    g.inputs["Roughness"].default_value = 0.03
    f = nt.nodes.new("ShaderNodeLayerWeight")
    f.inputs[0].default_value = 0.22
    r = nt.nodes.new("ShaderNodeMath")
    r.operation = "MULTIPLY_ADD"
    r.inputs[1].default_value = 0.75
    r.inputs[2].default_value = 0.035
    L(f.outputs["Fresnel"], r.inputs[0])
    L(r.outputs[0], mx.inputs[0])
    L(t.outputs[0], mx.inputs[1])
    L(g.outputs[0], mx.inputs[2])
    L(mx.outputs[0], o.inputs[0])
    return m


def lathe(pts, m, par, n=96):
    bm = bmesh.new()
    rows = []
    for r, z in pts:
        rows.append(
            [bm.verts.new((r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), z)) for k in range(n)]
        )
    for a, b in zip(rows, rows[1:]):
        for k in range(n):
            bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    bm.faces.new(rows[-1])
    bm.faces.new(list(reversed(rows[0])))
    return fin(bm, m, "lathe", par, (0, 0, 0), (0, 0, 0), smooth=True)


SNOW = mat("dfe6f3", 0.85, bump=0.25, scale=90, sub=0.15)
WHITE, IRON = mat("f6f1e4", 0.45), mat("2b2e33", 0.4)


def prism(m, w, d, z0, h, par, over=0, th=None):
    """a gable roof whose ridge runs along x; th gives a slab over it"""
    x, y = w / 2 + over, d / 2 + over
    k = h / (d / 2)
    drop = over * k
    bm = bmesh.new()
    if th is None:
        p = [(-y, z0), (y, z0), (0, z0 + h)]
    else:
        p = [
            (-y, z0 - drop),
            (0, z0 + h),
            (y, z0 - drop),
            (y, z0 - drop + th),
            (0, z0 + h + th * 1.15),
            (-y, z0 - drop + th),
        ]
    a = [bm.verts.new((-x, q[0], q[1])) for q in p]
    b = [bm.verts.new((x, q[0], q[1])) for q in p]
    n = len(p)
    if n == 3:
        bm.faces.new(a)
        bm.faces.new(list(reversed(b)))
    else:
        for s, e in ((a, 1), (b, -1)):
            for q in ((0, 1, 4, 5), (1, 2, 3, 4)):
                bm.faces.new([s[i] for i in q][::e])
    for i in range(n):
        bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return fin(bm, m, "roof", par, (0, 0, 0), (0, 0, 0), bevel=0.006 if th else 0)


def window(par, x, y, z, turn=0, w=0.15, h=0.2):
    e = empty(par, (x, y, z), (0, 0, turn))
    box(WHITE, (w + 0.05, 0.03, h + 0.05), (0, 0, 0), e, bevel=0.004)
    box(glow("ffa733", 5), (w, 0.012, h), (0, -0.014, 0), e, bevel=0)
    box(WHITE, (0.018, 0.012, h), (0, -0.022, 0), e, bevel=0)
    box(WHITE, (w, 0.012, 0.018), (0, -0.022, 0.02), e, bevel=0)
    box(SNOW, (w + 0.07, 0.05, 0.025), (0, -0.015, -h / 2 - 0.02), e, bevel=0.01)


def cottage(par, colour, door):
    w, d, h, r = 1.02, 0.66, 0.42, 0.36
    m = mat(colour, 0.55, coat=0.1)
    box(mat("8d8a86", 0.8), (w + 0.02, d + 0.02, 0.08), (0, 0, 0.03), par)
    box(m, (w, d, h), (0, 0, h / 2 + 0.05), par, bevel=0.004)
    for k in range(9):  # the boards
        box(mat(colour, 0.65), (w + 0.012, d + 0.012, 0.006), (0, 0, 0.09 + k * 0.042), par, bevel=0.002)
    for x in (-1, 1):
        for y in (-1, 1):
            box(WHITE, (0.045, 0.045, h), (x * w / 2, y * d / 2, h / 2 + 0.05), par, bevel=0.004)
    z = h + 0.05
    prism(m, w, d, z, r, par)
    prism(mat("3b3f46", 0.6), w, d, z, r, par, 0.07, 0.02)
    s = empty(par, (0, 0, 0.018))
    prism(SNOW, w, d, z, r, s, 0.085, 0.075)
    window(par, -0.33, -d / 2, 0.29)
    window(par, 0.33, -d / 2, 0.29)
    window(par, w / 2, -0.02, 0.29, math.pi / 2)
    window(par, w / 2, 0, 0.60, math.pi / 2, 0.11, 0.13)
    dm = mat(door, 0.35, coat=0.4)
    box(WHITE, (0.2, 0.03, 0.34), (0, -d / 2, 0.23), par)
    box(dm, (0.15, 0.03, 0.31), (0, -d / 2 - 0.012, 0.215), par)
    box(glow("ffc566", 4), (0.09, 0.01, 0.07), (0, -d / 2 - 0.03, 0.31), par, bevel=0)
    ball(mat("e3b34a", 0.25, 1), 0.012, (0.05, -d / 2 - 0.035, 0.21), par)
    box(SNOW, (0.28, 0.14, 0.035), (0, -d / 2 - 0.05, 0.43), par, bevel=0.012)
    box(SNOW, (0.24, 0.14, 0.03), (0, -d / 2 - 0.07, 0.03), par, bevel=0.01)
    box(mat("9c4a35", 0.8), (0.12, 0.12, 0.34), (-0.24, 0.08, z + r * 0.9), par)
    box(SNOW, (0.145, 0.145, 0.04), (-0.24, 0.08, z + r * 0.9 + 0.18), par, bevel=0.012)
    lamp("POINT", par, (0, -d / 2 - 0.25, 0.32), 0.9 * GS, (1, 0.62, 0.28), 0.05)


def tree(par, x, y, h):
    g = mat("2f6b4f", 0.8)
    e = empty(par, (x, y, 0), (0, 0, R.uniform(0, 6)))
    cyl(mat("5b4030", 0.8), 0.03, 0.1, (0, 0, 0.05), e)
    for k in range(4):
        r, z = h * (0.30 - k * 0.058), h * (0.12 + k * 0.215)
        cyl(g, r, h * 0.3, (0, 0, z + h * 0.15), e, r2=r * 0.16, n=14)
        cyl(SNOW, r * 0.80, h * 0.2, (0, 0, z + h * 0.205), e, r2=r * 0.12, n=14)


def snowman(par, x, y):
    e = empty(par, (x, y, 0), (0, 0, 0.35))
    for r, z in ((0.095, 0.08), (0.07, 0.21), (0.052, 0.31)):
        ball(SNOW, r, (0, 0, z), e)
    cyl(IRON, 0.055, 0.008, (0, 0, 0.35), e)
    cyl(IRON, 0.036, 0.06, (0, 0, 0.385), e)
    cyl(mat("d12839", 0.6), 0.058, 0.025, (0, 0, 0.262), e, bevel=0.008)
    cyl(mat("f08a2c", 0.5), 0.011, 0.055, (0, -0.07, 0.31), e, (math.pi / 2, 0, 0), r2=0.001)
    for q in (-1, 1):
        ball(IRON, 0.0075, (q * 0.019, -0.049, 0.325), e, n=12)


FL = -0.8
G = 0.32
PROFILE = [
    (0.985, FL),
    (1.015, FL + 0.01),
    (1.02, FL + 0.03),
    (1.015, FL + 0.055),
    (0.985, FL + 0.07),
    (0.965, FL + 0.085),
    (0.955, FL + 0.2),
    (0.94, FL + 0.28),
    (0.935, FL + 0.315),
    (0.95, FL + 0.335),
    (0.972, FL + 0.35),
    (0.978, FL + 0.37),
    (0.972, FL + 0.392),
    (0.95, -G - 0.03),
    (0.9, -G - 0.025),
]


def snow_globe(par, loc, r, colour, door, t0):
    """a ball of radius r whose base stands at loc"""
    global GS
    GS = r * r * 2.2
    g = empty(par, (loc[0], loc[1], loc[2] - FL * r))
    g.scale = (r,) * 3
    lathe(PROFILE, mat("7a2f1c", 0.32, coat=0.7), g)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.945, minor_radius=0.017, major_segments=96)
    t = bpy.context.object
    t.parent = g
    t.location = (0, 0, -G - 0.018)
    t.data.materials.append(mat("e3b34a", 0.22, 1))
    for p in t.data.polygons:
        p.use_smooth = True
    # a brass plate without words, bent round the base
    bm = bmesh.new()
    n = 20
    rows = []
    for z in (FL + 0.115, FL + 0.285):
        rows.append(
            [
                bm.verts.new((0.974 * math.sin(a), -0.974 * math.cos(a), z))
                for a in (0.42 * (2 * i / n - 1) for i in range(n + 1))
            ]
        )
    for i in range(n):
        bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    pl = fin(bm, mat("e3b34a", 0.24, 1), "plate", g, (0, 0, 0), (0, 0, 0), smooth=True)
    s = pl.modifiers.new("s", "SOLIDIFY")
    s.thickness = 0.014
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=96, v_segments=64, radius=0.998)
    kill = [v for v in bm.verts if v.co.z < -G - 0.03]
    bmesh.ops.delete(bm, geom=kill, context="VERTS")
    s = fin(bm, glass(), "glass", g, (0, 0, 0), (0, 0, 0), smooth=True)
    s.visible_shadow = False
    # the ground swells a little
    pts = [(0.935 * math.cos(a), -G + 0.075 * math.sin(a)) for a in (i * math.pi / 2 / 12 for i in range(12))]
    lathe([(0.935, -G - 0.03)] + pts + [(0.02, -G + 0.075)], SNOW, g)
    s = empty(g, (0, 0.05, -G + 0.055), (0, 0, -0.35))
    s.scale = (0.98,) * 3
    cottage(s, colour, door)
    y = empty(g, (0, 0, -G + 0.05))
    spots = [
        (-0.74, 0.1, 0.55),
        (-0.62, 0.42, 0.72),
        (-0.34, 0.66, 0.8),
        (0.02, 0.76, 0.85),
        (0.36, 0.66, 0.74),
        (0.64, 0.40, 0.66),
        (0.77, 0.08, 0.5),
        (-0.72, -0.22, 0.36),
        (0.72, -0.24, 0.32),
    ]
    for x, yy, h in spots:
        tree(y, x, yy, h * 0.8)
    snowman(y, -0.40, -0.60)
    fl = mat("ffffff", 0.6, emit=0.5, name="flake")
    air = empty(g)  # somebody shook it: the snow goes round and comes to rest
    track(air, "rotation_euler", lambda t: 1.9 * (1 - out(t, t0 - 0.4, t0 + 3.4)), 2)
    for _ in range(150):
        while True:
            p = Vector([R.uniform(-0.93, 0.93) for _ in range(3)])
            if p.length < 0.93 and p.z > -G + 0.12:
                break
        ball(fl, R.uniform(0.006, 0.013), p, air, n=8)
    lamp("AREA", g, (0.1, -0.3, 0.9), 1.5 * r * r, (0.6, 0.74, 1), 0.5 * r, at=(0, 0, -0.3)).data.use_shadow = True


def planks(par, colour):
    for i in range(4):
        box(
            mat(colour, 0.5, bump=0.25, scale=30, coat=0.15),
            (2 * W, 2 * W / 4 - 0.004, 0.03),
            (0, -W + (i + 0.5) * 2 * W / 4, 0.015),
            par,
            bevel=0.003,
        )


def lights(par):
    """a string of small lights along the back wall"""
    n = int(W / 0.075)
    pts = []
    for i in range(n * 4 + 1):
        x = -W + 2 * W * i / (n * 4)
        sag = 0.07 * (1 - math.cos(2 * math.pi * x / W)) / 2
        pts.append((x, W - 0.03, 0.70 + sag))
    tube(pts, 0.0025, mat("27452f", 0.6), par, smooth=False)
    for p in pts[2::3]:
        ball(glow("ffc46a", 9), 0.010, (p[0], p[1] - 0.006, p[2] - 0.014), par, n=16)


WOOD = mat("c08a4e", 0.55, bump=0.25, scale=14, coat=0.1)


def printed_house(par):
    """the printed house itself, Männi kodu, from the parts khe-makett builds (a private repo: its scripts/build.sh)"""
    asm = sibling("khe-makett") / "makett/asm"
    colours = {"sein": "f1ede4", "katus": "3a3e44", "raam": "2f3338", "alus": "cfc6b4", "raised": "3a3e44"}
    mats = {k: mat(v, 0.55) for k, v in colours.items()}
    # on a low stand, under a lamp of its own
    lamp("AREA", par, (-0.12, -0.34, 0.86), 3.4, (1, 0.88, 0.70), 0.22, at=(0, 0, 0.2))
    turned = empty(par, (0.0, -0.05, 0.115), (0, 0, math.pi - 0.36))
    box(WOOD, (0.84, 0.56, 0.085), (0, 0, -0.043), turned, bevel=0.012)
    sized = empty(turned)
    lo, hi = Vector((1e9,) * 3), Vector((-1e9,) * 3)
    for part in json.loads((asm / "parts.json").read_text())["parts"]:
        bpy.ops.wm.stl_import(filepath=str(asm / f"{part['name']}.stl"))
        o = bpy.context.selected_objects[0]
        me, bands = o.data, part["bands"]
        me.materials.clear()
        for g, _, _ in bands:
            me.materials.append(mats[g])
        of = max if part["band_by"] == "max" else (lambda zs: sum(zs) / len(zs))
        for f in me.polygons:
            z = of([me.vertices[k].co.z for k in f.vertices])
            f.material_index = sum(z > start for _, start, _ in bands[1:])
        for b in o.bound_box:
            lo, hi = Vector(map(min, lo, b)), Vector(map(max, hi, b))
        o.parent = sized
    k = 0.79 / (hi.x - lo.x)
    sized.scale = (k,) * 3
    sized.location = (-k * (lo.x + hi.x) / 2, -k * (lo.y + hi.y) / 2, -k * lo.z)


def sign(par):
    """a board on two strings before the opening; the page writes its word on it"""
    y, z, w, h = -0.47, 0.715, 0.58, 0.20
    for x in (-1, 1):
        tube(
            [(x * (w / 2 - 0.04), y, 0.93), (x * (w / 2 - 0.04), y, z + h / 2 - 0.01)],
            0.004,
            mat("e9e2d2", 0.7),
            par,
            smooth=False,
        )
        ball(mat("e3b34a", 0.25, 1), 0.009, (x * (w / 2 - 0.04), y - 0.012, z + h / 2 - 0.022), par)
    box(WOOD, (w, 0.022, h), (0, y, z), par, bevel=0.012)
    box(mat("f6f1e4", 0.6), (w - 0.035, 0.006, h - 0.035), (0, y - 0.011, z), par, bevel=0.003, name="board")


def awake(par, t0, known):
    """the lamps and small lights that came since `known` go on as the box wakes, and two lamps that every such box has"""
    lamp("AREA", par, (-0.2, -0.40, 0.88), 3.2, (1, 0.90, 0.76), 0.35, at=(0, 0.1, 0.3))
    lamp("AREA", par, (0.42, -0.3, 0.75), 2, (0.8, 0.88, 1), 0.25, at=(0, 0.1, 0.3))
    for o in [o for o in bpy.data.objects if o.type == "LIGHT" and o not in known]:
        light_on(o, o.data.energy, t0 - 0.2)
    for m in set(bpy.data.materials) - known:
        b = m.node_tree and m.node_tree.nodes.get("Principled BSDF")
        if b and b.inputs["Emission Strength"].default_value:
            emit_on(m, b.inputs["Emission Strength"].default_value, t0 - 0.2)


def globe(par, t0):
    known = {*bpy.data.objects, *bpy.data.materials}
    worlds.back(mat("b4566a", 0.9), par)
    planks(par, "8a5a34")
    lights(par)
    snow_globe(par, (0, -0.05, 0.03), 0.385, "e8b93a", "d12839", t0)
    awake(par, t0, known)


def makett(par, t0):
    known = {*bpy.data.objects, *bpy.data.materials}
    worlds.back(mat("4f9ec4", 0.9), par)
    planks(par, "a98a63")
    printed_house(par)
    sign(par)
    awake(par, t0, known)
