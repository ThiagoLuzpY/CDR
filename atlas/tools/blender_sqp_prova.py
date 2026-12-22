"""Prova de cena 3D para o vídeo do SQP. Não usa a foto do termo nem a simulação."""

import math
import sys

import bpy
from mathutils import Vector

OUT = "/tmp/vidreal/sqp-prova"
FPS = 12
SECONDS = 9


def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.eevee.taa_render_samples = 12
    scene.eevee.use_gtao = True
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.fps = FPS
    scene.render.image_settings.file_format = "PNG"
    scene.frame_start = 1
    scene.frame_end = FPS * SECONDS
    world = bpy.data.worlds.new("estudio")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.012, 0.018, 0.028, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.4
    scene.world = world
    return scene


def material(name, color, metallic=0.0, roughness=0.35, emit=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emit:
        bsdf.inputs["Emission Color"].default_value = (*color, 1)
        bsdf.inputs["Emission Strength"].default_value = emit
    return mat


def assign(obj, mat):
    obj.data.materials.append(mat)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.shade_smooth()
    return obj


def sphere(loc, radius, mat, name):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=radius, location=loc)
    obj = bpy.context.object
    obj.name = name
    return assign(obj, mat)


def cylinder_between(a, b, radius, mat, name):
    a, b = Vector(a), Vector(b)
    mid = (a + b) / 2
    direction = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=radius, depth=direction.length, location=mid)
    obj = bpy.context.object
    obj.name = name
    obj.rotation_mode = "QUATERNION"
    obj.rotation_quaternion = direction.to_track_quat("Z", "Y")
    return assign(obj, mat)


def key_scale(obj, frame, scale):
    obj.scale = (scale, scale, scale)
    obj.keyframe_insert("scale", frame=frame)


def key_loc(obj, frame, loc):
    obj.location = loc
    obj.keyframe_insert("location", frame=frame)


def look_at(cam, target):
    direction = Vector(target) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def build():
    scene = clear()
    stone = material("pedra", (0.045, 0.05, 0.055), roughness=0.55)
    glass = material("vidro", (0.18, 0.62, 0.7), metallic=0.35, roughness=0.18, emit=0.35)
    brass = material("latao", (0.78, 0.55, 0.22), metallic=0.92, roughness=0.22)
    crystal = material("cristal", (0.12, 0.48, 0.58), metallic=0.2, roughness=0.12, emit=0.2)
    beam = material("feixe", (0.55, 0.9, 1.0), roughness=0.15, emit=6.0)

    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -0.08))
    table = bpy.context.object
    table.scale = (8.4, 4.2, 0.16)
    assign(table, stone)

    bpy.ops.object.light_add(type="AREA", location=(1.6, -3.2, 3.8))
    lamp = bpy.context.object
    lamp.data.energy = 900
    lamp.data.size = 2.2
    lamp.data.color = (1.0, 0.93, 0.82)
    bpy.ops.object.light_add(type="AREA", location=(-3.6, 1.8, 2.6))
    fill = bpy.context.object
    fill.data.energy = 260
    fill.data.size = 3.0
    fill.data.color = (0.45, 0.7, 0.95)
    bpy.ops.object.light_add(type="POINT", location=(2.4, -1.2, 2.4))
    rim = bpy.context.object
    rim.data.energy = 180
    rim.data.color = (0.7, 0.9, 1.0)

    # Estado informacional: rede de nós.
    nodes = []
    coords = []
    for i in range(8):
        ang = i * math.tau / 8
        coords.append((-2.3 + 0.72 * math.cos(ang), 0.15 + 0.72 * math.sin(ang), 0.85))
    coords.append((-2.3, 0.15, 1.55))
    coords.append((-2.3, 0.15, 0.25))
    for i, loc in enumerate(coords):
        node = sphere(loc, 0.09, glass, f"no-{i}")
        key_scale(node, 1, 0.45)
        key_scale(node, 14, 1.0)
        nodes.append(node)
    for i, a in enumerate(coords):
        for j, b in enumerate(coords):
            if j <= i:
                continue
            if (Vector(a) - Vector(b)).length < 1.05:
                rod = cylinder_between(a, b, 0.018, glass, f"haste-{i}-{j}")
                key_scale(rod, 8, 0.01)
                key_scale(rod, 28, 1.0)

    # Componente consciente: anéis de fase, distintos da foto do glossário.
    rings = []
    for i, radius in enumerate((0.28, 0.46, 0.64)):
        bpy.ops.mesh.primitive_torus_add(
            major_radius=radius, minor_radius=0.035, location=(0.0, 0.1, 0.95),
            major_segments=48, minor_segments=12,
        )
        ring = bpy.context.object
        ring.name = f"anel-{i}"
        ring.rotation_euler = (math.radians(70), 0, math.radians(18 * i))
        assign(ring, brass)
        key_scale(ring, 30, 0.01)
        key_scale(ring, 48, 1.0)
        ring.rotation_euler.z = 0
        ring.keyframe_insert("rotation_euler", frame=48)
        ring.rotation_euler.z = math.radians(140 + 40 * i)
        ring.keyframe_insert("rotation_euler", frame=108)
        rings.append(ring)

    # Projeção: cristal e padrão geométrico sobre a mesa.
    bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=0.42, radius2=0.0, depth=0.85, location=(2.25, 0.05, 0.92))
    gem_top = bpy.context.object
    gem_top.name = "cristal-topo"
    gem_top.data.materials.append(crystal)
    bpy.ops.object.shade_flat()
    bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=0.42, radius2=0.0, depth=0.55, location=(2.25, 0.05, 0.28))
    gem_base = bpy.context.object
    gem_base.name = "cristal-base"
    gem_base.rotation_euler = (math.pi, 0, 0)
    gem_base.data.materials.append(crystal)
    bpy.ops.object.shade_flat()
    for gem, start in ((gem_top, 58), (gem_base, 58)):
        key_scale(gem, start, 0.05)
        key_scale(gem, 78, 1.0)

    pattern_pts = [(2.55, -0.85, 0.12), (3.15, -0.35, 0.12), (2.95, 0.35, 0.12), (2.35, 0.15, 0.12)]
    for i, loc in enumerate(pattern_pts):
        mark = sphere(loc, 0.045, beam, f"marca-{i}")
        key_scale(mark, 74, 0.01)
        key_scale(mark, 90, 1.0)
    for i in range(len(pattern_pts)):
        a = pattern_pts[i]
        b = pattern_pts[(i + 1) % len(pattern_pts)]
        edge = cylinder_between(a, b, 0.012, beam, f"proj-{i}")
        key_scale(edge, 78, 0.01)
        key_scale(edge, 94, 1.0)

    # Relação entre as três estruturas.
    links = [
        ((-1.55, 0.15, 0.95), (-0.7, 0.12, 0.95)),
        ((0.7, 0.12, 0.95), (1.7, 0.08, 0.9)),
    ]
    for i, (a, b) in enumerate(links):
        link = cylinder_between(a, b, 0.02, beam, f"relacao-{i}")
        key_scale(link, 92, 0.01)
        key_scale(link, 104, 1.0)

    bpy.ops.object.camera_add(location=(-2.3, -4.6, 2.1))
    cam = bpy.context.object
    cam.data.lens = 35
    scene.camera = cam
    shots = [
        (1, (-2.3, -4.4, 2.0), (-2.3, 0.15, 0.9)),
        (36, (-2.15, -4.2, 1.95), (-2.2, 0.15, 0.95)),
        (54, (0.0, -4.3, 2.0), (0.0, 0.1, 0.95)),
        (78, (2.25, -4.2, 1.95), (2.25, 0.05, 0.85)),
        (108, (0.0, -7.6, 2.9), (0.0, 0.0, 0.75)),
    ]
    for frame, loc, target in shots:
        scene.frame_set(frame)
        cam.location = loc
        look_at(cam, target)
        cam.keyframe_insert("location", frame=frame)
        cam.keyframe_insert("rotation_euler", frame=frame)

    return scene


def main():
    scene = build()
    preview = "--preview" in sys.argv
    frames = [1, 24, 48, 72, 96, 108] if preview else range(scene.frame_start, scene.frame_end + 1)
    for frame in frames:
        scene.frame_set(frame)
        scene.render.filepath = f"{OUT}/f{frame:03d}.png"
        bpy.ops.render.render(write_still=True)
        print("FRAME", frame, flush=True)


if __name__ == "__main__":
    main()
