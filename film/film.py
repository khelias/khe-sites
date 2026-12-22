"""The landing's opening: the closed KHE cube comes apart into eight boxes that land on the page's grid.
render.sh runs it: SHAPE OUT W H SAMPLES FIRST LAST STEP, where SHAPE is wide, tall or world:NAME (one box alone),
and OUT is a prefix under film/out/. A frame that is already there is not rendered again."""

import json
import math
import os
import sys
import time

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import worlds
from kit import *

A = sys.argv[sys.argv.index("--") + 1 :]
SHAPE, OUT = A[0], str(OUT_DIR / A[1])
WX, HY, SPP, F0, F1, ST = map(int, A[2:8])
solo = SHAPE[6:] if SHAPE.startswith("world:") else None
D2 = math.radians


# the letters of @khelias/ui's mark.svg, K on the top, H on the left, E on the right, side by side in one picture
def letters():
    n = 1024
    st = [
        [[(0.3, 0.24), (0.3, 0.76)], [(0.7, 0.24), (0.33, 0.5), (0.7, 0.76)]],
        [[(0.3, 0.24), (0.3, 0.76)], [(0.7, 0.24), (0.7, 0.76)], [(0.3, 0.5), (0.7, 0.5)]],
        [
            [(0.32, 0.24), (0.32, 0.76)],
            [(0.32, 0.24), (0.7, 0.24)],
            [(0.32, 0.5), (0.62, 0.5)],
            [(0.32, 0.76), (0.7, 0.76)],
        ],
    ]
    u, v = np.meshgrid((np.arange(n) + 0.5) / n, (np.arange(n) + 0.5) / n)
    A = []
    for L in st:
        d = np.full((n, n), 9.0)
        for s in L:
            for p, q in zip(s, s[1:]):
                p, q = np.array(p), np.array(q)
                w = q - p
                t = np.clip(((u - p[0]) * w[0] + (v - p[1]) * w[1]) / (w @ w), 0, 1)
                d = np.minimum(d, np.hypot(u - p[0] - t * w[0], v - p[1] - t * w[1]))
        A.append(np.clip((0.09 - d) * n / 1.5 + 0.5, 0, 1))
    a = np.hstack(A)[::-1]
    im = bpy.data.images.new("letters", 3 * n, n, float_buffer=False)
    im.colorspace_settings.name = "Non-Color"
    px = np.ones((n, 3 * n, 4), np.float32)
    px[:, :, :3] = a[:, :, None]
    im.pixels.foreach_set(px.ravel())
    im.pack()
    return im


def shell_mat():
    m = mat("d12839", 0.30, coat=0.5, name="shell")
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    L = nt.links.new
    uv = nt.nodes.new("ShaderNodeUVMap")
    uv.uv_map = "UV"
    t = nt.nodes.new("ShaderNodeTexImage")
    t.image = letters()
    t.extension = "CLIP"
    mx = nt.nodes.new("ShaderNodeMix")
    mx.data_type = "RGBA"
    mx.inputs["A"].default_value = lin("d12839")
    mx.inputs["B"].default_value = lin("f6f6f2")
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.6
    bp.inputs["Distance"].default_value = 0.006
    L(uv.outputs[0], t.inputs[0])
    L(t.outputs[0], mx.inputs["Factor"])
    L(mx.outputs["Result"], b.inputs["Base Color"])
    L(t.outputs[0], bp.inputs["Height"])
    L(bp.outputs[0], b.inputs["Normal"])
    return m


SH = shell_mat()
INN = mat("2a1216", 0.7)


def shell(par, p, th):
    """an open-front box; its outer faces carry their part of the letters, by where they sit in the closed cube"""
    a, b = 0.496, 0.464
    M = Matrix.Rotation(th, 3, "Z")
    bm = bmesh.new()
    uvl = bm.loops.layers.uv.new("UV")
    V = lambda x, y, z: bm.verts.new((x, y, z))
    o = {}
    i = {}
    for x in (-1, 1):
        for y in (-1, 1):
            for z in (-1, 1):
                o[x, y, z] = V(x * a, y * a, z * a)
                i[x, y, z] = V(x * b, -a if y < 0 else b, z * b)
    quads = [
        ((-1, 1, -1), (-1, 1, 1), (1, 1, 1), (1, 1, -1)),
        ((-1, -1, -1), (-1, -1, 1), (-1, 1, 1), (-1, 1, -1)),
        ((1, 1, -1), (1, 1, 1), (1, -1, 1), (1, -1, -1)),
        ((-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)),
        ((-1, 1, -1), (1, 1, -1), (1, -1, -1), (-1, -1, -1)),
    ]
    for q in quads:
        f = bm.faces.new([o[k] for k in q])
        f.normal_update()
        c = M @ f.calc_center_median() + p
        n = M @ f.normal
        for l in f.loops:
            w = M @ l.vert.co + p
            g = None
            if n.z > 0.9 and c.z > 0.9:
                g = ((w.x + 1) / 2, (1 - w.y) / 2, 0)
            elif n.x < -0.9 and c.x < -0.9:
                g = ((1 - w.y) / 2, (1 - w.z) / 2, 1)
            elif n.y < -0.9 and c.y < -0.9:
                g = ((w.x + 1) / 2, (1 - w.z) / 2, 2)
            l[uvl].uv = ((g[0] + g[2]) / 3, 1 - g[1]) if g else (-1, -1)
        f = bm.faces.new([i[k] for k in reversed(q)])
        f.material_index = 1
        for l in f.loops:
            l[uvl].uv = (-1, -1)
    fr = [(-1, -1, -1), (1, -1, -1), (1, -1, 1), (-1, -1, 1)]
    for k in range(4):
        f = bm.faces.new((o[fr[k]], o[fr[(k + 1) % 4]], i[fr[(k + 1) % 4]], i[fr[k]]))
        for l in f.loops:
            l[uvl].uv = (-1, -1)
    ob = fin(bm, SH, "shell", par, (0, 0, 0), (0, 0, 0), bevel=0.016, seg=4)
    ob.data.materials.append(INN)
    return ob


# which small cube holds which world: its place in the closed cube, the turn that hides its opening inside
X = 0.5
PL = [
    ((-X, X, X), 0),
    ((-X, -X, X), 90),
    ((X, -X, X), -90),
    ((X, X, X), -90),
    ((-X, X, -X), 0),
    ((-X, -X, -X), 90),
    ((X, -X, -X), -90),
    ((X, X, -X), -90),
]
wide = SHAPE != "tall"
# the landing's own grid, in the plane of the boxes' fronts: the frame is W x H units, a box is 1
W_, H_ = (6.05, 6.05 * 820 / 1440) if wide else (2.6, 2.6 * 1040 / 390)


def spot(i):
    if wide:
        c, r = i % 4, i // 4
        return Vector(((c - 1.5) * 1.331, 0, H_ * (0.5 - (0.305 if r == 0 else 0.722)))), -D2(4.5) * (c - 1.5)
    c, r = i % 2, i // 2
    return Vector(((c - 0.5) * 1.25, 0, H_ * (0.5 - (188 + 75 + 208 * r) / 1040))), -D2(5) * (c - 0.5) * 2


C0 = D2(45)
T0, T1 = 0.75, 2.55
wake = [2.35, 2.6, 2.8, 3.0, 2.7, 2.9, 3.1, 3.3]
root = empty()
cast = list(zip(PL, worlds.WORLDS))
if solo:  # a project past the eighth has no place in the cube and borrows one
    cast = [(PL[i % 8], fn) for i, fn in enumerate(worlds.WORLDS) if fn.__name__ == solo]
    if not cast:
        raise SystemExit(f"Error: no world named {solo} in worlds.py")
for i, ((p, th), fn) in enumerate(cast):
    p = Vector(p)
    th = D2(th)
    E = empty(root)
    shell(E, p, th)
    q, yw = spot(i)
    a0 = C0 + th
    a0 = (a0 + math.pi) % (2 * math.pi) - math.pi
    if solo:
        E.location = (0, 0, 0)
        wake[i] = -3
    else:
        d = 0.045 * [1, 4, 5, 2, 0, 3, 6, 7][i]
        Rz = Matrix.Rotation(C0, 3, "Z")
        c0 = Rz @ p
        out_ = Rz @ Vector((p.x, p.y, p.z)).normalized()

        def loc(t, c0=c0, q=q, o=out_, d=d, i=i):
            br = 0.055 * ss(t, 0.35, 0.8) * (1 - ss(t, T0 + d, T1 + d))
            k = ss(t, T0 + d, T1 + d)
            b = math.sin(math.pi * k)
            v = (c0 + o * br).lerp(q, k) + o * b * (0.24 if wide else 0.02)
            v.y -= b * [-0.1, 0.2, 0.8, -0.8, -0.4, 0.1, 0.6, -0.7][i]
            return v

        track(E, "location", loc)
        track(
            E,
            "rotation_euler",
            lambda t, a0=a0, yw=yw, d=d: a0 + (yw - a0) * ss(t, T0 + d * 0.6, T1 + d * 0.8),
            2,
        )
        track(
            E,
            "rotation_euler",
            lambda t, d=d, i=i: D2(10) * (1 if i % 2 else -1) * math.sin(math.pi * ss(t, T0 + d, T1 + d)),
            1,
        )
    fn(empty(E, (0, 0, -0.464)), wake[i])
if solo:
    cam = dict(loc=lambda t: (0.35, -2.55, 0.42), at=lambda t: (0, 0, 0), lens=62)
elif wide:
    k = lambda t: ss(t, T0 - 0.1, T1 + 0.25)
    E0, E1 = Vector((0, -0.5 - W_ * 50 / 36, 0.18)), Vector((0, 0, 0))
    cam = dict(
        loc=lambda t: Vector((0, -9.0, 5.9)).lerp(E0, k(t)),
        at=lambda t: Vector((0, 0, 0.02)).lerp(E1, k(t)),
        lens=50,
    )
else:
    k = lambda t: ss(t, T0 - 0.1, T1 + 0.25)
    E0 = Vector((0, -0.5 - H_ * 110 / 36, 0.22))
    cam = dict(
        loc=lambda t: Vector((0, -24.6, 13.0)).lerp(E0, k(t)),
        at=lambda t: Vector((0, 0, -1.45)).lerp(Vector((0, 0, 0)), k(t)),
        lens=110,
    )
c = bpy.data.cameras.new("cam")
c.lens = cam["lens"]
c.sensor_width = c.sensor_height = 36
c.sensor_fit = "HORIZONTAL" if SHAPE != "tall" else "VERTICAL"
co = link(bpy.data.objects.new("cam", c))
sc.camera = co
track(co, "location", lambda t: Vector(cam["loc"](t)))
co.rotation_mode = "QUATERNION"
track(
    co,
    "rotation_quaternion",
    lambda t: (Vector(cam["at"](t)) - Vector(cam["loc"](t))).to_track_quat("-Z", "Y"),
)
# the studio: a big soft key, two rims that draw the red edges out of the dark, a little fill
lamp("AREA", None, (-3.6, -5.2, 5.6), 760, (1, 0.95, 0.90), 2.2, at=(0, 0, 0))
lamp("AREA", None, (5.2, -2.2, 1.6), 70, (0.80, 0.88, 1), 2.6, at=(0, 0, 0))
lamp("AREA", None, (-4.6, 3.8, 2.6), 360, (1, 0.55, 0.5), 2.4, at=(0, 0, 0))
lamp("AREA", None, (3.6, 4.2, 3.8), 360, (0.75, 0.82, 1), 2.4, at=(0, 0, 0))
w = bpy.data.worlds.new("w")
w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (0.5, 0.55, 0.65, 1)
w.node_tree.nodes["Background"].inputs[1].default_value = 0.07
sc.world = w
if not solo:  # where each box lands, as shares of the frame, for the page's links
    from bpy_extras.object_utils import world_to_camera_view as pv

    sc.render.resolution_x, sc.render.resolution_y = WX, HY
    bake([199, 200, 201])
    sc.frame_set(200)
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    R_ = []
    for E in root.children:
        q = [
            pv(sc, co, E.matrix_world @ Vector((x * 0.496, -0.496, z * 0.496)))
            for x in (-1, 1)
            for z in (-1, 1)
        ]
        R_.append(
            [
                round(100 * v, 2)
                for v in (
                    min(p.x for p in q),
                    1 - max(p.y for p in q),
                    max(p.x for p in q) - min(p.x for p in q),
                    max(p.y for p in q) - min(p.y for p in q),
                )
            ]
        )
    (HERE / f"spots-{SHAPE}.json").write_text(json.dumps(R_) + "\n")
frames = list(range(F0, F1 + 1, ST))
bake(range(max(0, F0 - 1), F1 + 2) if ST == 1 else sorted({x for f in frames for x in (f - 1, f, f + 1)}))
sc.render.engine = "CYCLES"
pr = bpy.context.preferences.addons["cycles"].preferences
for kd in ("OPTIX", "METAL", "CUDA"):
    try:
        pr.compute_device_type = kd
    except TypeError:
        continue
    pr.get_devices()
    on = [d for d in pr.devices if d.type == kd]
    if on:
        for d in pr.devices:
            d.use = d.type == kd
        sc.cycles.device = "GPU"
        print("GPU", kd)
        break
sc.cycles.samples = SPP
sc.cycles.use_adaptive_sampling = True
sc.cycles.adaptive_threshold = 0.03
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 6
sc.cycles.diffuse_bounces = 3
sc.cycles.transparent_max_bounces = 12
sc.cycles.sample_clamp_indirect = 6
sc.render.use_persistent_data = False  # kept data lost the boxes' back walls in long runs
sc.render.film_transparent = True
sc.render.use_motion_blur = False
sc.render.resolution_x, sc.render.resolution_y = WX, HY
sc.render.fps = FPS
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
sc.view_settings.exposure = 0.25
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"


def shoot(fp):
    if os.path.exists(fp):
        return
    sc.render.filepath = fp
    bpy.ops.render.render(write_still=True)


for f in frames:
    t = time.time()
    if (
        ST == 1 and T0 + 0.1 <= f / FPS <= T1 + 0.12
    ):  # the flight: four moments inside the shutter, averaged by enc.py
        sc.cycles.samples = max(8, SPP // 3)
        for k in range(4):
            sc.frame_set(f, subframe=k * 0.13)
            shoot(f"{OUT}{f:04d}_{k}.png")
        sc.cycles.samples = SPP
    else:
        sc.frame_set(f)
        shoot(f"{OUT}{f:04d}.png")
    print("FRAME", f, round(time.time() - t, 1), flush=True)
