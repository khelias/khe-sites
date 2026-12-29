"""The modelling, light and movement helpers the films' scenes share."""

import math
import os
import subprocess
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Vector

HERE = Path(__file__).resolve().parent
OUT_DIR = HERE / "out"


def sibling(repo):
    """a checkout beside the main khe-sites one, found from a worktree too; KHE_REPOS names another place"""
    repos = os.environ.get("KHE_REPOS")
    if not repos:
        git = ["git", "-C", str(HERE), "rev-parse", "--path-format=absolute", "--git-common-dir"]
        repos = Path(subprocess.run(git, capture_output=True, text=True, check=True).stdout.strip()).parent.parent
    path = Path(repos) / repo
    if not path.exists():
        raise SystemExit(f"Error: no {repo} checkout at {path}; set KHE_REPOS to the folder it is in")
    return path


bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
FPS = 30


def lin(h):
    h = h.lstrip("#")
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return tuple(f(int(h[i : i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)


_m = {}


def mat(h, rough=0.5, metal=0, spec=0.5, emit=0, bump=0, scale=60, coat=0, name=None, sub=0):
    k = (h, rough, metal, spec, emit, bump, scale, coat, name, sub)
    if k in _m:
        return _m[k]
    m = bpy.data.materials.new(name or "m" + h)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(h)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Specular IOR Level"].default_value = spec
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.12
    if sub:
        b.inputs["Subsurface Weight"].default_value = sub
        b.inputs["Subsurface Radius"].default_value = (0.05, 0.03, 0.02)
    if emit:
        b.inputs["Emission Color"].default_value = lin(h)
        b.inputs["Emission Strength"].default_value = emit
    if bump:
        tc = nt.nodes.new("ShaderNodeTexCoord")
        n = nt.nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = scale
        n.inputs["Detail"].default_value = 6
        bp = nt.nodes.new("ShaderNodeBump")
        bp.inputs["Strength"].default_value = bump
        bp.inputs["Distance"].default_value = 0.004
        nt.links.new(tc.outputs["Object"], n.inputs[0])
        nt.links.new(n.outputs[0], bp.inputs["Height"])
        nt.links.new(bp.outputs[0], b.inputs["Normal"])
    _m[k] = m
    return m


def estr(m):
    return m.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]


def glow(h, k, name=None):
    m = bpy.data.materials.new(name or "g" + h)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0, 0, 0, 1)
    b.inputs["Emission Color"].default_value = lin(h)
    b.inputs["Emission Strength"].default_value = k
    return m


def gradient(stops, k=1, axis=2, lo=0, hi=1, name="grad"):
    """an emissive wall whose colour runs over the object's own axis"""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0, 0, 0, 1)
    b.inputs["Roughness"].default_value = 1
    b.inputs["Specular IOR Level"].default_value = 0
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sp = nt.nodes.new("ShaderNodeSeparateXYZ")
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs[1].default_value = lo
    mr.inputs[2].default_value = hi
    r = nt.nodes.new("ShaderNodeValToRGB")
    r.color_ramp.interpolation = "EASE"
    while len(r.color_ramp.elements) < len(stops):
        r.color_ramp.elements.new(0.5)
    for e, (p, c) in zip(r.color_ramp.elements, stops):
        e.position = p
        e.color = lin(c)
    L = nt.links.new
    L(tc.outputs["Object"], sp.inputs[0])
    L(sp.outputs[axis], mr.inputs[0])
    L(mr.outputs[0], r.inputs[0])
    L(r.outputs[0], b.inputs["Emission Color"])
    L(r.outputs[0], b.inputs["Base Color"])
    b.inputs["Emission Strength"].default_value = k
    return m


def link(o, par=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=None):
    sc.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = rot
    if scale is not None:
        o.scale = (scale,) * 3 if isinstance(scale, (int, float)) else scale
    if par:
        o.parent = par
    return o


def empty(par=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    return link(bpy.data.objects.new("e", None), par, loc, rot)


def group(loc, turn=0, par=None, size=1):
    e = empty(par, loc, turn if isinstance(turn, tuple) else (0, 0, turn))
    e.scale = size if isinstance(size, tuple) else (size,) * 3
    return e


def fin(bm, m, name, par, loc, rot, smooth=False, bevel=0, seg=3):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.materials.append(m)
    if smooth:
        me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    o = link(bpy.data.objects.new(name, me), par, loc, rot)
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width = bevel
        b.segments = seg
        b.limit_method = "ANGLE"
        b.harden_normals = True
        me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    return o


def box(m, size, loc, par, rot=(0, 0, 0), bevel=0.004, name="box"):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    return fin(bm, m, name, par, loc, rot, bevel=bevel)


def cyl(m, r, h, loc, par, rot=(0, 0, 0), r2=None, n=40, bevel=0, name="cyl"):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h)
    o = fin(bm, m, name, par, loc, rot, bevel=bevel)
    for p in o.data.polygons:
        p.use_smooth = len(p.vertices) <= 4
    return o


def ball(m, r, loc, par, scale=(1, 1, 1), n=32, name="ball"):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=n // 2, radius=r)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    return fin(bm, m, name, par, loc, (0, 0, 0), smooth=True)


def cut(poly, y, m, par, th=0.006, bevel=0.0015, shadow=True, loc=(0, 0)):
    """a sheet of cut paper standing in the xz plane"""
    c = bpy.data.curves.new("cut", "CURVE")
    c.dimensions = "2D"
    c.fill_mode = "BOTH"
    c.extrude = th
    c.bevel_depth = bevel
    c.bevel_resolution = 1
    for p in poly if isinstance(poly[0][0], (tuple, list)) else [poly]:
        s = c.splines.new("POLY")
        s.points.add(len(p) - 1)
        s.use_cyclic_u = True
        for i, (x, z) in enumerate(p):
            s.points[i].co = (x, z, 0, 1)
    c.materials.append(m)
    o = link(bpy.data.objects.new("cut", c), par, (loc[0], y, loc[1]), (math.pi / 2, 0, 0))
    o.visible_shadow = shadow
    return o


def tube(pts, r, m, par, loc=(0, 0, 0), smooth=True, res=8):
    c = bpy.data.curves.new("tube", "CURVE")
    c.dimensions = "3D"
    c.bevel_depth = r
    c.bevel_resolution = 4
    c.use_fill_caps = True
    c.resolution_u = res
    s = c.splines.new("NURBS" if smooth else "POLY")
    s.points.add(len(pts) - 1)
    for i, p in enumerate(pts):
        s.points[i].co = (*p, 1)
    if smooth:
        s.use_endpoint_u = True
        s.order_u = 4
    c.materials.append(m)
    return link(bpy.data.objects.new("tube", c), par, loc)


FONT = None


def text(s, size, m, par, loc, rot=(math.pi / 2, 0, 0), ex=0.006):
    global FONT
    if FONT is None:
        FONT = bpy.data.fonts.load("/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf")
    c = bpy.data.curves.new("t", "FONT")
    c.body = s
    c.font = FONT
    c.size = size
    c.extrude = ex
    c.bevel_depth = 0.0015
    c.align_x = "CENTER"
    c.align_y = "CENTER"
    c.materials.append(m)
    return link(bpy.data.objects.new("t", c), par, loc, rot)


def stl(path, m, par, scale, loc=(0, 0, 0), rot=(0, 0, 0), centre=True):
    d = Path(path).read_bytes()
    n = int.from_bytes(d[80:84], "little")
    a = (
        np.frombuffer(d, np.dtype([("n", "<3f4"), ("v", "<9f4"), ("a", "<u2")]), n, 84)["v"]
        .reshape(-1, 3)
        .astype(float)
    )
    u, ix = np.unique(a.round(4), axis=0, return_inverse=True)
    if centre is True:
        centre = ((u[:, 0].min() + u[:, 0].max()) / 2, (u[:, 1].min() + u[:, 1].max()) / 2, u[:, 2].min())
    u = (u - np.array(centre)) * scale
    f = [t for t in ix.reshape(-1, 3).tolist() if len(set(t)) == 3]
    me = bpy.data.meshes.new("stl")
    me.from_pydata(u.tolist(), [], f)
    me.update()
    me.materials.append(m)
    return link(bpy.data.objects.new("stl", me), par, loc, rot), centre


def lamp(kind, par, loc, power, col=(1, 1, 1), size=0.1, rot=(0, 0, 0), at=None):
    l = bpy.data.lights.new("l", kind)
    l.energy = power
    l.color = col
    if kind == "AREA":
        l.size = size
    elif kind != "SUN":
        l.shadow_soft_size = size
    o = link(bpy.data.objects.new("l", l), par, loc, rot)
    if at is not None:
        o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    o.visible_camera = False
    return o


# movement: fn(t seconds) sampled at each frame
TR = []


def track(owner, path, fn, index=-1):
    TR.append((owner, path, fn, index))


def bake(frames):
    for f in frames:
        t = f / FPS
        for o, p, fn, i in TR:
            v = fn(t)
            if i >= 0:
                getattr(o, p)[i] = v
            else:
                setattr(o, p, v)
            o.keyframe_insert(p, index=i, frame=f)


clamp = lambda x, a=0, b=1: max(a, min(b, x))


def ss(t, a, b):
    x = clamp((t - a) / (b - a))
    return x * x * x * (x * (6 * x - 15) + 10)


def out(t, a, b):
    x = clamp((t - a) / (b - a))
    return 1 - (1 - x) ** 4


def light_on(o, power, a, d=0.5):
    track(o.data, "energy", lambda t: power * ss(t, a, a + d))


def emit_on(m, k, a, d=0.5, low=0):
    track(estr(m), "default_value", lambda t: low + (k - low) * ss(t, a, a + d))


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


def lettered():
    """the cube's red, its letters where the mesh's UVs put them"""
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


def cycles(samples, w, h):
    """the render settings every scene shares"""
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
    sc.cycles.samples = samples
    sc.cycles.use_adaptive_sampling = True
    sc.cycles.adaptive_threshold = 0.03
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 6
    sc.cycles.diffuse_bounces = 3
    sc.cycles.transparent_max_bounces = 12
    sc.cycles.sample_clamp_indirect = 6
    sc.render.use_persistent_data = False  # kept data lost the boxes' back walls in long runs
    sc.render.use_motion_blur = False
    sc.render.resolution_x, sc.render.resolution_y = w, h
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


# what more than one scene has in it
LAY = (math.pi / 2, 0, 0)  # turns what is built standing to face the front


def lerp(a, b, k):
    return tuple(x + (y - x) * k for x, y in zip(a, b))


def level(own, path, k):
    """multiplies a light, moving or not, by k(t)"""
    for n, (o, p, fn, ix) in enumerate(TR):
        if o == own and p == path:
            TR[n] = (o, p, lambda t, fn=fn: fn(t) * k(t), ix)
            return
    v = getattr(own, path)
    if v:
        track(own, path, lambda t: v * k(t))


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


def look_from(loc, at, width):
    """width is what the picture's width shows at the target"""
    loc, at = Vector(loc), Vector(at)
    c = bpy.data.cameras.new("c")
    c.sensor_width = c.sensor_height = 36
    c.sensor_fit = "HORIZONTAL"
    c.lens = 36 * (loc - at).length / width
    c.clip_end = 500
    sc.camera = link(bpy.data.objects.new("c", c), None, loc, (at - loc).to_track_quat("-Z", "Y").to_euler())


def clock(par, loc, turn, hand=None, gold=None):
    """the wind-up clock that keeps watch; hand(t) is how far its long hand has run"""
    red, gold = mat("d12839", 0.35, coat=0.45), gold or mat("e3b34a", 0.25, 1)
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


def the_server(par, loc, turn, on, turned):
    """one tower: a teal case, a lit front with two discs, two fans and one button; on(t) is its light, turned(t) its fans"""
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
