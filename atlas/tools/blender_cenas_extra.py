"""Cenas adicionais, cada uma com ação própria."""

import math

import bpy


def attach(api):
    g = globals()
    g.update(api)


def compartilhada(scene, cam, p, end):
    bowl = api_torus((0, 0, 0.28), 0.4, p["gold"], "tigela")
    bowl.scale = (1, 1, 0.4)
    api_sphere((0.9, 0.3, 0.26), 0.26, p["stone"], "pedra")
    api_gem((-0.75, 0.4, 0.4), p["crystal"], "cristal", 0.65)
    api_shot(scene, cam, 1, (0.1, -1.8, 0.75), (0, 0.1, 0.35))
    api_shot(scene, cam, end // 3, (2.2, -1.6, 1.0), (0, 0.1, 0.35))
    api_shot(scene, cam, 2 * end // 3, (-2.0, -2.0, 1.2), (0, 0.1, 0.35))
    api_shot(scene, cam, end, (0.0, -5.4, 2.5), (0, 0.1, 0.3))


def materia(scene, cam, p, end):
    soft = api_sphere((0, 0.1, 0.7), 0.7, p["teal"], "forma")
    soft.scale = (1.3, 0.8, 0.6)
    soft.keyframe_insert("scale", frame=1)
    soft.scale = (0.7, 0.7, 0.7)
    soft.keyframe_insert("scale", frame=end - 12)
    solid = api_cube((0, 0.1, 0.55), (1.1, 1.1, 1.1), p["stone"], "solido")
    api_appear(solid, end // 2, end - 10)
    api_shot(scene, cam, 1, (0.4, -4.2, 1.8), (0, 0.1, 0.6))
    api_shot(scene, cam, end, (0.8, -4.0, 1.7), (0, 0.1, 0.55))


def tsqp(scene, cam, p, end):
    api_lattice((-2.4, 0.1, 0.8), p["gold"], "info", 1, 0.42)
    for i, radius in enumerate((0.22, 0.36, 0.5)):
        ring = api_torus((-0.7, 0.1, 0.85), radius, p["teal"], f"cfq-{i}")
        api_appear(ring, 24, 38)
    lens = api_torus((0.9, 0.1, 0.85), 0.38, p["metal"], "proj", (1.57, 0, 0))
    api_appear(lens, 48, 62)
    api_gem((2.3, 0.1, 0.5), p["crystal"], "obs", 0.8)
    for name in ("obs-topo", "obs-base"):
        api_appear(bpy.data.objects[name], 66, 80)
    api_shot(scene, cam, 1, (-2.4, -4.0, 1.9), (-2.4, 0.1, 0.8))
    api_shot(scene, cam, 40, (-0.7, -4.0, 1.9), (-0.7, 0.1, 0.85))
    api_shot(scene, cam, 70, (1.4, -4.2, 1.9), (1.5, 0.1, 0.7))
    api_shot(scene, cam, end, (0.0, -7.2, 2.7), (0.0, 0.0, 0.7))


def cfq(scene, cam, p, end):
    marks = []
    for i in range(7):
        mark = api_cube((-2.1 + i * 0.7, 0.55 * ((i % 2) * 2 - 1), 0.55), (0.12, 0.55, 0.08), p["gold"], f"fase-{i}")
        marks.append(mark)
        api_move(mark, 1, mark.location)
        api_move(mark, end - 12, (-2.1 + i * 0.7, 0, 0.55))
        mark.rotation_euler.z = 0.4 * ((i % 2) * 2 - 1)
        mark.keyframe_insert("rotation_euler", frame=1)
        mark.rotation_euler.z = 0
        mark.keyframe_insert("rotation_euler", frame=end - 12)
    api_shot(scene, cam, 1, (0, -4.6, 1.9), (0, 0, 0.55))
    api_shot(scene, cam, end, (0.3, -4.2, 1.7), (0, 0, 0.55))


def markov(scene, cam, p, end):
    spots = [(-2.2, 0.2, 0.35), (-0.7, -0.6, 0.35), (0.6, 0.5, 0.35), (2.1, -0.2, 0.35)]
    for i, loc in enumerate(spots):
        node = api_sphere(loc, 0.22, p["teal"] if i == 0 else p["gold"], f"estado-{i}")
        api_appear(node, 1 + i * 8, 10 + i * 8)
    walker = api_sphere(spots[0], 0.12, p["beam"], "trajeto")
    for i, loc in enumerate(spots):
        api_move(walker, 12 + i * 18, (loc[0], loc[1], 0.7))
    api_shot(scene, cam, 1, (0, -4.8, 2.2), (0, 0, 0.4))
    api_shot(scene, cam, end, (0.4, -4.4, 2.0), (0.2, 0, 0.4))


def falsificabilidade(scene, cam, p, end):
    hypo = api_cube((-2.0, 0.1, 0.7), (1.2, 0.8, 1.0), p["gold"], "hipotese")
    test = api_cube((0.0, 0.1, 0.7), (1.2, 0.8, 1.0), p["teal"], "teste")
    fail = api_cube((2.0, 0.1, 0.7), (1.2, 0.8, 1.0), p["warn"], "falha")
    api_appear(hypo, 1, 14)
    api_appear(test, 28, 42)
    api_appear(fail, 58, 74)
    api_shot(scene, cam, 1, (-2.0, -4.0, 1.8), (-2.0, 0.1, 0.7))
    api_shot(scene, cam, 48, (0.0, -4.2, 1.8), (0, 0.1, 0.7))
    api_shot(scene, cam, end, (0.2, -6.2, 2.3), (0, 0.1, 0.7))


def mobilidade(scene, cam, p, end):
    road_a = api_cube((0, -0.6, 0.04), (5.5, 0.18, 0.04), p["gold"], "via-a")
    road_b = api_cube((0, 0.7, 0.04), (5.5, 0.18, 0.04), p["teal"], "via-b")
    cars = []
    for i in range(4):
        car = api_cube((-2.4, -0.6 if i % 2 == 0 else 0.7, 0.16), (0.28, 0.16, 0.12), p["metal"], f"carro-{i}")
        cars.append(car)
        api_move(car, 1, car.location)
        api_move(car, end - 6, (2.2, car.location.y, 0.16))
    api_shot(scene, cam, 1, (0, -4.4, 3.2), (0, 0, 0.1))
    api_shot(scene, cam, end, (0.6, -3.8, 2.8), (0.2, 0, 0.1))


def rng(scene, cam, p, end):
    device = api_cube((-1.6, 0.2, 0.55), (1.4, 1.0, 0.9), p["metal"], "aparelho")
    screen = api_cube((1.3, 0.3, 0.9), (1.6, 0.08, 1.0), p["teal"], "tela")
    api_appear(device, 1, 12)
    api_appear(screen, 20, 34)
    for i, value in enumerate((0.3, 0.7, 0.45, 0.8, 0.25, 0.6)):
        bit = api_cube((0.5 + i * 0.28, 0.1, 0.2 + value), (0.16, 0.16, 0.16), p["gold"], f"bit-{i}")
        api_appear(bit, 36 + i * 6, 44 + i * 6)
    api_shot(scene, cam, 1, (-1.6, -3.8, 1.7), (-1.6, 0.2, 0.6))
    api_shot(scene, cam, end, (0.3, -4.8, 2.0), (0.2, 0.2, 0.7))


def fmri(scene, cam, p, end):
    ring = api_torus((0, 0.2, 0.9), 1.15, p["metal"], "anel", (1.57, 0, 0))
    head = api_sphere((0, 0.2, 0.7), 0.55, p["stone"], "modelo")
    api_appear(ring, 1, 14)
    api_appear(head, 8, 20)
    for i in range(5):
        spot = api_sphere((-0.3 + i * 0.15, 0.0, 0.85), 0.06, p["beam"], f"sinal-{i}")
        api_appear(spot, 36 + i * 6, 46 + i * 6)
    api_shot(scene, cam, 1, (0.2, -4.4, 1.8), (0, 0.2, 0.8))
    api_shot(scene, cam, end, (0.8, -3.8, 1.6), (0, 0.2, 0.8))


def acesso(scene, cam, p, end):
    api_lattice((-1.8, 0.1, 0.8), p["gold"], "esq", 1, 0.42)
    api_lattice((1.8, 0.1, 0.8), p["teal"], "dir", 14, 0.42)
    mid = api_sphere((0, 0.1, 0.9), 0.28, p["crystal"], "mediador")
    api_appear(mid, 32, 46)
    api_shot(scene, cam, 1, (-1.6, -4.2, 1.9), (-1.4, 0.1, 0.8))
    api_shot(scene, cam, end // 2, (0.0, -4.4, 1.9), (0, 0.1, 0.9))
    api_shot(scene, cam, end, (0.0, -6.2, 2.4), (0, 0.1, 0.8))


def premanifesta(scene, cam, p, end):
    pts = []
    for i in range(8):
        obj = api_sphere((-2.2 + (i % 4) * 0.7, -0.8 + (i // 4) * 1.2, 0.45), 0.12, p["crystal"], f"poss-{i}")
        pts.append(obj)
        api_move(obj, 1, obj.location)
        api_move(obj, end - 10, (-0.45 + (i % 4) * 0.3, -0.2 + (i // 4) * 0.3, 0.55))
    api_shot(scene, cam, 1, (0, -4.6, 2.0), (0, 0, 0.5))
    api_shot(scene, cam, end, (0.3, -3.8, 1.7), (0, 0, 0.55))


def coletiva(scene, cam, p, end):
    nodes = []
    for i in range(6):
        ang = i * 1.047
        node = api_sphere((1.6 * __import__("math").cos(ang), 1.1 * __import__("math").sin(ang), 0.4), 0.16, p["teal"], f"elem-{i}")
        nodes.append(node)
        api_appear(node, 1 + i * 4, 10 + i * 4)
    api_shot(scene, cam, 1, (0, -4.8, 2.4), (0, 0, 0.4))
    api_shot(scene, cam, end, (0.4, -4.2, 2.1), (0, 0, 0.4))


def multiagente(scene, cam, p, end):
    colors = (p["gold"], p["teal"], p["crystal"])
    for g, material in enumerate(colors):
        for i in range(3):
            obj = api_sphere((-2.2 + g * 2.1, -0.4 + i * 0.4, 0.4), 0.16, material, f"ag-{g}-{i}")
            api_appear(obj, 1 + g * 8, 10 + g * 8)
            api_move(obj, 20 + g * 6, obj.location)
            api_move(obj, end - 12, (-0.6 + g * 0.55, -0.2 + i * 0.25, 0.45))
    api_shot(scene, cam, 1, (0, -5.2, 2.2), (0, 0, 0.4))
    api_shot(scene, cam, end, (0.2, -4.4, 1.9), (0, 0, 0.45))


def feedback(scene, cam, p, end):
    for i in range(4):
        step = api_cube((0, 0, 0.2 + i * 0.38), (2.4 - i * 0.35, 1.4, 0.28), p["stone"], f"fb-{i}")
        api_appear(step, 1 + i * 6, 10 + i * 6)
    retorno = api_torus((1.3, 0, 1.0), 0.55, p["teal"], "retorno", (1.2, 0.4, 0))
    api_appear(retorno, 40, 56)
    api_shot(scene, cam, 1, (0.4, -4.4, 1.8), (0, 0, 0.8))
    api_shot(scene, cam, end, (0.8, -5.0, 2.2), (0.2, 0, 0.9))


def estado(scene, cam, p, end):
    for i in range(4):
        block = api_cube((-2.1 + i * 1.4, 0.1, 0.45), (0.9, 0.7, 0.7), p["teal"] if i < 3 else p["gold"], f"it-{i}")
        api_appear(block, 1 + i * 16, 12 + i * 16)
    api_shot(scene, cam, 1, (-2.0, -4.0, 1.8), (-2.0, 0.1, 0.45))
    api_shot(scene, cam, end, (0.2, -5.4, 2.2), (0, 0.1, 0.45))


def chi(scene, cam, p, end):
    a = api_sphere((-1.4, 0.2, 0.55), 0.32, p["teal"], "comp-a")
    b = api_sphere((1.4, 0.2, 0.55), 0.32, p["gold"], "comp-b")
    api_appear(a, 1, 12)
    api_appear(b, 8, 20)
    api_move(a, 28, a.location)
    api_move(b, 28, b.location)
    api_move(a, end - 10, (-0.55, 0.2, 0.55))
    api_move(b, end - 10, (0.55, 0.2, 0.55))
    api_shot(scene, cam, 1, (0, -4.6, 1.9), (0, 0.2, 0.55))
    api_shot(scene, cam, end, (0.2, -4.0, 1.7), (0, 0.2, 0.55))


def ecologia(scene, cam, p, end):
    for i, loc in enumerate(((-1.6, -0.4, 0.2), (0.2, 0.6, 0.18), (1.5, -0.3, 0.22))):
        patch = api_sphere(loc, 0.45, p["green"], f"nicho-{i}")
        patch.scale = (1.2, 0.8, 0.25)
        api_appear(patch, 1 + i * 6, 12 + i * 6)
    for i in range(5):
        bug = api_sphere((-1.8 + i * 0.7, 0.1, 0.4), 0.1, p["gold"], f"sp-{i}")
        api_appear(bug, 24 + i * 5, 32 + i * 5)
    api_shot(scene, cam, 1, (0, -4.4, 2.6), (0, 0, 0.2))
    api_shot(scene, cam, end, (0.5, -3.8, 2.2), (0.1, 0, 0.25))


def mda(scene, cam, p, end):
    names_z = (0.25, 0.6, 0.95, 1.3, 1.65)
    for i, z in enumerate(names_z):
        layer = api_cube((0, 0, z), (2.2, 1.3, 0.22), p["teal"] if i % 2 == 0 else p["gold"], f"camada-{i}")
        api_appear(layer, 1 + i * 12, 12 + i * 12)
    api_shot(scene, cam, 1, (0.6, -4.2, 1.4), (0, 0, 0.4))
    api_shot(scene, cam, end, (0.2, -5.4, 2.4), (0, 0, 1.0))


def priors(scene, cam, p, end):
    for i, h in enumerate((0.4, 0.8, 0.5, 0.3)):
        bar = api_cube((-1.6 + i * 0.4, 0, h / 2), (0.28, 0.28, h), p["teal"], f"prior-{i}")
        api_appear(bar, 1, 14)
    data = api_sphere((0.4, 0.2, 0.7), 0.18, p["beam"], "dado")
    api_appear(data, 28, 40)
    for i, h in enumerate((0.25, 0.45, 0.9, 0.55)):
        bar = api_cube((1.1 + i * 0.4, 0, h / 2), (0.28, 0.28, h), p["gold"], f"post-{i}")
        api_appear(bar, 48 + i * 4, 60 + i * 4)
    api_shot(scene, cam, 1, (-1.0, -4.4, 1.9), (-1.0, 0, 0.5))
    api_shot(scene, cam, end, (0.4, -5.2, 2.2), (0.2, 0, 0.5))


def realidade(scene, cam, p, end):
    floor = api_cube((0, 0, 0.05), (2.8, 2.0, 0.08), p["stone"], "chao")
    api_appear(floor, 1, 12)
    for i, loc in enumerate(((-1.3, 0, 0.85), (1.3, 0, 0.85), (0, 0.95, 0.85), (0, -0.95, 0.85))):
        wall = api_cube(loc, (0.08 if i < 2 else 2.6, 1.9 if i < 2 else 0.08, 1.5), p["teal"], f"limite-{i}")
        api_appear(wall, 16 + i * 10, 28 + i * 10)
    api_shot(scene, cam, 1, (0.4, -4.6, 2.0), (0, 0, 0.6))
    api_shot(scene, cam, end, (0.8, -5.0, 2.3), (0, 0, 0.7))


def hilbert(scene, cam, p, end):
    api_cube((0, 0, 0.04), (0.04, 2.2, 0.04), p["gold"], "eixo-x")
    api_cube((0, 0, 0.04), (2.2, 0.04, 0.04), p["gold"], "eixo-y")
    api_cube((0, 0, 1.1), (0.04, 0.04, 2.2), p["teal"], "eixo-z")
    vec = api_sphere((0.8, 0.5, 0.9), 0.1, p["beam"], "estado")
    api_appear(vec, 20, 34)
    api_move(vec, 40, (0.8, 0.5, 0.9))
    api_move(vec, end - 8, (1.1, 0.2, 0.2))
    api_shot(scene, cam, 1, (2.4, -3.6, 2.2), (0, 0, 0.7))
    api_shot(scene, cam, end, (1.6, -4.2, 1.6), (0.4, 0, 0.4))


def consciencia(scene, cam, p, end):
    api_lattice((-2.0, 0.1, 0.75), p["gold"], "fund", 1, 0.4)
    mid = api_sphere((0, 0.1, 0.85), 0.34, p["crystal"], "mediador")
    api_appear(mid, 24, 40)
    for i in range(3):
        form = api_cube((1.3 + i * 0.45, 0.1, 0.4), (0.32, 0.32, 0.32), p["teal"], f"poss-{i}")
        api_appear(form, 48 + i * 8, 58 + i * 8)
    api_shot(scene, cam, 1, (-2.0, -4.2, 1.9), (-1.8, 0.1, 0.75))
    api_shot(scene, cam, end, (0.2, -6.0, 2.3), (0, 0.1, 0.7))


def identificabilidade(scene, cam, p, end):
    left = api_cube((-1.3, -0.4, 0.7), (0.5, 0.5, 1.2), p["teal"], "claro-a")
    right = api_cube((-0.5, 0.4, 0.45), (0.5, 0.5, 0.7), p["gold"], "claro-b")
    api_appear(left, 1, 14)
    api_appear(right, 8, 20)
    near_a = api_cube((0.8, 0.0, 0.55), (0.5, 0.5, 0.9), p["teal"], "quase-a")
    near_b = api_cube((1.35, 0.05, 0.52), (0.5, 0.5, 0.86), p["gold"], "quase-b")
    api_appear(near_a, 40, 54)
    api_appear(near_b, 48, 62)
    api_shot(scene, cam, 1, (-0.8, -4.2, 1.8), (-0.8, 0, 0.6))
    api_shot(scene, cam, end, (0.4, -5.0, 2.1), (0.2, 0, 0.55))


def controle(scene, cam, p, end):
    treat = api_cube((-1.3, 0.1, 0.7), (1.2, 0.9, 1.1), p["gold"], "tratado")
    ctrl = api_cube((1.3, 0.1, 0.45), (1.2, 0.9, 0.7), p["teal"], "controle")
    api_appear(treat, 1, 14)
    api_appear(ctrl, 10, 24)
    api_move(treat, 30, treat.location)
    treat.scale.z = 1.1
    treat.keyframe_insert("scale", frame=30)
    treat.scale.z = 1.5
    treat.keyframe_insert("scale", frame=end - 10)
    api_shot(scene, cam, 1, (0, -4.8, 2.0), (0, 0.1, 0.6))
    api_shot(scene, cam, end, (0.3, -4.4, 1.8), (0, 0.1, 0.7))


def align_pieces(scene, cam, p, end, count=5):
    for i in range(count):
        piece = api_cube((-2.0 + i * 0.9, 0.5 * ((i % 2) * 2 - 1), 0.4), (0.55, 0.22, 0.22), p["teal"] if i % 2 == 0 else p["gold"], f"alin-{i}")
        api_move(piece, 1, piece.location)
        api_move(piece, end - 12, (-2.0 + i * 0.9, 0, 0.4))
    api_shot(scene, cam, 1, (0, -4.8, 2.0), (0, 0, 0.4))
    api_shot(scene, cam, end, (0.3, -4.3, 1.8), (0, 0, 0.4))


def two_approach(scene, cam, p, end):
    left = api_cube((-1.8, 0.1, 0.6), (1.1, 0.8, 0.9), p["gold"], "esq")
    right = api_cube((1.8, 0.1, 0.6), (1.1, 0.8, 0.9), p["teal"], "dir")
    api_appear(left, 1, 12)
    api_appear(right, 8, 20)
    api_move(left, 24, left.location)
    api_move(right, 24, right.location)
    api_move(left, end - 16, (-0.7, 0.1, 0.6))
    api_move(right, end - 16, (0.7, 0.1, 0.6))
    zone = api_sphere((0, 0.1, 0.7), 0.22, p["beam"], "zona")
    api_appear(zone, end - 20, end - 8)
    api_shot(scene, cam, 1, (0, -5.0, 2.0), (0, 0.1, 0.6))
    api_shot(scene, cam, end, (0.2, -4.4, 1.8), (0, 0.1, 0.65))


def volume_boundary(scene, cam, p, end):
    vol = api_sphere(( -0.8, 0.1, 0.9), 0.85, p["teal"], "volume")
    vol.scale = (1.1, 0.8, 0.9)
    wall = api_cube((1.5, 0.1, 0.9), (0.08, 1.8, 1.6), p["gold"], "borda")
    api_appear(vol, 1, 14)
    api_appear(wall, 28, 44)
    api_shot(scene, cam, 1, (-0.6, -4.2, 1.8), (-0.6, 0.1, 0.9))
    api_shot(scene, cam, end, (0.6, -5.0, 2.1), (0.3, 0.1, 0.9))


def vector_turn(scene, cam, p, end):
    axis = api_cube((0, 0, 0.05), (2.4, 0.04, 0.04), p["gold"], "eixo")
    arrow = api_cube((0.6, 0, 0.7), (1.2, 0.08, 0.08), p["teal"], "vetor")
    arrow.rotation_euler.z = 0.8
    arrow.keyframe_insert("rotation_euler", frame=1)
    arrow.rotation_euler.z = -0.4
    arrow.keyframe_insert("rotation_euler", frame=end - 8)
    api_shot(scene, cam, 1, (0.2, -4.2, 2.0), (0, 0, 0.6))
    api_shot(scene, cam, end, (0.5, -3.8, 1.7), (0, 0, 0.6))


def series_shuffle(scene, cam, p, end):
    for i, h in enumerate((0.3, 0.8, 0.45, 0.7, 0.35, 0.6)):
        bar = api_cube((-2.2 + i * 0.35, -0.5, h / 2), (0.22, 0.22, h), p["teal"], f"orig-{i}")
        api_appear(bar, 1 + i * 3, 8 + i * 3)
    for i, h in enumerate((0.6, 0.35, 0.7, 0.3, 0.8, 0.45)):
        bar = api_cube((0.4 + i * 0.35, 0.5, h / 2), (0.22, 0.22, h), p["gold"], f"sur-{i}")
        api_appear(bar, 36 + i * 4, 44 + i * 4)
    api_shot(scene, cam, 1, (-1.2, -4.2, 1.8), (-1.2, -0.4, 0.4))
    api_shot(scene, cam, end, (0.2, -5.0, 2.1), (0, 0, 0.4))


SCENES = {
    "colinearidade": lambda scene, cam, p, end: align_pieces(scene, cam, p, end),
    "gama": lambda scene, cam, p, end: align_pieces(scene, cam, p, end, 6),
    "kappa": two_approach,
    "pcd": two_approach,
    "erhq": volume_boundary,
    "hcp": volume_boundary,
    "adscft": volume_boundary,
    "holografia": volume_boundary,
    "mqc": volume_boundary,
    "psic": vector_turn,
    "psin": vector_turn,
    "superposicao": vector_turn,
    "alfa": vector_turn,
    "surrogate": series_shuffle,
    "kernel": series_shuffle,
    "p0": series_shuffle,
    "realidade": realidade,
    "hilbert": hilbert,
    "consciencia": consciencia,
    "identificabilidade": identificabilidade,
    "controle": controle,
    "acesso": acesso,
    "acesso": acesso,
    "premanifesta": premanifesta,
    "coletiva": coletiva,
    "multiagente": multiagente,
    "feedback": feedback,
    "estado": estado,
    "chi": chi,
    "ecologia": ecologia,
    "mda": mda,
    "priors": priors,
    "compartilhada": compartilhada,
    "materia": materia,
    "tsqp": tsqp,
    "cfq": cfq,
    "markov": markov,
    "falsificabilidade": falsificabilidade,
    "mobilidade": mobilidade,
    "rng": rng,
    "fmri": fmri,
}
