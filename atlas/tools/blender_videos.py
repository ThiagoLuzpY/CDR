"""Cenas 3D próprias para os vídeos do glossário. Não reutiliza a foto nem a simulação."""

from __future__ import annotations

import math
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent))
import blender_cenas_extra

FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def arg_value(flag, default=None):
    if flag in sys.argv:
        return sys.argv[sys.argv.index(flag) + 1]
    return default


TERM = arg_value("--term", "sqp")
OUT = arg_value("--out", f"/tmp/vidreal/{TERM}")
PREVIEW = "--preview" in sys.argv
FPS = 30 if TERM == "projecao" else 12


def clear(seconds):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.eevee.taa_render_samples = 10
    scene.eevee.use_gtao = True
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.fps = FPS
    scene.render.image_settings.file_format = "PNG"
    scene.frame_start = 1
    scene.frame_end = int(seconds * FPS)
    world = bpy.data.worlds.new("estudio")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.01, 0.016, 0.026, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.35
    scene.world = world
    return scene


def mat(name, color, metallic=0.0, roughness=0.35, emit=0.0):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    bsdf = material.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emit:
        bsdf.inputs["Emission Color"].default_value = (*color, 1)
        bsdf.inputs["Emission Strength"].default_value = emit
    return material


def smooth(obj, material, flat=False):
    if material:
        obj.data.materials.append(material)
    bpy.context.view_layer.objects.active = obj
    if flat:
        bpy.ops.object.shade_flat()
    else:
        bpy.ops.object.shade_smooth()
    return obj


def cube(loc, scale, material, name):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    obj = bpy.context.object
    obj.name = name
    obj.scale = scale
    return smooth(obj, material, flat=True)


def sphere(loc, radius, material, name):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=14, radius=radius, location=loc)
    obj = bpy.context.object
    obj.name = name
    return smooth(obj, material)


def cylinder(a, b, radius, material, name):
    a, b = Vector(a), Vector(b)
    direction = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=radius, depth=max(direction.length, 0.001), location=(a + b) / 2)
    obj = bpy.context.object
    obj.name = name
    obj.rotation_mode = "QUATERNION"
    obj.rotation_quaternion = direction.to_track_quat("Z", "Y")
    return smooth(obj, material)


def torus(loc, major, material, name, rot=(1.2, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=0.035, location=loc, major_segments=40, minor_segments=10)
    obj = bpy.context.object
    obj.name = name
    obj.rotation_euler = rot
    return smooth(obj, material)


def gem(loc, material, name, scale=1.0):
    bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=0.38 * scale, radius2=0, depth=0.72 * scale, location=(loc[0], loc[1], loc[2] + 0.28 * scale))
    top = bpy.context.object
    top.name = name + "-topo"
    smooth(top, material, flat=True)
    bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=0.38 * scale, radius2=0, depth=0.46 * scale, location=(loc[0], loc[1], loc[2] - 0.08 * scale))
    base = bpy.context.object
    base.name = name + "-base"
    base.rotation_euler = (math.pi, 0, 0)
    smooth(base, material, flat=True)
    return [top, base]


def label(text, loc, size, material, name):
    curve = bpy.data.curves.new(name, "FONT")
    curve.body = text
    curve.size = size
    curve.align_x = "CENTER"
    curve.font = bpy.data.fonts.load(FONT)
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = (math.radians(90), 0, 0)
    obj.data.materials.append(material)
    return obj


def appear(obj, start, end, begin=0.04):
    obj.scale = tuple(s * begin for s in obj.scale)
    obj.keyframe_insert("scale", frame=start)
    obj.scale = tuple(s / begin for s in obj.scale)
    obj.keyframe_insert("scale", frame=end)


def move(obj, frame, loc):
    obj.location = loc
    obj.keyframe_insert("location", frame=frame)


def studio(scene, table_scale=(8.2, 4.0, 0.16)):
    stone = mat("pedra", (0.04, 0.045, 0.05), roughness=0.55)
    cube((0, 0, -0.08), table_scale, stone, "mesa")
    bpy.ops.object.light_add(type="AREA", location=(1.8, -3.2, 3.8))
    key = bpy.context.object
    key.data.energy = 620 if TERM == "projecao" else 850
    key.data.size = 2.2
    key.data.color = (1.0, 0.93, 0.82)
    bpy.ops.object.light_add(type="AREA", location=(-3.4, 1.6, 2.5))
    fill = bpy.context.object
    fill.data.energy = 240
    fill.data.size = 3
    fill.data.color = (0.5, 0.72, 0.95)
    bpy.ops.object.camera_add(location=(0, -5.2, 2.3))
    cam = bpy.context.object
    cam.data.lens = 35
    scene.camera = cam
    return cam


def look(cam, target):
    direction = Vector(target) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def shot(scene, cam, frame, loc, target):
    scene.frame_set(frame)
    cam.location = loc
    look(cam, target)
    cam.keyframe_insert("location", frame=frame)
    cam.keyframe_insert("rotation_euler", frame=frame)


def lattice(origin, material, prefix, start, span=0.62):
    coords = []
    for i in range(6):
        ang = i * math.tau / 6
        coords.append((origin[0] + span * math.cos(ang), origin[1] + span * math.sin(ang), origin[2]))
    coords.append((origin[0], origin[1], origin[2] + span))
    coords.append((origin[0], origin[1], origin[2] - span * 0.7))
    objs = []
    for i, loc in enumerate(coords):
        node = sphere(loc, 0.08, material, f"{prefix}-no-{i}")
        appear(node, start, start + 12)
        objs.append(node)
    for i, a in enumerate(coords):
        for j, b in enumerate(coords):
            if j <= i:
                continue
            if (Vector(a) - Vector(b)).length < span * 1.7:
                rod = cylinder(a, b, 0.016, material, f"{prefix}-haste-{i}-{j}")
                appear(rod, start + 4, start + 16)
                objs.append(rod)
    return objs


def bars(values, origin, material, prefix, start, grow_to):
    objs = []
    for i, value in enumerate(values):
        height = 0.25 + value * 1.6
        obj = cube((origin[0] + i * 0.42, origin[1], height / 2), (0.28, 0.28, height), material, f"{prefix}-{i}")
        obj.scale.z = 0.05
        obj.keyframe_insert("scale", frame=start)
        obj.scale.z = height
        obj.keyframe_insert("scale", frame=grow_to)
        objs.append(obj)
    return objs


def palette():
    return {
        "teal": mat("teal", (0.18, 0.62, 0.7), metallic=0.3, roughness=0.2, emit=0.25),
        "gold": mat("gold", (0.78, 0.55, 0.22), metallic=0.9, roughness=0.24),
        "brass": mat("brass", (0.72, 0.5, 0.2), metallic=0.88, roughness=0.26),
        "crystal": mat("crystal", (0.12, 0.5, 0.6), metallic=0.18, roughness=0.12, emit=0.18),
        "beam": mat("beam", (0.55, 0.9, 1.0), roughness=0.15, emit=5.5),
        "stone": mat("stone", (0.28, 0.27, 0.25), roughness=0.7),
        "metal": mat("metal", (0.55, 0.58, 0.62), metallic=0.9, roughness=0.22),
        "ink": mat("ink", (0.95, 0.86, 0.62), roughness=0.35, emit=1.6),
        "warn": mat("warn", (0.85, 0.35, 0.28), roughness=0.35, emit=0.3),
        "green": mat("green", (0.25, 0.62, 0.38), roughness=0.4),
    }


def scene_sqp(scene, cam, p, end):
    lattice((-2.2, 0.1, 0.85), p["teal"], "info", 1)
    for i, radius in enumerate((0.26, 0.42, 0.58)):
        ring = torus((0, 0.1, 0.95), radius, p["brass"], f"fase-{i}", (1.15, 0, 0.2 * i))
        appear(ring, 28, 42)
        ring.rotation_euler.z = 0
        ring.keyframe_insert("rotation_euler", frame=42)
        ring.rotation_euler.z = math.radians(120)
        ring.keyframe_insert("rotation_euler", frame=end - 8)
    for part in gem((2.2, 0.05, 0.55), p["crystal"], "proj"):
        appear(part, 52, 68)
    marks = [(2.5, -0.8, 0.12), (3.05, -0.3, 0.12), (2.85, 0.35, 0.12)]
    for i, loc in enumerate(marks):
        mark = sphere(loc, 0.04, p["beam"], f"marca-{i}")
        appear(mark, 66, 78)
    cylinder((-1.5, 0.1, 0.95), (-0.7, 0.1, 0.95), 0.018, p["beam"], "rel-a")
    cylinder((0.7, 0.1, 0.95), (1.7, 0.08, 0.85), 0.018, p["beam"], "rel-b")
    for name in ("rel-a", "rel-b"):
        appear(bpy.data.objects[name], 80, 92)
    shot(scene, cam, 1, (-2.2, -4.3, 2.0), (-2.2, 0.1, 0.9))
    shot(scene, cam, 36, (0.0, -4.2, 2.0), (0.0, 0.1, 0.95))
    shot(scene, cam, 64, (2.2, -4.1, 1.95), (2.2, 0.05, 0.7))
    shot(scene, cam, end, (0.0, -7.4, 2.8), (0.0, 0.0, 0.7))


def scene_projetado(scene, cam, p, end):
    for part in gem((-2.1, 0.1, 0.55), p["gold"], "entrada", 1.15):
        appear(part, 1, 12)
    lens = torus((0, 0.1, 0.9), 0.42, p["metal"], "operador", (1.57, 0, 0))
    appear(lens, 24, 38)
    lens.rotation_euler.z = 0
    lens.keyframe_insert("rotation_euler", frame=38)
    lens.rotation_euler.z = math.radians(180)
    lens.keyframe_insert("rotation_euler", frame=70)
    beam = cylinder((-1.4, 0.1, 0.8), (1.3, 0.1, 0.75), 0.025, p["beam"], "feixe")
    appear(beam, 40, 54)
    for part in gem((2.15, 0.1, 0.5), p["crystal"], "saida", 0.85):
        appear(part, 56, 72)
    shot(scene, cam, 1, (-1.6, -5.2, 2.1), (-1.2, 0.1, 0.7))
    shot(scene, cam, 36, (0.0, -5.6, 2.2), (0.0, 0.1, 0.8))
    shot(scene, cam, 68, (0.8, -5.6, 2.2), (0.6, 0.1, 0.75))
    shot(scene, cam, end, (0.0, -7.0, 2.6), (0.0, 0.0, 0.7))


def scene_fenomenal(scene, cam, p, end):
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.42, depth=0.28, location=(0, 0, 0.16))
    bowl = bpy.context.object
    bowl.name = "tigela"
    smooth(bowl, p["gold"])
    torus((0, 0, 0.30), 0.42, p["gold"], "borda", (0, 0, 0))
    rock = sphere((0.85, 0.35, 0.28), 0.28, p["stone"], "pedra")
    rock.scale = (1.1, 0.8, 0.7)
    for part in gem((-0.7, 0.45, 0.42), p["crystal"], "cristal", 0.7):
        pass
    shot(scene, cam, 1, (0.2, -1.7, 0.7), (0.1, 0.1, 0.35))
    shot(scene, cam, end // 2, (1.6, -2.4, 1.1), (0.1, 0.1, 0.35))
    shot(scene, cam, end, (0.0, -5.6, 2.6), (0.0, 0.1, 0.3))


def scene_fisica(scene, cam, p, end):
    block = cube((1.6, 0.2, 0.45), (1.1, 0.9, 0.9), p["stone"], "bloco")
    a = sphere((-2.2, -0.3, 0.28), 0.28, p["metal"], "esfera-a")
    b = sphere((-1.3, 0.45, 0.22), 0.22, p["metal"], "esfera-b")
    move(a, 1, (-2.2, -0.3, 0.28))
    move(a, end - 10, (0.7, 0.05, 0.28))
    move(b, 1, (-1.3, 0.45, 0.22))
    move(b, end - 16, (0.55, 0.4, 0.22))
    shot(scene, cam, 1, (-0.4, -4.6, 2.0), (0.0, 0.1, 0.4))
    shot(scene, cam, end, (0.6, -4.2, 1.8), (0.8, 0.15, 0.4))


def scene_estabilizacao(scene, cam, p, end):
    nodes = lattice((0, 0.1, 0.9), p["metal"], "rede", 1, 0.7)
    for i, obj in enumerate(nodes[:8]):
        base = obj.location.copy()
        move(obj, 8, (base.x + 0.08, base.y - 0.05, base.z + 0.06))
        move(obj, 20, (base.x - 0.07, base.y + 0.04, base.z - 0.04))
        move(obj, 36, (base.x + 0.03, base.y, base.z + 0.02))
        move(obj, 52, base)
    shot(scene, cam, 1, (0.2, -4.4, 2.0), (0, 0.1, 0.9))
    shot(scene, cam, end, (0.8, -4.0, 1.8), (0, 0.1, 0.85))


def scene_dependencia(scene, cam, p, end):
    names = ["I0", "C", "P", "R", "M"]
    for i, name in enumerate(names):
        width = 2.6 - i * 0.32
        step = cube((0, 0, 0.18 + i * 0.38), (width, 1.5, 0.32), p["stone"], f"nivel-{name}")
        appear(step, 1 + i * 6, 10 + i * 6)
        tag = label(name, (0, -0.95, 0.22 + i * 0.38), 0.26, p["ink"], f"txt-{name}")
        appear(tag, 4 + i * 6, 12 + i * 6)
    shot(scene, cam, 1, (0.2, -3.4, 0.8), (0, 0, 0.3))
    shot(scene, cam, end // 2, (0.4, -3.8, 1.6), (0, 0, 1.0))
    shot(scene, cam, end, (0.0, -6.4, 2.3), (0, 0, 0.95))


def scene_condicao(scene, cam, p, end):
    base = cube((0, 0, 0.18), (3.2, 2.0, 0.36), p["stone"], "base")
    appear(base, 1, 12)
    for i in range(3):
        floor = cube((0, 0, 0.55 + i * 0.42), (2.4 - i * 0.25, 1.5, 0.12), p["teal"], f"piso-{i}")
        appear(floor, 16 + i * 8, 26 + i * 8)
    shot(scene, cam, 1, (1.6, -4.2, 1.6), (0, 0, 0.6))
    shot(scene, cam, end, (0.2, -5.0, 2.2), (0, 0, 0.8))


def scene_podiua(scene, cam, p, end):
    colors = [p["gold"], p["teal"], p["crystal"], p["beam"], p["stone"]]
    for i, material in enumerate(colors):
        level = cube((0, 0, 0.2 + i * 0.42), (2.8 - i * 0.15, 1.6, 0.16), material, f"dom-{i}")
        appear(level, 1 + i * 14, 12 + i * 14)
    shot(scene, cam, 1, (0.3, -4.0, 1.0), (0, 0, 0.3))
    shot(scene, cam, end, (0.0, -6.2, 2.8), (0, 0, 1.1))


def scene_bars_compare(scene, cam, p, end, left, right, shift=False):
    bars(left, (-2.2, 0, 0), p["teal"], "esq", 1, 24)
    start_right = left if not shift else right
    objs = bars(start_right, (0.6, 0, 0), p["gold"], "dir", 28, 50)
    if shift:
        for obj, value in zip(objs, right):
            height = 0.25 + value * 1.6
            obj.scale.z = height
            obj.keyframe_insert("scale", frame=end - 8)
    shot(scene, cam, 1, (-0.4, -4.8, 2.1), (0, 0, 0.7))
    shot(scene, cam, end, (0.3, -5.2, 2.3), (0, 0, 0.7))


def scene_kl(scene, cam, p, end):
    left = [0.15, 0.35, 0.7, 0.4, 0.18]
    right_end = [0.55, 0.4, 0.2, 0.25, 0.45]
    bars(left, (-2.3, 0, 0), p["teal"], "p0", 1, 20)
    objs = bars(left, (0.5, 0, 0), p["gold"], "pe", 24, 42)
    for obj, value in zip(objs, right_end):
        height = 0.25 + value * 1.6
        obj.scale.z = height
        obj.keyframe_insert("scale", frame=end - 6)
    shot(scene, cam, 1, (0, -5.0, 2.2), (0, 0, 0.7))
    shot(scene, cam, end, (0.4, -5.4, 2.4), (0, 0, 0.7))


def scene_bulk(scene, cam, p, end):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1.5, location=(0, 0, 1.2))
    volume = bpy.context.object
    volume.name = "volume"
    volume.scale = (1.3, 1.0, 0.8)
    smooth(volume, p["teal"])
    volume.display_type = "SOLID"
    wall = cube((0, 1.7, 1.2), (3.2, 0.08, 2.2), p["gold"], "fronteira")
    appear(wall, 40, 58)
    shot(scene, cam, 1, (0.0, -0.2, 1.2), (0, 1.2, 1.2))
    shot(scene, cam, end // 2, (0.4, -2.2, 1.5), (0, 0.6, 1.2))
    shot(scene, cam, end, (0.0, -5.4, 2.2), (0, 0.4, 1.1))


def scene_boundary(scene, cam, p, end):
    scene_bulk(scene, cam, p, end)
    shot(scene, cam, 1, (0.2, -3.6, 1.8), (0, 0, 1.1))
    shot(scene, cam, end, (0.0, -1.6, 1.4), (0, 1.6, 1.2))


def scene_eeg(scene, cam, p, end):
    head = sphere(( -1.3, 0.2, 0.85), 0.7, p["stone"], "modelo")
    head.scale = (0.85, 0.95, 1.05)
    for i in range(8):
        ang = i * math.tau / 8
        electrode = sphere((-1.3 + 0.62 * math.cos(ang), 0.2 + 0.62 * math.sin(ang), 1.15), 0.06, p["metal"], f"eletrodo-{i}")
        appear(electrode, 8 + i, 16 + i)
    screen = cube((1.5, 0.4, 1.0), (1.8, 0.08, 1.1), p["teal"], "tela")
    appear(screen, 36, 50)
    shot(scene, cam, 1, (-1.3, -3.4, 1.6), (-1.3, 0.2, 0.9))
    shot(scene, cam, end, (0.4, -4.8, 2.0), (0.2, 0.2, 0.9))


def scene_proteina(scene, cam, p, end):
    beads = []
    for i in range(12):
        bead = sphere((-2.2 + i * 0.38, 0.2 * math.sin(i), 0.7), 0.14, p["teal"] if i % 2 == 0 else p["gold"], f"res-{i}")
        beads.append(bead)
        move(bead, 1, bead.location)
        folded = (-0.8 + 0.45 * math.cos(i * 0.9), 0.45 * math.sin(i * 0.9), 0.55 + 0.15 * (i % 3))
        move(bead, end - 8, folded)
    shot(scene, cam, 1, (0, -4.6, 1.8), (0, 0, 0.7))
    shot(scene, cam, end, (0.6, -4.2, 1.7), (0, 0, 0.7))


def scene_sincronizacao(scene, cam, p, end):
    eeg = cube((-2.2, 0.2, 0.7), (1.3, 0.8, 1.0), p["teal"], "eeg")
    qrng = cube((2.2, 0.2, 0.7), (1.3, 0.8, 1.0), p["gold"], "qrng")
    clock = torus((0, 0.2, 0.9), 0.4, p["brass"], "base", (1.57, 0, 0))
    appear(eeg, 1, 12)
    appear(qrng, 8, 20)
    appear(clock, 36, 50)
    left = cylinder((-1.5, 0.2, 0.7), (-0.45, 0.2, 0.85), 0.03, p["beam"], "fluxo-eeg")
    right = cylinder((1.5, 0.2, 0.7), (0.45, 0.2, 0.85), 0.03, p["beam"], "fluxo-qrng")
    appear(left, 52, 66)
    appear(right, 52, 66)
    shot(scene, cam, 1, (0, -5.2, 2.1), (0, 0.2, 0.8))
    shot(scene, cam, end, (0.3, -4.6, 1.9), (0, 0.2, 0.85))


def scene_generic_process(scene, cam, p, end, kind):
    if kind == "align":
        for i in range(5):
            obj = cube((-2 + i * 0.9, 0.4 * ((i % 2) * 2 - 1), 0.45), (0.5, 0.18, 0.18), p["teal"], f"peca-{i}")
            move(obj, 1, obj.location)
            move(obj, end - 10, (-2 + i * 0.9, 0, 0.45))
    elif kind == "gather":
        for i in range(9):
            obj = sphere((-2 + (i % 3), -1 + (i // 3), 0.4 + 0.2 * (i % 2)), 0.12, p["crystal"], f"ponto-{i}")
            move(obj, 1, obj.location)
            move(obj, end - 8, (-0.4 + 0.28 * (i % 3), 0.28 * (i // 3), 0.55))
    elif kind == "bridge":
        lattice((-1.8, 0.1, 0.8), p["teal"], "a", 1, 0.45)
        lattice((1.8, 0.1, 0.8), p["gold"], "b", 16, 0.45)
        mid = sphere((0, 0.1, 0.9), 0.22, p["crystal"], "meio")
        appear(mid, 36, 50)
        link = cylinder((-1.2, 0.1, 0.85), (1.2, 0.1, 0.85), 0.025, p["beam"], "ponte")
        appear(link, 52, 68)
    elif kind == "room":
        floor = cube((0, 0, 0.05), (2.6, 2.0, 0.08), p["stone"], "chao")
        appear(floor, 1, 12)
        for i, loc in enumerate(((-1.2, 0, 0.8), (1.2, 0, 0.8), (0, 0.95, 0.8))):
            wall = cube(loc, (0.08 if i < 2 else 2.4, 2.0 if i < 2 else 0.08, 1.4), p["teal"], f"parede-{i}")
            appear(wall, 16 + i * 10, 28 + i * 10)
    else:
        lattice((0, 0.1, 0.85), p["teal"], "base", 1)
    shot(scene, cam, 1, (0.2, -4.8, 2.1), (0, 0, 0.7))
    shot(scene, cam, end, (0.5, -5.2, 2.3), (0, 0, 0.7))


SECONDS = {
    "podiua": 11, "condicao": 8, "dependencia": 9, "consciencia": 9, "acesso": 8,
    "projecao": 12, "premanifesta": 8, "realidade": 9, "fenomenal": 9, "fisica": 9,
    "compartilhada": 10, "materia": 9, "estabilizacao": 8, "coletiva": 10, "multiagente": 11,
    "feedback": 10, "tsqp": 11, "mqc": 9, "cfq": 9, "sqp": 9, "ontoquantica": 10,
    "pcd": 9, "erhq": 10, "colinearidade": 8, "alfa": 8, "gama": 9, "kappa": 8,
    "psic": 8, "psin": 9, "pc": 9, "projetado": 8, "superposicao": 9, "hilbert": 8,
    "hcp": 11, "holografia": 9, "bulk": 8, "boundary": 8, "adscft": 11,
    "operador-ontoquantico": 9, "cdr": 11, "kernel": 9, "p0": 9, "pe": 9, "chi": 8,
    "deltachi": 9, "estado": 8, "kl": 8, "minima": 9, "markov": 9, "h1": 8, "mda": 10,
    "identificabilidade": 9, "mdl": 8, "priors": 8, "controle": 8, "surrogate": 9,
    "adversarial": 9, "oos": 8, "injectability": 9, "suficiencia": 9, "degenerescencia": 8,
    "falsificabilidade": 11, "energia": 8, "fmri": 9, "mobilidade": 8, "ecologia": 9,
    "proteina": 9, "eeg": 9, "rng": 8, "sincronizacao": 11,
}

KIND = {
    "consciencia": "bridge", "acesso": "bridge", "projecao": "gather", "premanifesta": "gather",
    "realidade": "room", "compartilhada": "room", "materia": "gather", "coletiva": "align",
    "multiagente": "align", "feedback": "bridge", "tsqp": "bridge", "mqc": "gather",
    "cfq": "align", "ontoquantica": "bridge", "pcd": "align", "erhq": "bridge",
    "colinearidade": "align", "alfa": "gather", "gama": "align", "kappa": "align",
    "psic": "align", "psin": "room", "pc": "bridge", "superposicao": "align",
    "hilbert": "gather", "hcp": "bridge", "holografia": "room", "adscft": "bridge",
    "operador-ontoquantico": "bridge", "cdr": "gather", "kernel": "align", "p0": "gather",
    "pe": "gather", "chi": "bridge", "deltachi": "bridge", "estado": "align",
    "minima": "align", "markov": "gather", "h1": "align", "mda": "room",
    "identificabilidade": "align", "mdl": "align", "priors": "gather", "controle": "align",
    "surrogate": "gather", "adversarial": "align", "oos": "room", "injectability": "gather",
    "suficiencia": "align", "degenerescencia": "align", "falsificabilidade": "bridge",
    "energia": "align", "fmri": "room", "mobilidade": "gather", "ecologia": "gather",
    "rng": "gather",
}


def scene_consciencia(scene, cam, p, end):
    base = cube((-2.2, 0.2, 0.32), (1.3, 0.95, 0.5), p["stone"], "fundamento")
    label("I0", (-2.2, -0.85, 0.95), 0.28, p["ink"], "rotulo-i0")
    nodes = [(-2.55, 0.15, 0.72), (-2.15, 0.4, 0.82), (-1.85, 0.05, 0.68), (-2.3, -0.15, 0.76)]
    for i, loc in enumerate(nodes):
        sphere(loc, 0.09, p["teal"], f"info-{i}")
    mediator = torus((0.15, 0.15, 0.95), 0.48, p["brass"], "mediador", rot=(1.2, 0.15, 0))
    appear(mediator, 26, 40)
    core = sphere((0.15, 0.15, 0.95), 0.18, p["crystal"], "nucleo-mediador")
    appear(core, 30, 44)
    tag = label("C", (0.15, -0.85, 1.7), 0.28, p["ink"], "rotulo-c")
    appear(tag, 30, 44)
    bridge = cylinder((-1.5, 0.18, 0.7), (-0.35, 0.15, 0.92), 0.03, p["beam"], "ponte")
    appear(bridge, 34, 46)
    groups = [
        [(1.7, 0.7, 0.42), (2.15, 0.45, 0.55), (1.85, 0.2, 0.38)],
        [(1.85, -0.05, 0.78), (2.3, 0.1, 0.9), (2.05, -0.35, 0.7)],
        [(1.6, -0.75, 0.4), (2.05, -0.95, 0.52), (2.4, -0.6, 0.36)],
    ]
    for gi, group in enumerate(groups):
        for pi, loc in enumerate(group):
            piece = cube(loc, (0.28, 0.28, 0.28), p["gold"] if gi == 1 else p["teal"], f"poss-{gi}-{pi}")
            appear(piece, 50 + gi * 8, 62 + gi * 8)
        link = cylinder((0.62, 0.15, 0.95), group[0], 0.02, p["gold"], f"liga-{gi}")
        appear(link, 56 + gi * 8, 68 + gi * 8)
    shot(scene, cam, 1, (-1.4, -5.4, 2.6), (-1.3, 0.1, 0.55))
    shot(scene, cam, int(end * 0.4), (0.0, -6.2, 2.8), (-0.2, 0.1, 0.7))
    shot(scene, cam, end, (0.2, -7.4, 3.1), (0.1, 0.0, 0.7))


def glass(name, color, alpha=0.38):
    material = mat(name, color, metallic=0.05, roughness=0.12, emit=0.08)
    bsdf = material.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Alpha"].default_value = alpha
    if "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = 0.85
    material.blend_method = "BLEND"
    material.use_backface_culling = False
    material.show_transparent_back = True
    material.use_screen_refraction = True
    material.refraction_depth = 0.15
    if hasattr(material, "shadow_method"):
        material.shadow_method = "NONE"
    return material


def plane(loc, scale, material, name, rot=(0.4, 0.2, 0.3)):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
    obj = bpy.context.object
    obj.name = name
    obj.scale = scale
    obj.rotation_euler = rot
    return smooth(obj, material)


def shell(loc, material, name, rot=(0.6, 0.2, 0.4)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=0.38, location=loc)
    obj = bpy.context.object
    obj.name = name
    obj.rotation_euler = rot
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="DESELECT")
    bpy.ops.object.mode_set(mode="OBJECT")
    for vertex in obj.data.vertices:
        vertex.select = vertex.co.z < -0.02
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.delete(type="VERT")
    bpy.ops.object.mode_set(mode="OBJECT")
    return smooth(obj, material)


def arc(loc, material, name, rot=(1.1, 0.2, 0.5)):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = 0.018
    curve.bevel_resolution = 3
    spline = curve.splines.new("BEZIER")
    spline.bezier_points.add(2)
    coords = ((-0.34, 0, 0), (0, 0.28, 0.08), (0.36, -0.04, 0))
    for point, coord in zip(spline.bezier_points, coords):
        point.co = coord
        point.handle_left_type = "AUTO"
        point.handle_right_type = "AUTO"
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    obj.data.materials.append(material)
    return obj


def frame_line(points, material, name):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = 0.012
    spline = curve.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for point, coord in zip(spline.points, points):
        point.co = (*coord, 1)
    spline.use_cyclic_u = True
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(material)
    return obj


def scene_projecao(scene, cam, p, end):
    mesa = bpy.data.objects.get("mesa")
    if mesa:
        mesa.hide_render = True
    scene.eevee.taa_render_samples = 16
    scene.eevee.use_bloom = True
    scene.eevee.bloom_intensity = 0.05
    scene.eevee.use_ssr = True
    scene.eevee.use_ssr_refraction = True
    cam.data.dof.use_dof = True
    cam.data.dof.aperture_fstop = 2.8
    glass_teal = glass("vidro-teal", (0.16, 0.55, 0.6), 0.42)
    glass_gold = glass("vidro-ouro", (0.62, 0.46, 0.22), 0.4)
    line_gold = mat("linha-ouro", (0.86, 0.7, 0.38), roughness=0.22, emit=1.6)
    line_teal = mat("linha-teal", (0.45, 0.82, 0.86), roughness=0.22, emit=1.1)

    joiners = [
        plane((-2.55, 0.55, 1.35), (0.95, 1.15, 1), glass_teal, "parede-esq", (0.35, 0.8, 0.25)),
        plane((2.45, 0.35, 1.15), (0.95, 1.15, 1), glass_gold, "parede-dir", (-0.25, -0.7, 0.2)),
        plane((-1.35, -0.85, 0.7), (1.35, 1.0, 1), glass_gold, "fundo", (0.7, 0.15, -0.3)),
        arc((-0.15, 0.95, 1.55), line_teal, "arco", (0.3, 0.5, 0.2)),
        frame_line([(-0.42, -0.28, 0), (0.42, -0.28, 0), (0.42, 0.28, 0), (-0.42, 0.28, 0)], line_gold, "moldura"),
        plane((0.85, -0.7, 0.55), (0.28, 0.95, 1), glass_teal, "coluna", (1.15, 0.2, 0.45)),
    ]
    joiners[4].location = (1.45, -0.75, 0.72)
    joiners[4].rotation_euler = (0.45, -0.35, 0.3)
    leftovers = [
        shell((-2.7, -0.55, 0.85), glass_teal, "casca", (0.5, 0.3, 0.2)),
        torus((2.75, -0.45, 0.95), 0.34, glass_teal, "anel", (1.1, 0.2, 0.4)),
        arc((2.15, 0.95, 1.45), p["brass"], "arco-solto", (0.8, -0.3, 0.4)),
        plane((-1.9, 1.05, 0.55), (0.7, 0.42, 1), glass_gold, "vela-solta", (0.9, -0.25, 0.35)),
        frame_line([(1.55, 0.85, 0.55), (2.05, 0.8, 0.62), (2.0, 1.15, 0.95), (1.52, 1.18, 0.88)], line_gold, "moldura-solta"),
    ]
    targets = [
        ((-1.05, 0.02, 1.05), (1.15, 0.4, 0.0)),
        ((1.05, 0.02, 1.05), (1.15, -0.4, 0.0)),
        ((0.0, 0.48, 1.05), (0.05, 0.0, 0.0)),
        ((0.0, 0.02, 1.72), (0.15, 0.0, 0.0)),
        ((0.0, -0.55, 1.05), (1.57, 0.0, 0.0)),
        ((0.0, 0.0, 1.05), (0.0, 0.0, 0.0)),
    ]
    organize = int(6 * FPS)
    formed = int(8.4 * FPS)
    for index, obj in enumerate(joiners):
        obj.keyframe_insert("location", frame=1)
        obj.keyframe_insert("rotation_euler", frame=1)
        drift = (
            obj.location.x + 0.07 * math.sin(index + 1),
            obj.location.y + 0.05 * math.cos(index),
            obj.location.z + 0.04,
        )
        move(obj, int(3 * FPS), drift)
        loc, rot = targets[index]
        move(obj, organize, loc)
        obj.rotation_euler = rot
        obj.keyframe_insert("rotation_euler", frame=organize)
        obj.keyframe_insert("location", frame=formed)
        obj.keyframe_insert("rotation_euler", frame=formed)
    for index, obj in enumerate(leftovers):
        obj.keyframe_insert("location", frame=1)
        obj.keyframe_insert("rotation_euler", frame=1)
        drift = (
            obj.location.x + 0.1 * math.sin(index + 2),
            obj.location.y + 0.08 * math.cos(index + 1),
            obj.location.z + 0.05 * math.sin(index),
        )
        move(obj, end, drift)
        obj.rotation_euler.z += 0.25
        obj.keyframe_insert("rotation_euler", frame=end)

    links = [
        ((-1.05, 0.02, 0.62), (-1.05, 0.02, 1.48)),
        ((1.05, 0.02, 0.62), (1.05, 0.02, 1.48)),
        ((-1.05, 0.42, 1.05), (0.0, 0.48, 1.05)),
        ((1.05, 0.42, 1.05), (0.0, 0.48, 1.05)),
        ((-1.05, -0.42, 1.05), (0.0, -0.55, 1.05)),
        ((1.05, -0.42, 1.05), (0.0, -0.55, 1.05)),
    ]
    for index, (a, b) in enumerate(links):
        rod = cylinder(a, b, 0.012, line_gold, f"relacao-{index}")
        appear(rod, int(3.3 * FPS), int(5.6 * FPS))

    contour = [
        ((-0.95, -0.42, 0.58), (-0.95, 0.48, 0.58)),
        ((0.95, -0.42, 0.58), (0.95, 0.48, 0.58)),
        ((-0.95, -0.42, 0.58), (0.95, -0.42, 0.58)),
        ((-1.05, -0.42, 1.48), (-1.05, 0.42, 1.48)),
        ((1.05, -0.42, 1.48), (1.05, 0.42, 1.48)),
        ((-0.95, -0.42, 0.58), (-0.95, -0.42, 1.52)),
        ((0.95, -0.42, 0.58), (0.95, -0.42, 1.52)),
        ((-0.95, 0.48, 0.58), (-0.95, 0.48, 1.52)),
        ((0.95, 0.48, 0.58), (0.95, 0.48, 1.52)),
        ((-0.95, 0.48, 0.58), (0.95, 0.48, 0.58)),
    ]
    for index, (a, b) in enumerate(contour):
        rod = cylinder(a, b, 0.014, line_gold, f"contorno-{index}")
        appear(rod, organize, formed, begin=0.06)

    shot(scene, cam, 1, (-3.1, -8.0, 2.35), (-0.6, 0.05, 1.05))
    shot(scene, cam, int(3 * FPS), (-1.5, -6.5, 2.1), (-0.15, 0.05, 1.05))
    shot(scene, cam, int(6 * FPS), (0.15, -5.5, 1.95), (0.05, 0.0, 1.1))
    shot(scene, cam, int(9 * FPS), (2.05, -5.9, 2.05), (0.15, 0.0, 1.1))
    shot(scene, cam, end, (1.35, -6.7, 2.15), (0.1, 0.05, 1.08))
    for frame, distance in ((1, 6.2), (int(6 * FPS), 4.6), (end, 5.4)):
        scene.frame_set(frame)
        cam.data.dof.focus_distance = distance
        cam.data.keyframe_insert("dof.focus_distance", frame=frame)


def build():
    seconds = SECONDS[TERM]
    scene = clear(seconds)
    cam = studio(scene)
    colors = palette()
    end = scene.frame_end
    if TERM == "sqp":
        scene_sqp(scene, cam, colors, end)
    elif TERM in ("projetado", "pc"):
        scene_projetado(scene, cam, colors, end)
    elif TERM == "fenomenal":
        scene_fenomenal(scene, cam, colors, end)
    elif TERM == "fisica":
        scene_fisica(scene, cam, colors, end)
    elif TERM == "estabilizacao":
        scene_estabilizacao(scene, cam, colors, end)
    elif TERM == "dependencia":
        scene_dependencia(scene, cam, colors, end)
    elif TERM == "condicao":
        scene_condicao(scene, cam, colors, end)
    elif TERM == "podiua":
        scene_podiua(scene, cam, colors, end)
    elif TERM == "kl":
        scene_kl(scene, cam, colors, end)
    elif TERM in ("cdr", "pe", "h1", "energia"):
        scene_bars_compare(scene, cam, colors, end, [0.2, 0.45, 0.7, 0.4], [0.35, 0.5, 0.55, 0.48], shift=True)
    elif TERM == "bulk":
        scene_bulk(scene, cam, colors, end)
    elif TERM == "boundary":
        scene_boundary(scene, cam, colors, end)
    elif TERM == "eeg":
        scene_eeg(scene, cam, colors, end)
    elif TERM == "proteina":
        scene_proteina(scene, cam, colors, end)
    elif TERM == "sincronizacao":
        scene_sincronizacao(scene, cam, colors, end)
    elif TERM == "consciencia":
        scene_consciencia(scene, cam, colors, end)
    elif TERM == "projecao":
        scene_projecao(scene, cam, colors, end)
    elif TERM in blender_cenas_extra.SCENES:
        blender_cenas_extra.attach({
            "api_torus": torus, "api_sphere": sphere, "api_gem": gem, "api_shot": shot,
            "api_cube": cube, "api_appear": appear, "api_lattice": lattice, "api_move": move,
        })
        blender_cenas_extra.SCENES[TERM](scene, cam, colors, end)
    else:
        scene_generic_process(scene, cam, colors, end, KIND.get(TERM, "gather"))
    return scene


def main():
    scene = build()
    frames = [1, scene.frame_end // 2, scene.frame_end] if PREVIEW else range(1, scene.frame_end + 1)
    for frame in frames:
        scene.frame_set(frame)
        scene.render.filepath = f"{OUT}/f{frame:03d}.png"
        bpy.ops.render.render(write_still=True)
        print("FRAME", TERM, frame, flush=True)


if __name__ == "__main__":
    main()
