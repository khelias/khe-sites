"""The modelling, light and movement helpers the opening's scenes share."""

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
        repos = Path(
            subprocess.run(git, capture_output=True, text=True, check=True).stdout.strip()
        ).parent.parent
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
