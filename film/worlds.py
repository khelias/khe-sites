"""The first eight worlds, one per project; those that joined the landing after them are in later.py."""

import json
import math
import random

import bmesh
import bpy
from kit import *
from mathutils import Matrix, Vector

# every world: build(par, t0) in a box x -.46..46, y -.46 (open front)..46, z 0...92; t0 is when it wakes
R = random.Random(7)
W = 0.462

SH = lettered()
INN = mat("2a1216", 0.7)


def shell(par, p=None, th=0):
    """an open-front box; given its place in the closed cube, its outer faces carry their part of the letters"""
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
        c = M @ f.calc_center_median() + (p or Vector())
        n = M @ f.normal
        for l in f.loops:
            w = M @ l.vert.co + (p or Vector())
            g = None
            if p is None:
                pass
            elif n.z > 0.9 and c.z > 0.9:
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


def back(m, par, h=0.93):
    for x in (-W + 0.001, W - 0.001):
        box(m, (0.002, 2 * W, h), (x, 0, h / 2), par, bevel=0, name="side")
    box(m, (2 * W, 2 * W, 0.002), (0, 0, h - 0.003), par, bevel=0, name="ceil")
    return box(m, (2 * W, 0.004, h), (0, W - 0.002, h / 2), par, bevel=0, name="back")


def house(par, t0):
    src = (sibling("khe-house3d") / "scripts/house3d_stills.py").read_text()
    H = {"__name__": "house3d_stills"}
    exec(compile(src, "h", "exec"), H)
    s = H["Scene"].__new__(H["Scene"])
    s.src = OUT_DIR / "house/away"
    s.man = json.loads((s.src / "scene.json").read_text())
    s.blob = (s.src / "scene.bin").read_bytes()
    s.images, s.glass, s.snow = {}, [], set()
    s.sc = sc
    s.mats = [s.material(i, d) for i, d in enumerate(s.man["materials"])]
    s.mesh()
    o = bpy.data.objects["scene"]
    me = o.data
    role = [s.man["materials"][int(m.name[1:])]["role"] for m in me.materials]
    k = 0.056
    bm = bmesh.new()
    bm.from_mesh(me)
    drop = {"outside", "hedgeUnder", "hedgeCard", "fence", "mesh", "lawn", "unit"}
    tree = {"crownUnder", "leafCard", "bark", "trunk"}
    kill = []
    for f in bm.faces:
        c = f.calc_center_median()
        r = role[f.material_index]
        if r in drop or r in tree or not (0.2 < c.x < 17.9 and -13.2 < c.y < 2.9):
            kill.append(f)
    bmesh.ops.delete(bm, geom=kill, context="FACES")
    hm = bpy.data.meshes.new("house")
    for m in me.materials:
        hm.materials.append(m)
    for co, no in (((0, -13.3, 0), (0, -1, 0)), ((17.95, 0, 0), (1, 0, 0))):
        bmesh.ops.bisect_plane(
            bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=co, plane_no=no, clear_outer=True
        )
    bm.to_mesh(hm)
    bm.free()
    h = link(bpy.data.objects.new("house", hm), par)
    # the gable with the big windows looks out of the box
    h.scale = (k,) * 3
    h.rotation_euler = (0, 0, -math.pi / 2)
    h.location = (5.15 * k, (16.4 + 1.6) * k - W, 0.034)

    # trees: one of the garden's own, set behind and beside
    def grove(cx, cy, r=4.2):
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.delete(
            bm,
            geom=[
                f
                for f in bm.faces
                if role[f.material_index] not in tree
                or (f.calc_center_median().xy - Vector((cx, cy))).length > r
            ],
            context="FACES",
        )
        bmesh.ops.translate(bm, vec=(-cx, -cy, 0), verts=bm.verts)
        q = bpy.data.meshes.new("tree")
        [q.materials.append(m) for m in me.materials]
        bm.to_mesh(q)
        bm.free()
        return q

    ts = [grove(22.6, 4.3), grove(-4.6, -14.6), grove(22.5, -15.5)]
    ts = [q for q in ts if len(q.polygons) > 200]
    for i, (x, y, sx, rz) in enumerate(
        [(-0.385, 0.30, 0.036, 0.4), (0.39, 0.36, 0.040, 2), (-0.30, 0.40, 0.030, 4), (0.36, -0.17, 0.022, 1)]
    ):
        if ts:
            link(bpy.data.objects.new("tree", ts[i % len(ts)]), par, (x, y, 0.03), (0, 0, rz), sx)
    bpy.data.objects.remove(o)
    g = mat("48752f", 0.95, bump=0.9, scale=90)
    box(g, (2 * W, 2 * W, 0.034), (0, 0, 0.017), par, bevel=0.002)
    back(
        gradient([(0, "f0a45e"), (0.22, "c26a6c"), (0.5, "4a4a86"), (1, "101a3e")], 0.75, lo=-0.40, hi=0.45),
        par,
    )
    for b, mo, day, e in s.glass:
        mo.inputs[1].default_value = 0.30
        nt = b.id_data
        b.inputs["Emission Color"].default_value = (1, 0.38, 0.08, 1)
        tc = nt.nodes.new("ShaderNodeTexCoord")
        sp = nt.nodes.new("ShaderNodeSeparateXYZ")
        vm = nt.nodes.new("ShaderNodeMapRange")
        vm.interpolation_type = "SMOOTHSTEP"
        nt.links.new(tc.outputs["Object"], sp.inputs[0])
        ad = nt.nodes.new("ShaderNodeMath")
        ad.operation = "MULTIPLY_ADD"
        ad.inputs[1].default_value = 0.55
        nt.links.new(sp.outputs[1], ad.inputs[0])
        nt.links.new(sp.outputs[0], ad.inputs[2])
        nt.links.new(ad.outputs[0], vm.inputs[0])
        vm.inputs[3].default_value = 0
        vm.inputs[4].default_value = 3.4
        nt.links.new(vm.outputs[0], b.inputs["Emission Strength"])
        track(vm.inputs[1], "default_value", lambda t: 18 - 26 * ss(t, t0 + 0.2, t0 + 1.5))
        track(vm.inputs[2], "default_value", lambda t: 19 - 26 * ss(t, t0 + 0.2, t0 + 1.5))
    for x, y, z, p in [(0, -0.16, 0.12, 0.10), (-0.12, -0.12, 0.10, 0.05), (0.13, -0.12, 0.10, 0.05)]:
        light_on(lamp("POINT", par, (x, y, z), p, (1, 0.55, 0.22), 0.02), p, t0 + 1.1)
    [
        light_on(lamp("POINT", h, (x, y, 2.1), p * 1.0, (1, 0.62, 0.30), 0.25), p, t0 + a)
        for x, y, p, a in [
            (13.2, -7.4, 1.1, 0.2),
            (13.2, -2.4, 1.1, 0.45),
            (8, -7.6, 0.7, 0.7),
            (4, -3, 0.7, 0.9),
        ]
    ]
    light_on(
        lamp("AREA", par, (0.15, -0.25, 0.88), 6.5, (0.55, 0.68, 1), 0.5, at=(0, 0.05, 0.1)), 6.5, t0 - 0.3
    )
    light_on(lamp("AREA", par, (-0.42, 0.1, 0.7), 4, (1, 0.6, 0.42), 0.3, at=(0, 0, 0.15)), 4, t0 - 0.3)


def workshop(par, t0):
    box(mat("c9b28f", 0.6, bump=0.3, scale=14), (2 * W, 2 * W, 0.03), (0, 0, 0.015), par, bevel=0.002)
    back(mat("d9d2c4", 0.9), par)
    # the puzzle of Estonia on the wall
    parts = sibling("khe-workshop") / "parts"
    P = str(parts / "estonia-puzzle/published") + "/"
    fr = empty(par, (0, W - 0.012, 0.62), (math.pi / 2, 0, 0))
    k = 0.72 / 122
    for f, c in [("estonia-puzzle-base", "f3f1ea"), ("estonia-puzzle-sea", "2d62b8")]:
        stl(P + f + ".stl", mat(c, 0.42), fr, k, centre=(0, 0, 0))
    for i in range(1, 9):
        stl(
            P + f"assembly-piece-{i}.stl",
            mat("1b1c1f", 0.4) if i != 2 else mat("f3f1ea", 0.42),
            fr,
            k * 1.0,
            centre=(0, 0, 0),
            loc=(0, 0, 0.004),
        )
    # the printer
    dark = mat("1d2024", 0.4, coat=0.3)
    steel = mat("b9bec4", 0.25, 1)
    p = empty(par, (0, 0.02, 0.03))
    box(dark, (0.62, 0.56, 0.05), (0, 0, 0.025), p, bevel=0.012)
    box(mat("2c2a27", 0.55, bump=0.5, scale=300), (0.5, 0.48, 0.012), (0, 0, 0.062), p, bevel=0.004)
    for x in (-0.285, 0.285):
        box(dark, (0.035, 0.035, 0.60), (x, 0.2, 0.33), p, bevel=0.006)
        cyl(steel, 0.006, 0.56, (x, 0.175, 0.33), p)
    box(dark, (0.605, 0.035, 0.035), (0, 0.2, 0.625), p, bevel=0.006)
    body = mat("d8421f", 0.38, coat=0.25, name="egg")
    h = 0.36
    stl(parts / "relief-egg/published/relief-egg.stl", body, p, h / 51, (0, -0.03, 0.068))
    nt = body.node_tree
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sp = nt.nodes.new("ShaderNodeSeparateXYZ")
    lt = nt.nodes.new("ShaderNodeMath")
    lt.operation = "LESS_THAN"
    nt.links.new(tc.outputs["Object"], sp.inputs[0])
    nt.links.new(sp.outputs[2], lt.inputs[0])
    nt.links.new(lt.outputs[0], nt.nodes["Principled BSDF"].inputs["Alpha"])
    wv = nt.nodes.new("ShaderNodeMath")
    wv.operation = "MULTIPLY"
    wv.inputs[1].default_value = 2 * math.pi / 0.0045
    sn = nt.nodes.new("ShaderNodeMath")
    sn.operation = "SINE"
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.35
    bp.inputs["Distance"].default_value = 0.001
    nt.links.new(sp.outputs[2], wv.inputs[0])
    nt.links.new(wv.outputs[0], sn.inputs[0])
    nt.links.new(sn.outputs[0], bp.inputs["Height"])
    nt.links.new(bp.outputs[0], nt.nodes["Principled BSDF"].inputs["Normal"])
    lay = lambda t: h * (0.30 + 0.42 * ss(t, t0 - 0.3, t0 + 4.5))
    track(lt.inputs[1], "default_value", lay)
    gx = empty(p)
    track(gx, "location", lambda t: 0.068 + lay(t), 2)
    box(steel, (0.57, 0.018, 0.026), (0, 0.165, 0.075), gx, bevel=0.003)
    hd = empty(gx)
    rad = lambda t: 0.118 * math.sqrt(max(0, 1 - ((lay(t) / h - 0.42) / 0.60) ** 2))
    track(hd, "location", lambda t: rad(t) * math.cos(t * 5.2), 0)
    track(hd, "location", lambda t: -0.03 + rad(t) * math.sin(t * 5.2), 1)
    cyl(mat("c9a15a", 0.25, 1), 0.0016, 0.016, (0, 0, 0.009), hd, r2=0.010)
    box(dark, (0.062, 0.075, 0.085), (0, 0.012, 0.062), hd, bevel=0.010)
    cyl(mat("2f3338", 0.5), 0.022, 0.004, (0, -0.0265, 0.066), hd, (math.pi / 2, 0, 0))
    box(glow("fff1dc", 5), (0.03, 0.004, 0.005), (0, -0.027, 0.025), hd, bevel=0)
    box(steel, (0.024, 0.12, 0.018), (0, 0.08, 0.070), hd, bevel=0.002)
    # finished things on the table
    stl(
        parts / "soma-egg/published/soma-egg.stl",
        mat("2d62b8", 0.4, coat=0.2),
        par,
        0.15 / 73,
        (-0.375, -0.33, 0.03),
        (0, 0, 0.4),
    )
    stl(
        parts / "yarn-bowl/published/yarn-bowl.stl",
        mat("e8b93a", 0.42, coat=0.2),
        par,
        0.17 / 200,
        (0.355, -0.33, 0.03),
    )
    light_on(lamp("AREA", par, (-0.2, -0.38, 0.88), 7, (1, 0.93, 0.82), 0.35, at=(0, 0.1, 0.2)), 7, t0 - 0.2)
    light_on(lamp("AREA", par, (0.4, -0.3, 0.7), 2.2, (0.8, 0.9, 1), 0.25, at=(0, 0.1, 0.3)), 2.2, t0)


def stories(par, t0):
    back(gradient([(0, "5a5fa8"), (0.4, "2f3a86"), (1, "0d1440")], 0.42, lo=-0.4, hi=0.45), par)
    pm = lambda h, e=0: mat(h, 0.95, spec=0.1, bump=0.5, scale=120, emit=e)

    def hill(y, base, amp, ph, h, trees=0, tc="16224f"):
        f = lambda x: base + amp * math.sin(x * 5 + ph) + amp * 0.4 * math.sin(x * 11 + ph * 2)
        cut(
            [(-W, 0)] + [(-W + 2 * W * i / 60, f(-W + 2 * W * i / 60)) for i in range(61)] + [(W, 0)],
            y,
            pm(h),
            par,
        )
        for _ in range(trees):
            x = R.uniform(-W + 0.04, W - 0.04)
            z = f(x) - 0.01
            hh = R.uniform(0.07, 0.14)
            cut(
                [
                    (x - hh * 0.26, z),
                    (x - hh * 0.13, z + hh * 0.36),
                    (x - hh * 0.20, z + hh * 0.34),
                    (x - hh * 0.08, z + hh * 0.68),
                    (x - hh * 0.13, z + hh * 0.66),
                    (x, z + hh),
                    (x + hh * 0.13, z + hh * 0.66),
                    (x + hh * 0.08, z + hh * 0.68),
                    (x + hh * 0.20, z + hh * 0.34),
                    (x + hh * 0.13, z + hh * 0.36),
                    (x + hh * 0.26, z),
                ],
                y - 0.012 + R.uniform(-0.004, 0.004),
                pm(tc),
                par,
                0.003,
            )
        return f

    box(pm("14403f"), (2 * W, 2 * W, 0.012), (0, 0, 0.006), par, bevel=0)
    hill(0.34, 0.30, 0.03, 1, "34459a", 9, "2a3a86")
    hill(0.20, 0.22, 0.035, 2.6, "26357c", 7, "1c2a66")
    hill(0.04, 0.15, 0.03, 4.4, "1f6b6a", 5, "17504f")
    f = hill(-0.12, 0.10, 0.03, 0.4, "2a8a72")
    hill(-0.34, 0.060, 0.020, 2, "1b5a4c")
    el = lambda x, z, a, b, r=0, n=48: [
        (
            x + a * math.cos(t) * math.cos(r) - b * math.sin(t) * math.sin(r),
            z + a * math.cos(t) * math.sin(r) + b * math.sin(t) * math.cos(r),
        )
        for t in (2 * math.pi * i / n for i in range(n))
    ]
    mo = empty(par, (0.13, 0.40, 0))
    track(mo, "location", lambda t: 0.50 + 0.13 * out(t, t0 - 0.2, t0 + 2.4), 2)
    mg = glow("ffe9b0", 0)
    mg.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = lin("8d92b8")
    emit_on(mg, 3.4, t0 - 0.1, 1)
    cut(el(0, 0, 0.135, 0.135), 0, mg, mo, 0.004, shadow=False)
    halo = glow("7f86d8", 0)
    halo.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = lin("27337a")
    emit_on(halo, 0.45, t0 - 0.1, 1)
    cut(el(0, 0, 0.185, 0.185), 0.02, halo, mo, 0.002, shadow=False)
    cm = glow("ffd98a", 0)
    emit_on(cm, 2.4, t0 - 0.1, 1)
    cm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = lin("7b80a8")
    for c in [(0.05, 0.03, 0.024), (-0.045, -0.02, 0.034), (0.03, -0.07, 0.018)]:
        cut(el(c[0], c[1], c[2], c[2]), -0.007, cm, mo, 0.002, shadow=False)

    # two rabbits, a big one and a small one, watching it rise
    def rabbit(x, s, h, inner, t1, flip=1):
        z = f(x) - 0.012
        r = empty(par, (x, -0.15, z))
        r.scale = (s * flip, s, s)
        m = pm(h)
        p2 = pm(inner)
        cut(el(0, 0.085, 0.075, 0.095), 0, m, r)
        cut(el(-0.058, 0.035, 0.045, 0.036), -0.008, m, r)
        cut(el(-0.083, 0.075, 0.026, 0.026), 0.010, pm("fffaf0"), r)
        hd = empty(r, (0.018, 0, 0.185))
        track(hd, "rotation_euler", lambda t: -0.10 - 0.16 * ss(t, t1, t1 + 1.2), 1)
        cut(el(0, 0, 0.056, 0.050), -0.010, m, hd)
        cut(el(0.040, -0.010, 0.026, 0.020), -0.016, m, hd)
        cut(el(0.064, -0.006, 0.006, 0.005), -0.024, p2, hd, 0.002)
        cut(el(0.018, 0.012, 0.0065, 0.008), -0.024, pm("23232b"), hd, 0.002)
        for dx, a, ph in [(-0.030, 0.30, 0), (0.0, 0.02, 0.5)]:
            e = empty(hd, (dx, 0, 0.036))
            track(
                e,
                "rotation_euler",
                lambda t, a=a, ph=ph: (
                    -a + 0.10 * math.sin(3.1 * t + ph) * math.exp(-(((t - t1 - 1.4) / 0.7) ** 2))
                ),
                1,
            )
            cut(el(0, 0.064, 0.0185, 0.072), -0.004 if dx else -0.012, m, e)
            cut(el(0, 0.064, 0.009, 0.052), -0.012 if dx else -0.020, p2, e, 0.002)

    rabbit(-0.16, 1.35, "e9e2d4", "e6a6a0", t0 + 0.3)
    rabbit(0.045, 0.95, "c9a582", "e6a6a0", t0 + 0.6)
    wr = mat("cfd4ee", 0.5)
    for i in range(13):
        x, y, z = R.uniform(-0.42, 0.42), R.uniform(0.05, 0.36), R.uniform(0.58, 0.86)
        if math.hypot(x - 0.13, z - 0.64) < 0.2:
            continue
        g = glow("fff0c4", 0)
        emit_on(g, 5, t0 + 0.2 + i * 0.09, 0.35)
        r = R.uniform(0.010, 0.017)
        st = empty(par, (x, y, z))
        cut(
            [
                (
                    (r if k % 2 == 0 else r * 0.42) * math.sin(math.pi * k / 5),
                    (r if k % 2 == 0 else r * 0.42) * math.cos(math.pi * k / 5),
                )
                for k in range(10)
            ],
            0,
            g,
            st,
            0.002,
            shadow=False,
        )
        cyl(wr, 0.0007, 0.93 - z, (0, 0, (0.93 - z) / 2 + r), st, n=6)
    light_on(lamp("AREA", par, (0.25, 0.30, 0.80), 1.6, (1, 0.86, 0.6), 0.2, at=(0, -0.1, 0.1)), 1.6, t0)
    light_on(
        lamp("AREA", par, (-0.25, -0.42, 0.86), 3.6, (0.72, 0.80, 1), 0.35, at=(0, 0, 0.2)), 3.6, t0 - 0.3
    )


def trips(par, t0):
    back(
        gradient([(0, "ffe3b0"), (0.35, "f7b48a"), (0.7, "8fb8d8"), (1, "4f8fc4")], 0.85, lo=-0.30, hi=0.45),
        par,
    )
    from mathutils import noise

    road = lambda y: 0.20 * math.sin(y * 7.2 + 0.6) * (1 - 0.35 * (y + W) / (2 * W)) - 0.03
    n = 150
    vs = []
    fs = []

    def hz(x, y):
        d = abs(x - road(y))
        far = clamp((y + 0.12) / 0.5)
        v = clamp((d - 0.05) / 0.22)
        m = noise.fractal(Vector((x * 3.1 + 4, y * 3.1, 1.7)), 1, 2, 6) * 0.5 + 0.42
        r = 1 - abs(noise.fractal(Vector((x * 4 + 9, y * 4, 3)), 1, 2, 5))
        return (
            0.05
            + v * v * (0.05 + far * 0.46 * clamp(m * 0.6 + r * 0.5))
            + 0.012 * noise.noise(Vector((x * 9, y * 9, 0))) * v
        )

    for j in range(n + 1):
        for i in range(n + 1):
            x, y = -W + 2 * W * i / n, -W + 2 * W * j / n
            vs.append((x, y, hz(x, y)))
    for j in range(n):
        for i in range(n):
            a = j * (n + 1) + i
            fs.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new("land")
    me.from_pydata(vs, [], fs)
    me.polygons.foreach_set("use_smooth", [True] * len(fs))
    m = mat("ffffff", 0.9, bump=0.5, scale=70, name="land")
    me.materials.append(m)
    link(bpy.data.objects.new("land", me), par)
    nt = m.node_tree
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sp = nt.nodes.new("ShaderNodeSeparateXYZ")
    ns = nt.nodes.new("ShaderNodeTexNoise")
    ns.inputs["Scale"].default_value = 9
    ad = nt.nodes.new("ShaderNodeMath")
    ad.operation = "MULTIPLY_ADD"
    ad.inputs[1].default_value = 0.09
    r = nt.nodes.new("ShaderNodeValToRGB")
    L = nt.links.new
    L(tc.outputs["Object"], sp.inputs[0])
    L(tc.outputs["Object"], ns.inputs[0])
    L(ns.outputs[0], ad.inputs[0])
    L(sp.outputs[2], ad.inputs[2])
    L(ad.outputs[0], r.inputs[0])
    L(r.outputs[0], nt.nodes["Principled BSDF"].inputs["Base Color"])
    st = [
        (0.08, "5f8f3e"),
        (0.16, "3f7138"),
        (0.27, "57693f"),
        (0.36, "7a7266"),
        (0.46, "8d8a86"),
        (0.50, "f6f8fb"),
    ]
    while len(r.color_ramp.elements) < len(st):
        r.color_ramp.elements.new(0.5)
    for e, (p, c) in zip(r.color_ramp.elements, st):
        e.position = p
        e.color = lin(c)
    ys = [-W + 0.002 + (2 * W - 0.12) * i / 60 for i in range(61)]
    pts = [(road(y), y, hz(road(y), y) + 0.004) for y in ys]
    ed = [(-W + 2 * W * i / n, vs[i][2]) for i in range(n + 1)]
    cut([(-W, 0)] + ed + [(W, 0)], -W + 0.004, mat("6b4a33", 0.95, bump=0.6, scale=40), par, 0.003, 0)

    # the road, and the route drawn along it
    def ribbon(w, z, m):
        v = []
        f = []
        for i, (x, y, h) in enumerate(pts):
            a = pts[max(0, i - 1)]
            b = pts[min(60, i + 1)]
            d = Vector((b[0] - a[0], b[1] - a[1])).normalized()
            v += [(x - d.y * w, y + d.x * w, h + z), (x + d.y * w, y - d.x * w, h + z)]
            if i:
                f.append((2 * i - 2, 2 * i - 1, 2 * i + 1, 2 * i))
        q = bpy.data.meshes.new("r")
        q.from_pydata(v, [], f)
        q.materials.append(m)
        link(bpy.data.objects.new("r", q), par)

    ribbon(0.030, 0.002, mat("3c3e44", 0.8))
    wh = mat("f4f0e4", 0.6)
    for i in range(0, 60, 3):
        a, b = Vector(pts[i]), Vector(pts[i + 1])
        box(
            wh,
            (0.004, (b - a).length * 0.9, 0.002),
            tuple((a + b) / 2 + Vector((0, 0, 0.004))),
            par,
            (0, 0, math.atan2(-(b - a).x, (b - a).y)),
            bevel=0,
        )
    prog = lambda t: 0.10 + 0.44 * ss(t, t0, t0 + 4.2)

    def at(u):
        i = clamp(u) * 60
        k = min(59, int(i))
        return Vector(pts[k]).lerp(Vector(pts[k + 1]), i - k)

    van = empty(par)
    track(van, "location", lambda t: at(prog(t)) + Vector((0.011, 0, 0.004)))

    def yaw(t):
        a, b = at(prog(t)), at(prog(t) + 0.02)
        return math.atan2(-(b - a).x, (b - a).y)

    track(van, "rotation_euler", yaw, 2)
    van.scale = (1.15,) * 3
    red = mat("d12839", 0.3, coat=0.6)
    cr = mat("f6f1e4", 0.35, coat=0.5)
    gl = mat("22313c", 0.1)
    bk = mat("17181a", 0.7)
    box(red, (0.048, 0.112, 0.026), (0, 0, 0.024), van, bevel=0.007)
    box(cr, (0.046, 0.106, 0.026), (0, -0.001, 0.048), van, bevel=0.009)
    box(gl, (0.0475, 0.074, 0.013), (0, 0.0, 0.048), van, bevel=0.002)
    box(gl, (0.034, 0.108, 0.013), (0, 0, 0.048), van, bevel=0.002)
    for x in (-0.022, 0.022):
        for y in (-0.034, 0.034):
            cyl(bk, 0.0105, 0.010, (x, y, 0.0105), van, (0, math.pi / 2, 0), bevel=0.002)
    for x in (-0.014, 0.014):
        box(glow("ff3b30", 4), (0.008, 0.002, 0.005), (x, -0.0565, 0.026), van, bevel=0)
    box(mat("a8743f", 0.6), (0.030, 0.044, 0.012), (0, -0.01, 0.067), van, bevel=0.003)
    box(mat("2d62b8", 0.6), (0.022, 0.022, 0.014), (0, 0.022, 0.068), van, bevel=0.004)
    # pins at the stops
    for i, (u, c) in enumerate([(0.30, "2aa6a0"), (0.62, "f2b632"), (0.90, "d12839")]):
        q = at(u)
        s = (1.0, 0.92, 0.85)[i]
        pin = empty(par, (q.x + (-0.065 if i % 2 else 0.07), q.y, q.z))
        track(
            pin,
            "scale",
            lambda t, i=i, s=s: (
                Vector((1, 1, 1))
                * max(
                    0.001,
                    s
                    * ss(t, t0 + 0.4 + i * 0.55, t0 + 0.8 + i * 0.55)
                    * (1 + 0.35 * math.exp(-(((t - (t0 + 0.8 + i * 0.55)) / 0.10) ** 2))),
                )
            ),
        )
        pm = mat(c, 0.25, coat=0.7)
        cyl(pm, 0.002, 0.085, (0, 0, 0.0425 + 0.01), pin, r2=0.030)
        ball(pm, 0.0335, (0, 0, 0.108), pin)
        ball(cr, 0.0145, (0, -0.0245, 0.112), pin)
    # trees on the lower slopes
    g = [mat("2c5a34", 0.9), mat("3a6d3a", 0.9), mat("24492f", 0.9)]
    for _ in range(420):
        x, y = R.uniform(-W + 0.02, W - 0.02), R.uniform(-W + 0.02, 0.38)
        z = hz(x, y)
        if abs(x - road(y)) < 0.058 or z > 0.27:
            continue
        s = R.uniform(0.6, 1.25) * (0.85 if y > 0 else 1)
        q = R.choice(g)
        cyl(q, 0.013 * s, 0.030 * s, (x, y, z + 0.016 * s), par, r2=0, n=9)
        cyl(q, 0.0095 * s, 0.026 * s, (x, y, z + 0.032 * s), par, r2=0, n=9)
    pl = empty(par)
    track(pl, "location", lambda t: Vector((-0.36 + 0.085 * (t - t0 + 1), 0.10, 0.72 + 0.012 * (t - t0 + 1))))
    pl.rotation_euler = (0.10, -0.62, -math.pi / 2 + 0.25)
    pl.scale = (1.35,) * 3
    cyl(cr, 0.011, 0.105, (0, 0, 0), pl, (math.pi / 2, 0, 0), bevel=0.004)
    ball(cr, 0.011, (0, 0.0525, 0), pl, (1, 1.7, 1))
    cyl(cr, 0.011, 0.035, (0, -0.07, 0), pl, (math.pi / 2, 0, 0), r2=0.002)
    box(cr, (0.135, 0.024, 0.003), (0, 0.004, -0.003), pl, bevel=0.001)
    box(cr, (0.046, 0.014, 0.003), (0, -0.078, 0.002), pl, bevel=0.001)
    box(red, (0.003, 0.022, 0.028), (0, -0.078, 0.016), pl, bevel=0.001)
    light_on(
        lamp("AREA", par, (-0.36, -0.30, 0.86), 8, (1, 0.86, 0.66), 0.16, at=(0.05, 0.1, 0.1)), 8, t0 - 0.3
    )
    light_on(lamp("AREA", par, (0.2, -0.42, 0.80), 2.4, (0.7, 0.85, 1), 0.4, at=(0, 0.1, 0.1)), 2.4, t0 - 0.3)


def server(par, t0):
    box(mat("0f1c20", 0.25, coat=0.6), (2 * W, 2 * W, 0.02), (0, 0, 0.01), par, bevel=0)
    back(gradient([(0, "0d5a5e"), (0.6, "0a2c35"), (1, "0a2630")], 0.8, lo=-0.45, hi=0.45), par)
    case = mat("1c2226", 0.42, 0.3)
    face = mat("39424a", 0.38, 0.4)
    rail = mat("8b9298", 0.3, 1)

    def led(col, k):
        m = glow(col, 0, "led" + col)
        nt = m.node_tree
        oi = nt.nodes.new("ShaderNodeObjectInfo")
        v = nt.nodes.new("ShaderNodeValue")
        fl = nt.nodes.new("ShaderNodeMath")
        fl.operation = "MULTIPLY_ADD"
        fl.inputs[1].default_value = 37
        wn = nt.nodes.new("ShaderNodeTexWhiteNoise")
        wn.noise_dimensions = "2D"
        cb = nt.nodes.new("ShaderNodeCombineXYZ")
        gt = nt.nodes.new("ShaderNodeMath")
        gt.operation = "GREATER_THAN"
        gt.inputs[1].default_value = 0.30
        mu = nt.nodes.new("ShaderNodeMath")
        mu.operation = "MULTIPLY"
        L = nt.links.new
        L(oi.outputs["Random"], cb.inputs[0])
        L(v.outputs[0], cb.inputs[1])
        L(cb.outputs[0], wn.inputs[0])
        L(wn.outputs[0], gt.inputs[0])
        L(gt.outputs[0], mu.inputs[0])
        L(mu.outputs[0], estr(m))
        track(v.outputs[0], "default_value", lambda t: math.floor(t * 7) * 0.731)
        track(mu.inputs[1], "default_value", lambda t: k * ss(t, t0, t0 + 0.6))
        return m

    L1, L2, L3 = led("38f0a8", 14), led("35b8ff", 14), led("ffb02e", 12)
    for cx, ry in [(-0.225, 0.16), (0.225, -0.16)]:
        r = empty(par, (cx, 0.13, 0.02), (0, 0, ry))
        for x in (-0.19, 0.19):
            box(case, (0.022, 0.40, 0.86), (x, 0, 0.43), r, bevel=0.004)
            box(rail, (0.010, 0.006, 0.82), (x * 0.90, -0.196, 0.43), r, bevel=0.001)
        box(case, (0.40, 0.40, 0.02), (0, 0, 0.865), r, bevel=0.004)
        box(case, (0.40, 0.40, 0.02), (0, 0, 0.01), r, bevel=0.004)
        z = 0.045
        while z < 0.80:
            h = R.choice([0.045, 0.045, 0.07, 0.095])
            box(face, (0.345, 0.34, h - 0.007), (0, -0.02, z + h / 2), r, bevel=0.003)
            if h > 0.09:
                for i in range(6):
                    box(
                        mat("0c0e10", 0.6),
                        (0.047, 0.006, h - 0.022),
                        (-0.140 + i * 0.050, -0.190, z + h / 2),
                        r,
                        bevel=0.002,
                    )
                    box(
                        L1 if R.random() < 0.8 else L2,
                        (0.010, 0.003, 0.005),
                        (-0.140 + i * 0.050, -0.195, z + 0.017),
                        r,
                        bevel=0,
                        name="led",
                    )
            elif h > 0.06:
                for k in range(2):
                    for i in range(12):
                        box(
                            mat("0c0e10", 0.6),
                            (0.0155, 0.004, 0.013),
                            (-0.150 + i * 0.0205, -0.190, z + 0.023 + k * 0.022),
                            r,
                            bevel=0,
                        )
                        box(
                            L1 if R.random() < 0.7 else L3,
                            (0.006, 0.003, 0.004),
                            (-0.150 + i * 0.0205, -0.194, z + 0.0335 + k * 0.022),
                            r,
                            bevel=0,
                            name="led",
                        )
                box(L2, (0.012, 0.003, 0.012), (0.135, -0.194, z + h / 2), r, bevel=0, name="led")
            else:
                for i in range(9):
                    box(
                        mat("0c0e10", 0.7),
                        (0.020, 0.004, 0.020),
                        (-0.125 + i * 0.026, -0.190, z + h / 2),
                        r,
                        bevel=0.001,
                    )
                for i in range(3):
                    box(
                        (L1, L2, L3)[i],
                        (0.007, 0.003, 0.007),
                        (0.118 + i * 0.016, -0.194, z + h / 2),
                        r,
                        bevel=0,
                        name="led",
                    )
            z += h
    cs = [mat(c, 0.45) for c in ("d12839", "f2b632", "2aa6a0", "2d62b8", "f3f1ea")]
    for i in range(10):
        a = Vector((-0.10 - 0.008 * i, -0.09, 0.25 + 0.052 * i))
        b = Vector((0.10 + 0.008 * i, -0.09, 0.22 + 0.052 * i + 0.05 * math.sin(i * 2.1)))
        d = 0.02 + 0.010 * (i % 4)
        tube(
            [
                a,
                a + Vector((0.035, -d * 2, -0.01)),
                (a + b) / 2 + Vector((0, -d * 2 - 0.02, -0.10 - 0.012 * i)),
                b + Vector((-0.035, -d * 2, -0.01)),
                b,
            ],
            0.0052,
            cs[i % 5],
            par,
        )
    light_on(lamp("AREA", par, (0, -0.42, 0.86), 7, (0.55, 0.95, 1), 0.5, at=(0, 0.1, 0.35)), 7, t0 - 0.2)
    light_on(lamp("AREA", par, (0, 0.36, 0.45), 1.6, (0.1, 0.85, 0.85), 0.15, at=(0, 0, 0.4)), 1.6, t0)


def agents(par, t0):
    white = mat("efece4", 0.4, coat=0.3)
    back(mat("e4dfd3", 0.95), par)
    box(mat("dcd6c8", 0.6), (2 * W, 2 * W, 0.03), (0, 0, 0.015), par, bevel=0)
    tb = empty(par, (0, 0.04, 0.03))
    cyl(mat("2b2e33", 0.4, coat=0.3), 0.20, 0.05, (0, 0, 0.025), tb, n=72, bevel=0.006)
    cyl(mat("c8ccd0", 0.3, 1), 0.185, 0.006, (0, 0, 0.053), tb, n=72)
    red = mat("d12839", 0.32, coat=0.45)
    s = 0.082
    tt = empty(tb, (0, 0, 0.056))
    track(tt, "rotation_euler", lambda t: 0.62 + 0.16 * (t - t0), 2)
    cells = [(i, j, k) for k in range(3) for j in range(3) for i in range(3)]
    late = [(2, 0, 2), (0, 0, 2), (1, 1, 2)]
    P = lambda c: Vector(((c[0] - 1) * s, (c[1] - 1) * s, (c[2] + 0.5) * s))
    for c in cells:
        if c in late or c in [(2, 2, 2), (1, 0, 2)]:
            continue
        box(red, (s * 0.955,) * 3, tuple(P(c)), tt, bevel=0.007)
    dk = mat("2b2e33", 0.45, coat=0.2)
    ac = [mat("2aa6a0", 0.35, coat=0.4), mat("f2b632", 0.35, coat=0.4), mat("2d62b8", 0.35, coat=0.4)]

    def arm(base, face, m, ph):
        """a three-joint arm that reaches from beside to over the cube and back"""
        B = empty(par, base)
        cyl(dk, 0.052, 0.035, (0, 0, 0.0175), B, bevel=0.004)
        yw = empty(B, (0, 0, 0.035))
        cyl(m, 0.040, 0.045, (0, 0, 0.022), yw, bevel=0.006)
        L1, L2 = 0.235, 0.215
        sh = empty(yw, (0, 0, 0.055))
        ball(dk, 0.031, (0, 0, 0), sh)
        box(white, (0.036, 0.044, L1), (0, 0, L1 / 2), sh, bevel=0.012)
        eb = empty(sh, (0, 0, L1))
        ball(m, 0.028, (0, 0, 0), eb)
        box(white, (0.028, 0.034, L2), (0, 0, L2 / 2), eb, bevel=0.010)
        wr = empty(eb, (0, 0, L2))
        ball(dk, 0.020, (0, 0, 0), wr)
        gp = empty(wr)
        box(m, (0.034, 0.034, 0.026), (0, 0, 0.022), gp, bevel=0.005)
        for x in (-0.0445, 0.0445):
            box(dk, (0.007, 0.026, 0.058), (x, 0, 0.058), gp, bevel=0.002)
        box(dk, (0.096, 0.022, 0.009), (0, 0, 0.034), gp, bevel=0.002)
        box(red, (s * 0.955,) * 3, (0, 0, 0.038 + s / 2), gp, bevel=0.007)

        def pose(t):
            u = (
                0.5 - 0.5 * math.cos((t - t0 + ph) * 1.5)
                if t > t0 - 0.4
                else 0.5 - 0.5 * math.cos((-0.4 + ph) * 1.5)
            )
            r = 0.175 + 0.085 * u
            z = 0.345 + 0.07 * math.sin(math.pi * clamp(u))
            d = math.hypot(r, z)
            d = min(d, L1 + L2 - 0.004)
            a = math.atan2(r, z)
            q = math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1))
            e = math.pi - math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1))
            return a - q, e, u

        track(yw, "rotation_euler", lambda t: face + 0.55 * (1 - pose(t)[2]) * (1 if ph < 1 else -1), 2)
        track(sh, "rotation_euler", lambda t: pose(t)[0], 0)
        track(eb, "rotation_euler", lambda t: pose(t)[1], 0)
        track(wr, "rotation_euler", lambda t: math.pi - pose(t)[0] - pose(t)[1], 0)

    arm((-0.345, -0.10, 0.03), math.atan2(0.345, -0.14), ac[0], 0.2)
    arm((0.345, -0.10, 0.03), math.atan2(-0.345, -0.14), ac[1], 2.3)
    arm((0.0, 0.385, 0.03), 0, ac[2], 1.2)
    # the check: a green light over the work
    box(dk, (0.15, 0.02, 0.066), (0, W - 0.022, 0.70), par, bevel=0.008)
    for i, c in enumerate(("38d07a", "38d07a", "38d07a")):
        g = glow(c, 0)
        emit_on(g, 6, t0 + 0.8 + i * 0.7, 0.12)
        cyl(g, 0.014, 0.006, (-0.042 + i * 0.042, W - 0.034, 0.70), par, (math.pi / 2, 0, 0))
    for i, (x, y) in enumerate([(-0.36, -0.36), (-0.27, -0.38), (0.33, -0.37)]):
        box(red, (s * 0.955,) * 3, (x, y, 0.03 + s / 2), par, (0, 0, 0.3 * i), bevel=0.007)
    light_on(
        lamp("AREA", par, (-0.25, -0.36, 0.88), 6, (1, 0.95, 0.88), 0.35, at=(0, 0.05, 0.2)), 6, t0 - 0.2
    )
    light_on(lamp("AREA", par, (0.35, -0.35, 0.8), 2, (0.8, 0.9, 1), 0.3, at=(0, 0.05, 0.2)), 2, t0 - 0.2)


def study(par, t0):
    back(mat("3f9d8f", 0.9), par)
    box(mat("e8c98f", 0.55, bump=0.3, scale=16), (2 * W, 2 * W, 0.03), (0, 0, 0.015), par, bevel=0)
    wd = mat("ecd2a4", 0.55, bump=0.25, scale=18)
    ink = mat("22333b", 0.5)
    cr = mat("fbf6e9", 0.5)
    # the clock
    ck = empty(par, (-0.20, W - 0.02, 0.64))
    f = (math.pi / 2, 0, 0)
    cyl(mat("f2b632", 0.35, coat=0.4), 0.205, 0.045, (0, 0, 0), ck, f, n=80, bevel=0.010)
    cyl(cr, 0.178, 0.005, (0, -0.024, 0), ck, f, n=80)
    for i in range(12):
        a = i * math.pi / 6
        text(str(i or 12), 0.050, ink, ck, (0.143 * math.sin(a), -0.028, 0.143 * math.cos(a)), ex=0.002)
    for L, w, k, c in [(0.085, 0.013, 1, ink), (0.125, 0.009, 12, mat("d12839", 0.4))]:
        h = empty(ck, (0, -0.034 - 0.004 * (k > 1), 0))
        track(
            h,
            "rotation_euler",
            lambda t, k=k: (
                (0.9 + ss(t, t0, t0 + 3.2) * 0.5236 * 2) * k if k == 1 else ss(t, t0, t0 + 3.2) * 4 * math.pi
            ),
            1,
        )
        box(c, (w, 0.004, L), (0, 0, L / 2 - 0.012), h, bevel=0.0015)
    cyl(ink, 0.012, 0.012, (0, -0.040, 0), ck, f)
    # blocks that do a sum
    cols = ["d8562c", "2d62b8", "8a4fa8", "2f9e5b", "f2b632"]

    def block(s, x, y, z, c, sz=0.150, rz=0, t1=None):
        b = empty(par, (x, y, z), (0, 0, rz))
        box(wd, (sz,) * 3, (0, 0, sz / 2), b, bevel=0.010)
        m = mat(c, 0.45)
        text(s, sz * 1.02, m, b, (0, -sz / 2 - 0.001, sz * 0.49), ex=0.003)
        if t1 is not None:
            track(
                b,
                "location",
                lambda t: (
                    z
                    + 0.42 * (1 - out(t, t1, t1 + 0.35))
                    + 0.05
                    * abs(math.sin((t - t1 - 0.35) * 9))
                    * math.exp(-6 * max(0, t - t1 - 0.35))
                    * (t > t1 + 0.35)
                ),
                2,
            )
        return b

    for i, (s, c) in enumerate(
        [("3", "14713a"), ("+", "22333b"), ("4", "1d4fa3"), ("=", "22333b"), ("7", "b3161f")]
    ):
        block(
            s,
            -0.335 + 0.1675 * i,
            -0.27,
            0.03,
            c,
            0.150,
            R.uniform(-0.09, 0.09),
            t0 + 0.1 + 0.26 * i if i == 4 else None,
        )
    for i, (s, c, x, z) in enumerate(
        [("Õ", "2f9e5b", 0.20, 0.03), ("Ü", "1d4fa3", 0.36, 0.03), ("Ä", "8a2f8f", 0.285, 0.18)]
    ):
        block(s, x, 0.20, z, c, 0.150, R.uniform(-0.14, 0.14))
    # an abacus
    ab = empty(par, (0.24, 0.375, 0.40))
    fr = mat("d12839", 0.4, coat=0.3)
    for x in (-0.17, 0.17):
        box(fr, (0.022, 0.03, 0.44), (x, 0, 0.24), ab, bevel=0.006)
    for z in (0.03, 0.45):
        box(fr, (0.362, 0.03, 0.022), (0, 0, z), ab, bevel=0.006)
    for r in range(5):
        z = 0.085 + r * 0.079
        cyl(mat("c8ccd0", 0.3, 1), 0.0035, 0.33, (0, 0, z), ab, (0, math.pi / 2, 0))
        k = [3, 5, 2, 6, 4][r]
        bm = mat(cols[r], 0.35, coat=0.5)
        for i in range(8):
            a = -0.140 + i * 0.0275
            b = 0.140 - (7 - i) * 0.0275
            o = ball(bm, 0.0245, (a, 0, z), ab, (0.55, 1, 1))
            track(
                o,
                "location",
                (
                    lambda t, a=a, b=b, i=i, k=k, r=r: (
                        a
                        + (b - a)
                        * (
                            ss(t, t0 + 0.3 + r * 0.25 + (8 - i) * 0.03, t0 + 0.75 + r * 0.25 + (8 - i) * 0.03)
                            if i >= k
                            else 0
                        )
                    )
                ),
                0,
            )
    light_on(
        lamp("AREA", par, (-0.28, -0.38, 0.88), 7, (1, 0.94, 0.84), 0.32, at=(0, 0.15, 0.25)), 7, t0 - 0.2
    )
    light_on(
        lamp("AREA", par, (0.30, -0.455, 0.60), 3.2, (1, 0.97, 0.92), 0.3, at=(-0.05, -0.2, 0.08)),
        3.2,
        t0 - 0.2,
    )


def adventure(par, t0):
    back(mat("8a63c0", 0.95), par)
    box(mat("5a3823", 0.45, bump=0.4, scale=12, coat=0.25), (2 * W, 2 * W, 0.05), (0, 0, 0.025), par, bevel=0)
    # the phone everyone sits round
    ph = empty(par, (0, -0.06, 0.055), (0, 0, 0.12))
    box(mat("121317", 0.3, coat=0.6), (0.120, 0.225, 0.012), (0, 0, 0.004), ph, bevel=0.005)
    sc_ = glow("ffb347", 0)
    emit_on(sc_, 7, t0, 0.5)
    box(sc_, (0.108, 0.208, 0.002), (0, 0, 0.0112), ph, bevel=0)
    d = mat("2a1608", 0.6)
    ball(d, 0.024, (0, 0.02, 0.0125), ph, (1, 1.05, 0.08))
    [ball(sc_, 0.0065, (x, 0.022, 0.0142), ph, (1, 1.2, 0.1)) for x in (-0.009, 0.009)]
    box(d, (0.026, 0.017, 0.0016), (0, -0.006, 0.0128), ph, bevel=0)
    for i, w in enumerate((0.07, 0.055)):
        box(d, (w, 0.009, 0.0012), (0, -0.050 - 0.022 * i, 0.0126), ph, bevel=0.0005)
    fl = lambda t: 1 + 0.10 * math.sin(t * 11) + 0.07 * math.sin(t * 17.3 + 1)
    l = lamp("POINT", par, (0, -0.06, 0.13), 6.5, (1, 0.56, 0.20), 0.022)
    track(l.data, "energy", lambda t: 6.5 * fl(t) * ss(t, t0, t0 + 0.6))
    # five players as wooden pawns; one of them throws a horned shadow
    for i, (a, c, s) in enumerate(
        [
            (205, "2aa6a0", 0.92),
            (335, "f2b632", 0.92),
            (150, "d8562c", 1.02),
            (30, "2d62b8", 1.02),
            (90, "b43a8e", 1.10),
        ]
    ):
        a = math.radians(a)
        x, y = 0.265 * math.cos(a), -0.05 + 0.215 * math.sin(a)
        p = empty(par, (x, y, 0.05))
        p.scale = (s,) * 3
        m = mat(c, 0.38, coat=0.5)
        prof = [
            (0.056, 0),
            (0.056, 0.014),
            (0.046, 0.024),
            (0.033, 0.060),
            (0.024, 0.105),
            (0.020, 0.128),
            (0.034, 0.136),
            (0.034, 0.143),
            (0.018, 0.150),
        ]
        bm = bmesh.new()
        N = 48
        rings = [
            [
                bm.verts.new((r * math.cos(2 * math.pi * k / N), r * math.sin(2 * math.pi * k / N), z))
                for k in range(N)
            ]
            for r, z in prof
        ]
        for q, w in zip(rings, rings[1:]):
            for k in range(N):
                bm.faces.new((q[k], q[(k + 1) % N], w[(k + 1) % N], w[k]))
        fin(bm, m, "pawn", p, (0, 0, 0), (0, 0, 0), smooth=True)
        ball(m, 0.041, (0, 0, 0.184), p)
        track(p, "rotation_euler", lambda t, i=i: 0.05 * math.sin(t * 1.7 + i * 1.3), 1)
        if i == 4:
            for sx in (-1, 1):
                h = tube(
                    [
                        (sx * 0.020, 0, 0.205),
                        (sx * 0.050, 0, 0.222),
                        (sx * 0.066, 0, 0.252),
                        (sx * 0.052, 0, 0.282),
                    ],
                    0.0105,
                    d,
                    p,
                )
                h.visible_camera = False
    for x, y, r in [(-0.12, -0.33, 0.5), (-0.055, -0.37, 1.1)]:
        q = empty(par, (x, y, 0.05 + 0.0225), (0, 0, r))
        box(mat("f3ead6", 0.35, coat=0.5), (0.045,) * 3, (0, 0, 0), q, bevel=0.007)
        for dx, dy in [(-0.011, -0.011), (0.011, 0.011), (0, 0)]:
            ball(d, 0.0045, (dx, dy, 0.0225), q, (1, 1, 0.3), 12)
        for dx, dy in [(-0.010, 0), (0.010, 0)]:
            ball(d, 0.0045, (dx, -0.0225, dy), q, (1, 0.3, 1), 12)
    for i in range(4):
        box(
            mat("8f2a3a" if i else "f3ead6", 0.5),
            (0.075, 0.108, 0.0022),
            (0.20 + 0.016 * i, -0.335 + 0.006 * i, 0.052 + 0.0024 * (4 - i)),
            par,
            (0, 0, -0.5 + 0.22 * i),
            bevel=0.0006,
        )
    light_on(lamp("AREA", par, (0, -0.42, 0.88), 3, (0.55, 0.45, 1), 0.4, at=(0, 0.1, 0.1)), 3, t0 - 0.3)
    light_on(lamp("AREA", par, (-0.44, 0.2, 0.75), 0.8, (0.35, 0.55, 1), 0.2, at=(0, 0, 0.15)), 0.8, t0 - 0.2)


# the first eight; the server's room (server.py) still shows them so, the landing has its own order (film.py)
WORLDS = [house, workshop, stories, trips, server, agents, study, adventure]
