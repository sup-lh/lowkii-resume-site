"""
Phase 0 Asset Generator — B3-3 Twin-Ring Studio Memo Pad (Blender 5.3.0)
Generates:
  1. assets/models/twinring-pad.glb   (purified Y-up Draco-compressed WebGL/WebGPU master asset)
  2. assets/manifest.json             (automated node, material, bbox & budget verification)
  3. assets/previews/*.png            (4 studio Cycles Metal validation renders for Phase 0 Gate)

Coordinate contract:
  - 1 unit = 1 meter
  - Blender Z-up -> glTF Y-up (export_yup=True):
      Blender X  -> Three.js X  (width: -0.105 .. +0.105, twin-ring axis at left x = -0.109)
      Blender Z  -> Three.js Y  (height: 0.000 .. +0.275, strictly rests on Y = 0.000)
      Blender -Y -> Three.js +Z (front cover faces viewer +Z)
"""

import json
import math
import os
import bpy
import bmesh
from mathutils import Vector, Euler

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ASSETS_DIR = os.path.dirname(SCRIPT_DIR)
MODELS_DIR = os.path.join(ASSETS_DIR, "models")
PREVIEWS_DIR = os.path.join(ASSETS_DIR, "previews")
os.makedirs(MODELS_DIR, exist_ok=True)
os.makedirs(PREVIEWS_DIR, exist_ok=True)

OUT_GLB = os.path.join(MODELS_DIR, "twinring-pad.glb")
OUT_MANIFEST = os.path.join(ASSETS_DIR, "manifest.json")

# ---------------------------------------------------------------------------
# Physical Dimensions (meters — strictly matches spec/scene-contract.ts)
# ---------------------------------------------------------------------------
W = 0.210             # 210mm pad width
H = 0.275             # 275mm pad height
COVER_T = 0.0034      # 3.4mm thick recycled cotton board
BLOCK_D = 0.0190      # 19.0mm layered cream cotton paper block
GAP_COVER = 0.0014    # 1.4mm subtle breathing clearance between block and covers
D = BLOCK_D + 2 * (COVER_T + GAP_COVER)  # ~28.6mm total thickness
CORNER_R = 0.0135     # 13.5mm generous modern rounded corners

# Exact twin-ring binding axis (centered in depth Y=0, hugging left cover margin)
RING_AXIS_X = -W / 2.0 - 0.0025
RING_R = 0.0168       # 16.8mm ring radius (clears 28.6mm thickness cleanly for 180° & 360°!)
RING_WIRE_R = 0.00095 # 0.95mm sleek matte brass wire gauge

VELLUM_W = 0.197      # 197mm sheet width
VELLUM_H = 0.261      # 261mm sheet height
VELLUM_COUNT = 5


# ---------------------------------------------------------------------------
# Color & Geometry Helpers
# ---------------------------------------------------------------------------
def srgb_to_linear(rgb):
    def ch(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return tuple(ch(c) for c in rgb)


def hex_to_linear(hex_str):
    h = hex_str.lstrip("#")
    rgb = tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))
    return srgb_to_linear(rgb)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def apply_box_uv(obj, scale=5.0):
    mesh = obj.data
    bm = bmesh.new()
    bm.from_mesh(mesh)
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        n = face.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = loop.vert.co
            if ax >= ay and ax >= az:
                u, v = co.y * scale, co.z * scale
            elif ay >= ax and ay >= az:
                u, v = co.x * scale, co.z * scale
            else:
                u, v = co.x * scale, co.y * scale
            loop[uv_layer].uv = (u, v)
    bm.to_mesh(mesh)
    bm.free()


def rounded_rect_points(w, h, r, segs_per_corner=7, cx=0.0, cz=0.0):
    """Generate clean CCW 2D (x, z) points for a rounded rectangle centered at (cx, cz)."""
    r = min(r, w * 0.45, h * 0.45)
    hx, hz = w / 2.0 - r, h / 2.0 - r
    corners = [
        (cx + hx, cz - hz, -math.pi / 2.0, 0.0),          # bottom-right
        (cx + hx, cz + hz, 0.0, math.pi / 2.0),           # top-right
        (cx - hx, cz + hz, math.pi / 2.0, math.pi),       # top-left
        (cx - hx, cz - hz, math.pi, 1.5 * math.pi),       # bottom-left
    ]
    pts = []
    for ox, oz, a0, a1 in corners:
        for i in range(segs_per_corner + 1):
            t = i / segs_per_corner
            ang = a0 + (a1 - a0) * t
            pts.append((ox + math.cos(ang) * r, oz + math.sin(ang) * r))
    return pts


def make_rounded_slab(name, w, h, thick_y, corner_r, cx=0.0, cy=0.0, cz=0.0, bevel_w=0.0008, bevel_segs=2):
    """Build a crisp manifold rounded-corner board extruded along Y with soft pillow bevel."""
    pts = rounded_rect_points(w, h, corner_r, segs_per_corner=6, cx=cx, cz=cz)
    bm = bmesh.new()
    y_front = cy - thick_y / 2.0
    y_back = cy + thick_y / 2.0

    front_verts = [bm.verts.new((px, y_front, pz)) for px, pz in pts]
    back_verts = [bm.verts.new((px, y_back, pz)) for px, pz in pts]

    # Front (-Y) and Back (+Y) faces
    bm.faces.new(front_verts)
    bm.faces.new(list(reversed(back_verts)))

    # Side rim quads
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((front_verts[i], back_verts[i], back_verts[j], front_verts[j]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    apply_box_uv(obj, scale=5.0)
    if bevel_w > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel_w
        mod.segments = bevel_segs
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(35)
    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def add_debossed_frame_ribs(bm, cx, y_surface, cz, frame_w, frame_h, groove_w=0.0014, depth=0.00055):
    """Create crisp raised/recessed architectural linework frame on cover front (-Y)."""
    # Build 4 ultra-crisp micro-bevelled frame edge strips sitting slightly proud/recessed to catch grazing light
    half_w = frame_w / 2.0
    half_h = frame_h / 2.0
    bars = [
        (frame_w + groove_w, depth, groove_w, cx, y_surface, cz + half_h),  # top
        (frame_w + groove_w, depth, groove_w, cx, y_surface, cz - half_h),  # bottom
        (groove_w, depth, frame_h, cx - half_w, y_surface, cz),             # left
        (groove_w, depth, frame_h, cx + half_w, y_surface, cz),             # right
    ]
    for bw, bd, bh, px, py, pz in bars:
        ret = bmesh.ops.create_cube(bm, size=1.0)
        for v in ret["verts"]:
            v.co.x = v.co.x * bw + px
            v.co.y = v.co.y * bd + py
            v.co.z = v.co.z * bh + pz


def make_front_cover_with_deboss(name, w, h, thick_y, corner_r, cx, cy, cz, upper_zs, lower_zs):
    """Build front heavy cotton board + physical double-line architectural relief + punched twin-ring eyelets."""
    obj = make_rounded_slab(name, w, h, thick_y, corner_r, cx=cx, cy=cy, cz=cz, bevel_w=0.00095, bevel_segs=2)
    bpy.context.scene.collection.objects.link(obj)
    depsgraph = bpy.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(depsgraph)
    baked_mesh = bpy.data.meshes.new_from_object(eval_obj)
    bpy.context.scene.collection.objects.unlink(obj)
    old_mesh = obj.data
    obj.modifiers.clear()
    obj.data = baked_mesh
    bpy.data.meshes.remove(old_mesh)
    obj.data.name = name

    # 2. Physical crisp double-line blind-debossed frame bars + subtle recessed ring punch eyelets along left edge
    bm = bmesh.new()
    y_front = cy - thick_y / 2.0 - 0.00018
    fx = cx + 0.0055
    add_debossed_frame_ribs(bm, fx, y_front, cz, w - 0.044, h - 0.042, groove_w=0.0012, depth=0.00048)
    add_debossed_frame_ribs(bm, fx, y_front, cz, w - 0.056, h - 0.054, groove_w=0.00095, depth=0.00040)

    # Tactile twin-ring punch collars (crisp dark recessed binding slots where each brass wire enters!)
    hole_x = cx - w / 2.0 + 0.0115
    for zc in list(upper_zs) + list(lower_zs):
        for side in (-1.0, 1.0):
            hz = zc + side * 0.0020
            ret = bmesh.ops.create_cube(bm, size=1.0)
            for v in ret["verts"]:
                v.co.x = v.co.x * 0.0034 + hole_x
                v.co.y = v.co.y * (thick_y + 0.0004) + cy
                v.co.z = v.co.z * 0.0024 + hz

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=0.00014, segments=1, affect="EDGES", clamp_overlap=True)

    frame_mesh = bpy.data.meshes.new(name + "_frame_tmp")
    bm.to_mesh(frame_mesh)
    bm.free()

    bm_all = bmesh.new()
    bm_all.from_mesh(obj.data)
    bm_all.from_mesh(frame_mesh)
    bm_all.to_mesh(obj.data)
    bm_all.free()
    bpy.data.meshes.remove(frame_mesh)

    # Planar front/back UV mapping across cover face (0..1) so woven linen + bespoke cover artwork maps cleanly!
    mesh = obj.data
    bm_uv = bmesh.new()
    bm_uv.from_mesh(mesh)
    uv_layer = bm_uv.loops.layers.uv.verify()
    x_min = cx - w / 2.0
    z_min = cz - h / 2.0
    for face in bm_uv.faces:
        for loop in face.loops:
            co = loop.vert.co
            u = (co.x - x_min) / w
            v = (co.z - z_min) / h
            loop[uv_layer].uv = (u, v)
    bm_uv.to_mesh(mesh)
    bm_uv.free()

    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def make_swept_tube(bm, points_3d, radius, segs=12, closed=False):
    """Sweep a clean tubular wire along a 3D polyline (for brass twin rings & brass paperclip)."""
    rings = []
    n = len(points_3d)
    for i, pt in enumerate(points_3d):
        p = Vector(pt)
        if closed:
            p_prev = Vector(points_3d[(i - 1) % n])
            p_next = Vector(points_3d[(i + 1) % n])
            tangent = (p_next - p_prev).normalized()
        else:
            if i == 0:
                tangent = (Vector(points_3d[1]) - p).normalized()
            elif i == n - 1:
                tangent = (p - Vector(points_3d[n - 2])).normalized()
            else:
                tangent = (Vector(points_3d[i + 1]) - Vector(points_3d[i - 1])).normalized()

        ref = Vector((0, 0, 1)) if abs(tangent.z) < 0.92 else Vector((1, 0, 0))
        binorm = tangent.cross(ref).normalized()
        norm = binorm.cross(tangent).normalized()

        ring_verts = []
        for s in range(segs):
            ang = (2.0 * math.pi * s) / segs
            offset = (norm * math.cos(ang) + binorm * math.sin(ang)) * radius
            ring_verts.append(bm.verts.new(p + offset))
        rings.append(ring_verts)

    loop_count = n if closed else n - 1
    for i in range(loop_count):
        r0 = rings[i]
        r1 = rings[(i + 1) % n]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))

    if not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def make_twinring_cluster(name, z_positions):
    """Build Kakimori-style dual-wire brushed-brass twin-ring cluster (4 paired parallel loops)."""
    bm = bmesh.new()
    pair_dz = 0.0020  # 2mm spacing between each twin wire pair
    circle_segs = 28

    for zc in z_positions:
        for side in (-1.0, 1.0):
            z = zc + side * pair_dz
            # Circular ring in XY plane centered at (RING_AXIS_X, 0.0, z)
            ring_pts = []
            for k in range(circle_segs):
                ang = (2.0 * math.pi * k) / circle_segs
                px = RING_AXIS_X + math.cos(ang) * RING_R
                py = math.sin(ang) * RING_R
                ring_pts.append((px, py, z))
            make_swept_tube(bm, ring_pts, radius=RING_WIRE_R, segs=10, closed=True)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    apply_box_uv(obj, scale=18.0)
    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def make_brass_paperclip(name):
    """Build an authentic 3D swept oblong wire brushed-brass paperclip centered near top edge."""
    # Path in XZ plane with subtle Y depth offset so front loop hugs memo slip and back loop hugs page
    pts = []
    def arc(cx, cz, rx, rz, a0, a1, y0, y1, steps=10):
        for i in range(steps + 1):
            t = i / steps
            a = a0 + (a1 - a0) * t
            y = y0 + (y1 - y0) * t
            pts.append((cx + math.cos(a) * rx, y, cz + math.sin(a) * rz))

    # Start inner leg -> top big arch -> right outer leg -> bottom arch -> left leg -> inner top arch -> front tongue
    pts.append((-0.0032, 0.0014, -0.011))
    pts.append((-0.0032, 0.0014, 0.010))
    arc(0.0005, 0.010, 0.0037, 0.0037, math.pi, 0.0, 0.0014, -0.0013, steps=10)
    pts.append((0.0042, -0.0013, -0.012))
    arc(0.0002, -0.012, 0.0040, 0.0040, 0.0, -math.pi, -0.0013, -0.0013, steps=10)
    pts.append((-0.0038, -0.0013, 0.006))
    arc(-0.0007, 0.006, 0.0031, 0.0031, math.pi, 0.0, -0.0013, -0.0013, steps=8)
    pts.append((0.0024, -0.0013, -0.0065))

    bm = bmesh.new()
    make_swept_tube(bm, pts, radius=0.00068, segs=10, closed=False)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    apply_box_uv(obj, scale=25.0)
    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def make_planar_sheet(name, w, h, seg_x=1, seg_y=1, origin_left=False, left_offset_x=0.0):
    """Create a planar quad mesh facing -Y (front in Blender -> +Z in Three.js) with 0..1 planar UVs."""
    bm = bmesh.new()
    verts_grid = []
    for iy in range(seg_y + 1):
        row = []
        v_ratio = iy / seg_y
        z_pos = (v_ratio - 0.5) * h
        for ix in range(seg_x + 1):
            u_ratio = ix / seg_x
            x_pos = (left_offset_x + u_ratio * w) if origin_left else ((u_ratio - 0.5) * w)
            row.append(bm.verts.new((x_pos, 0.0, z_pos)))
        verts_grid.append(row)

    bm.verts.ensure_lookup_table()
    uv_layer = bm.loops.layers.uv.verify()

    for iy in range(seg_y):
        for ix in range(seg_x):
            v00 = verts_grid[iy][ix]
            v10 = verts_grid[iy][ix + 1]
            v11 = verts_grid[iy + 1][ix + 1]
            v01 = verts_grid[iy + 1][ix]
            face = bm.faces.new((v00, v10, v11, v01))
            uvs = [
                (ix / seg_x, iy / seg_y),
                ((ix + 1) / seg_x, iy / seg_y),
                ((ix + 1) / seg_x, (iy + 1) / seg_y),
                (ix / seg_x, (iy + 1) / seg_y),
            ]
            for loop, uv in zip(face.loops, uvs):
                loop[uv_layer].uv = uv

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def make_sticky_index_tab(name, tab_w=0.024, tab_h=0.030, thick_y=0.00028, corner_r=0.0036):
    """Build a wafer-thin translucent frosted parchment sticky-note tab (0.28mm, NOT thick plastic!)."""
    obj = make_rounded_slab(name, tab_w, tab_h, thick_y, corner_r, cx=0.0, cy=0.0, cz=0.0, bevel_w=0.00008, bevel_segs=1)
    # Clean 0..1 planar UVs on front/back faces so tiny crisp chapter numbers render sharply
    mesh = obj.data
    bm = bmesh.new()
    bm.from_mesh(mesh)
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        for loop in face.loops:
            co = loop.vert.co
            loop[uv_layer].uv = ((co.x + tab_w / 2.0) / tab_w, (co.z + tab_h / 2.0) / tab_h)
    bm.to_mesh(mesh)
    bm.free()
    return obj


# ---------------------------------------------------------------------------
# Materials (Phase 0 Tactile Recycled Cotton, Brushed Brass, Translucent Vellum & Tabs)
# ---------------------------------------------------------------------------
def build_materials():
    mats = {}

    def create_pbr(name, hex_color, roughness, metallic=0.0, bump_scale=0.0, bump_strength=0.0, transmission=0.0, alpha=1.0):
        mat = bpy.data.materials.new(name=name)
        nt = mat.node_tree
        bsdf = nt.nodes.get("Principled BSDF")
        bsdf.inputs["Base Color"].default_value = (*hex_to_linear(hex_color), 1.0)
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if "Transmission Weight" in bsdf.inputs:
            bsdf.inputs["Transmission Weight"].default_value = transmission
        if alpha < 1.0:
            bsdf.inputs["Alpha"].default_value = alpha

        if bump_scale > 0 and bump_strength > 0:
            tex_coord = nt.nodes.new("ShaderNodeTexCoord")
            noise = nt.nodes.new("ShaderNodeTexNoise")
            noise.inputs["Scale"].default_value = bump_scale
            noise.inputs["Detail"].default_value = 9.0
            noise.inputs["Roughness"].default_value = 0.78
            bump = nt.nodes.new("ShaderNodeBump")
            bump.inputs["Strength"].default_value = bump_strength
            bump.inputs["Distance"].default_value = 0.00035
            nt.links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
            nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
            nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

        mats[name] = mat
        return mat

    # Recycled Oat Sand heavy cotton board (Hero 01 colorway matching B3-3 & T0-T3)
    create_pbr("Mat_Cotton_Cover", "#E2D8C5", roughness=0.88, metallic=0.0, bump_scale=360.0, bump_strength=0.14)
    create_pbr("Mat_Cover_Art", "#E2D8C5", roughness=0.84, metallic=0.0, bump_scale=300.0, bump_strength=0.08)
    create_pbr("Mat_Paper_Block", "#F3EDE0", roughness=0.90, metallic=0.0, bump_scale=220.0, bump_strength=0.08)
    create_pbr("Mat_Brushed_Brass", "#C8A96B", roughness=0.26, metallic=0.95, bump_scale=500.0, bump_strength=0.025)
    create_pbr("Mat_Vellum_Sheet", "#FBF7EE", roughness=0.52, metallic=0.0, transmission=0.24, alpha=0.88)
    create_pbr("Mat_Memo_Slip", "#F6DF9B", roughness=0.82, metallic=0.0, bump_scale=260.0, bump_strength=0.05)

    # 5 Curated Earth-Atelier Translucent Sticky-Note Tab Colors
    create_pbr("Mat_Tab_01", "#A3B198", roughness=0.68, transmission=0.10, alpha=0.94)  # Sage
    create_pbr("Mat_Tab_02", "#E3BA68", roughness=0.68, transmission=0.10, alpha=0.94)  # Ochre
    create_pbr("Mat_Tab_03", "#D17E5C", roughness=0.68, transmission=0.10, alpha=0.94)  # Terracotta
    create_pbr("Mat_Tab_04", "#7C8FA6", roughness=0.68, transmission=0.10, alpha=0.94)  # Slate Blue
    create_pbr("Mat_Tab_05", "#B5ACA0", roughness=0.68, transmission=0.10, alpha=0.94)  # Warm Stone
    return mats


# ---------------------------------------------------------------------------
# Assemble Master B3-3 Twin-Ring Memo Pad Hierarchy
# ---------------------------------------------------------------------------
def build_twinring_pad(collection, mats):
    # Root empty at bottom-center (0, 0, 0) -> strictly rests on Y=0 in Three.js!
    root = bpy.data.objects.new("TwinRingPad_Root", None)
    root.empty_display_size = 0.04
    collection.objects.link(root)

    # 1. Stationary Back Assembly (Back Cotton Board + Layered Cotton Paper Block)
    back_assembly = bpy.data.objects.new("Back_Assembly", None)
    back_assembly.parent = root
    collection.objects.link(back_assembly)

    back_y = BLOCK_D / 2.0 + GAP_COVER + COVER_T / 2.0
    back_cover = make_rounded_slab(
        "Back_Cover_Board",
        w=W,
        h=H,
        thick_y=COVER_T,
        corner_r=CORNER_R,
        cx=0.0,
        cy=back_y,
        cz=H / 2.0,
        bevel_w=0.00085,
        bevel_segs=2,
    )
    back_cover.data.materials.append(mats["Mat_Cotton_Cover"])
    back_cover.parent = back_assembly
    collection.objects.link(back_cover)

    # Layered cream cotton paper block (inset cleanly from covers, rests slightly above z=0.005 so cover sits on Y=0)
    pages_block = make_rounded_slab(
        "Pages_Block",
        w=W - 0.011,
        h=H - 0.012,
        thick_y=BLOCK_D - 0.003,
        corner_r=CORNER_R - 0.003,
        cx=-0.001,
        cy=0.0015,
        cz=H / 2.0,
        bevel_w=0.00045,
        bevel_segs=1,
    )
    pages_block.data.materials.append(mats["Mat_Paper_Block"])
    pages_block.parent = back_assembly
    collection.objects.link(pages_block)

    # 2. Dual-Cluster Brushed Brass Twin-Ring Spine (Kakimori signature silhouette!)
    spine_group = bpy.data.objects.new("TwinRing_Spine", None)
    spine_group.parent = root
    collection.objects.link(spine_group)

    upper_zs = [H - 0.038 - i * 0.0145 for i in range(4)]  # 4 upper twin-wire rings
    lower_zs = [0.038 + i * 0.0145 for i in range(4)]      # 4 lower twin-wire rings

    ring_upper = make_twinring_cluster("TwinRing_Upper", upper_zs)
    ring_upper.data.materials.append(mats["Mat_Brushed_Brass"])
    ring_upper.parent = spine_group
    collection.objects.link(ring_upper)

    ring_lower = make_twinring_cluster("TwinRing_Lower", lower_zs)
    ring_lower.data.materials.append(mats["Mat_Brushed_Brass"])
    ring_lower.parent = spine_group
    collection.objects.link(ring_lower)

    # 3. Articulated Front Cover Pivot (EXACTLY on the brass twin-ring cylinder axis!)
    front_pivot = bpy.data.objects.new("Front_Cover_Pivot", None)
    front_pivot.location = (RING_AXIS_X, 0.0, 0.0)
    front_pivot.parent = root
    collection.objects.link(front_pivot)

    front_y = -(BLOCK_D / 2.0 + GAP_COVER + COVER_T / 2.0)
    local_cx = -RING_AXIS_X  # shifts cover back to world X = 0 when rotation = 0

    front_cover = make_front_cover_with_deboss(
        "Front_Cover_Board",
        w=W,
        h=H,
        thick_y=COVER_T,
        corner_r=CORNER_R,
        cx=local_cx,
        cy=front_y,
        cz=H / 2.0,
        upper_zs=upper_zs,
        lower_zs=lower_zs,
    )
    front_cover.data.materials.append(mats["Mat_Cotton_Cover"])
    front_cover.parent = front_pivot
    collection.objects.link(front_cover)

    # Dedicated UV-mapped front cover graphic plate inside the debossed inner frame (supports crisp 2K foil/deboss!)
    cover_art = make_planar_sheet(
        "Front_Cover_Art_Plate",
        w=W - 0.060,
        h=H - 0.058,
        seg_x=1,
        seg_y=1,
        origin_left=False,
    )
    cover_art.location = (local_cx + 0.0055, front_y - COVER_T / 2.0 - 0.00022, H / 2.0)
    cover_art.data.materials.append(mats["Mat_Cover_Art"])
    cover_art.parent = front_pivot
    collection.objects.link(cover_art)

    # 4. Brushed-Brass Paperclip + Angled Warm-Butter Memo Slip (independent pivot so it rides top edge or left page!)
    paperclip_pivot = bpy.data.objects.new("Paperclip_Pivot", None)
    # Positioned neatly along top-right margin of first sheet / cover (glints cleanly in T0/T1 and anchors memo in T2/T3!)
    paperclip_pivot.location = (0.044, front_y - 0.001, H - 0.006)
    paperclip_pivot.parent = root
    collection.objects.link(paperclip_pivot)

    paperclip = make_brass_paperclip("Brass_Paperclip")
    paperclip.data.materials.append(mats["Mat_Brushed_Brass"])
    paperclip.parent = paperclip_pivot
    collection.objects.link(paperclip)

    # Warm-butter angled sticky memo slip tucked right under the paperclip (hidden/compact or visible when open!)
    memo_slip = make_planar_sheet("Sticky_Memo_Slip", w=0.064, h=0.058, seg_x=4, seg_y=4, origin_left=False)
    memo_slip.location = (0.004, 0.0003, -0.025)
    memo_slip.rotation_euler = Euler((0.0, math.radians(-3.5), 0.0), "XYZ")
    memo_slip.data.materials.append(mats["Mat_Memo_Slip"])
    memo_slip.parent = paperclip_pivot
    collection.objects.link(memo_slip)

    # 5. Articulated High-Subdivision Vellum/Cotton Sheets Group (hinged on EXACT twin-ring axis!)
    sheets_group = bpy.data.objects.new("Sheets_Pivot_Group", None)
    sheets_group.location = (RING_AXIS_X, 0.0, H / 2.0)
    sheets_group.parent = root
    collection.objects.link(sheets_group)

    sheets = []
    sheet_left_offset = 0.0065  # clears ring wire inner arc cleanly
    for i in range(VELLUM_COUNT):
        sheet_name = f"Vellum_Sheet_0{i + 1}"
        sheet = make_planar_sheet(
            sheet_name,
            w=VELLUM_W,
            h=VELLUM_H,
            seg_x=24,
            seg_y=16,
            origin_left=True,
            left_offset_x=sheet_left_offset,
        )
        # Stacked cleanly between front cover and Pages_Block
        sheet.location = (0.0, -BLOCK_D / 2.0 - 0.0005 + i * 0.0009, 0.0)
        sheet.data.materials.append(mats["Mat_Vellum_Sheet"])
        sheet.parent = sheets_group
        collection.objects.link(sheet)
        sheets.append(sheet)

    # 6. Five Independent Stepped Translucent Sticky-Note Index Tabs along right edge
    tabs_group = bpy.data.objects.new("Index_Tabs_Group", None)
    tabs_group.parent = root
    collection.objects.link(tabs_group)

    tabs = []
    tab_zs = [0.214, 0.178, 0.142, 0.106, 0.070]
    for i in range(5):
        t_name = f"Index_Tab_0{i + 1}"
        tab = make_sticky_index_tab(t_name, tab_w=0.024, tab_h=0.030, thick_y=0.00028, corner_r=0.0036)
        # Protrudes cleanly ~11mm beyond right edge of paper block (x = W/2 + 0.001)
        tab.location = (W / 2.0 + 0.001, -0.0065 + i * 0.0028, tab_zs[i])
        tab.data.materials.append(mats[f"Mat_Tab_0{i + 1}"])
        tab.parent = tabs_group
        collection.objects.link(tab)
        tabs.append(tab)

    return {
        "root": root,
        "back_assembly": back_assembly,
        "spine_group": spine_group,
        "front_pivot": front_pivot,
        "paperclip_pivot": paperclip_pivot,
        "memo_slip": memo_slip,
        "sheets_group": sheets_group,
        "sheets": sheets,
        "tabs_group": tabs_group,
        "tabs": tabs,
    }


# ---------------------------------------------------------------------------
# Export Purified Draco GLB + Generate Manifest
# ---------------------------------------------------------------------------
def export_purified_glb(product_collection):
    # Hide memo slip slightly inside cover in default closed GLB state (repositioned cleanly in T2/T3)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in product_collection.objects:
        obj.select_set(True)

    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_cameras=False,
        export_lights=False,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )

    depsgraph = bpy.context.evaluated_depsgraph_get()
    nodes = []
    total_verts = 0
    total_tris = 0
    min_pt = Vector((1e9, 1e9, 1e9))
    max_pt = Vector((-1e9, -1e9, -1e9))

    for obj in product_collection.objects:
        entry = {
            "name": obj.name,
            "type": obj.type,
            "parent": obj.parent.name if obj.parent else None,
        }
        if obj.type == "MESH":
            eval_obj = obj.evaluated_get(depsgraph)
            eval_mesh = eval_obj.to_mesh()
            eval_mesh.calc_loop_triangles()
            v_cnt = len(eval_mesh.vertices)
            t_cnt = len(eval_mesh.loop_triangles)
            total_verts += v_cnt
            total_tris += t_cnt
            entry["vertices"] = v_cnt
            entry["triangles"] = t_cnt
            entry["materials"] = [m.name for m in obj.data.materials if m]
            for v in eval_mesh.vertices:
                wp = eval_obj.matrix_world @ v.co
                min_pt.x = min(min_pt.x, wp.x)
                min_pt.y = min(min_pt.y, wp.y)
                min_pt.z = min(min_pt.z, wp.z)
                max_pt.x = max(max_pt.x, wp.x)
                max_pt.y = max(max_pt.y, wp.y)
                max_pt.z = max(max_pt.z, wp.z)
            eval_obj.to_mesh_clear()
        nodes.append(entry)

    glb_bytes = os.path.getsize(OUT_GLB)
    bbox_yup = {
        "widthX": round(max_pt.x - min_pt.x, 4),
        "heightY": round(max_pt.z - min_pt.z, 4),
        "depthZ": round(max_pt.y - min_pt.y, 4),
        "minY": round(min_pt.z, 4),
    }

    manifest = {
        "asset": "models/twinring-pad.glb",
        "designId": "B3-3 Twin-Ring Studio Memo Pad",
        "generator": f"Blender {bpy.app.version_string}",
        "dracoCompressed": True,
        "fileSizeBytes": glb_bytes,
        "fileSizeKB": round(glb_bytes / 1024.0, 2),
        "withinBudget1_5MB": glb_bytes <= 1572864,
        "totalVertices": total_verts,
        "totalTriangles": total_tris,
        "boundingBoxMetersYUp": bbox_yup,
        "materialSlots": sorted({m for n in nodes for m in n.get("materials", [])}),
        "nodes": nodes,
    }
    with open(OUT_MANIFEST, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    print(f"[Phase 0] Exported {OUT_GLB} ({manifest['fileSizeKB']} KB, {total_tris} tris, minY={bbox_yup['minY']})")
    return manifest


# ---------------------------------------------------------------------------
# Daylight Studio Validation Renders (Cycles Metal + AgX)
# ---------------------------------------------------------------------------
def setup_studio(scene):
    scene.render.engine = "CYCLES"
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.refresh_devices()
        if any(d.type == "METAL" for d in prefs.devices):
            prefs.compute_device_type = "METAL"
            for d in prefs.devices:
                d.use = (d.type == "METAL")
            scene.cycles.device = "GPU"
        else:
            scene.cycles.device = "CPU"
    except Exception:
        scene.cycles.device = "CPU"

    scene.cycles.samples = 56
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 6
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"

    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scene.view_settings.exposure = -0.35

    world = bpy.data.worlds.new("DaylightWorld")
    scene.world = world
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (*hex_to_linear("#FAF7F1"), 1.0)
    bg.inputs["Strength"].default_value = 0.58

    studio_col = bpy.data.collections.new("Studio")
    scene.collection.children.link(studio_col)

    # Warm pale limestone gallery plinth floor at Z = 0
    floor = make_rounded_slab("Studio_Plinth", 8.0, 0.02, 8.0, 0.0, cx=0.0, cy=0.0, cz=-0.01, bevel_w=0.0)
    # Orient flat in XY plane at Z=0
    floor.rotation_euler = Euler((math.radians(90), 0, 0), "XYZ")
    floor.location = (0, 0, -0.01)
    mat_floor = bpy.data.materials.new("Mat_Studio_Plinth")
    f_bsdf = mat_floor.node_tree.nodes["Principled BSDF"]
    f_bsdf.inputs["Base Color"].default_value = (*hex_to_linear("#F3EFE6"), 1.0)
    f_bsdf.inputs["Roughness"].default_value = 0.88
    floor.data.materials.append(mat_floor)
    studio_col.objects.link(floor)

    # Seamless pale warm gallery backdrop wall behind shelf
    wall = make_planar_sheet("Studio_Wall", 8.0, 4.0, 1, 1)
    wall.location = (0.0, 0.95, 1.5)
    mat_wall = bpy.data.materials.new("Mat_Studio_Wall")
    w_bsdf = mat_wall.node_tree.nodes["Principled BSDF"]
    w_bsdf.inputs["Base Color"].default_value = (*hex_to_linear("#FAF8F3"), 1.0)
    w_bsdf.inputs["Roughness"].default_value = 0.94
    wall.data.materials.append(mat_wall)
    studio_col.objects.link(wall)

    def add_area(name, loc, rot_deg, energy, size, color):
        ldata = bpy.data.lights.new(name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        ldata.color = color
        lobj = bpy.data.objects.new(name, ldata)
        lobj.location = loc
        lobj.rotation_euler = Euler(tuple(math.radians(a) for a in rot_deg), "XYZ")
        studio_col.objects.link(lobj)
        return lobj

    add_area("Key_MorningSun", (-1.35, -1.45, 1.60), (48, 0, -42), 140, 0.62, (1.0, 0.94, 0.85))
    add_area("Fill_GallerySky", (1.55, -1.15, 0.95), (65, 0, 48), 32, 1.40, (0.90, 0.94, 1.0))
    add_area("Rim_BrassGlint", (-0.6, 1.1, 1.25), (-52, 0, 155), 34, 0.75, (1.0, 0.97, 0.90))

    cam_data = bpy.data.cameras.new("StudioCam")
    cam_data.lens = 58
    cam_obj = bpy.data.objects.new("StudioCam", cam_data)
    studio_col.objects.link(cam_obj)
    scene.camera = cam_obj
    return studio_col, cam_obj


def aim_camera(cam_obj, loc, target):
    cam_obj.location = Vector(loc)
    direction = Vector(target) - Vector(loc)
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def curl_sheet_geometry(sheet_obj, curl_amount=0.35):
    """Apply organic diagonal TSL-preview curl to Sheet 01 for the T2 Blender validation render."""
    mesh = sheet_obj.data
    for v in mesh.vertices:
        u = max(0.0, min(1.0, (v.co.x - 0.0065) / VELLUM_W))
        v_norm = max(0.0, min(1.0, (v.co.z + VELLUM_H / 2.0) / VELLUM_H))
        # Diagonal upward arc lifting bottom-right and top-right corner smoothly across the brass rings
        lift = (u ** 1.85) * (0.45 + 0.55 * v_norm) * curl_amount * 0.22
        pull_x = -(u ** 2.4) * curl_amount * 0.045
        v.co.y -= lift
        v.co.x += pull_x
    mesh.update()


def render_previews(scene, cam_obj, rigs, mats):
    # Hide sticky memo slip on closed front cover for ultra-clean T0/T1 silhouette (paperclip still glints on top!)
    rigs["memo_slip"].hide_render = True

    # 1. Closed 3/4 Hero Inspection (generous 20% breathing room on all sides!)
    cam_obj.data.lens = 56
    aim_camera(cam_obj, (-0.38, -0.88, 0.25), (0.0, 0.0, 0.138))
    scene.render.filepath = os.path.join(PREVIEWS_DIR, "01_b33_closed_hero.png")
    bpy.ops.render.render(write_still=True)

    # 2. T1 Extracted Pose with Tab #02 Popped Outward (+11mm) & right-side angled inspection
    rigs["root"].rotation_euler = Euler((0.0, 0.0, math.radians(-15)), "XYZ")
    rigs["tabs"][1].location.x += 0.011
    aim_camera(cam_obj, (0.36, -0.86, 0.25), (0.01, 0.0, 0.138))
    scene.render.filepath = os.path.join(PREVIEWS_DIR, "02_b33_t1_tab_pop.png")
    bpy.ops.render.render(write_still=True)

    # Reset Tab 02 & rotation
    rigs["tabs"][1].location.x -= 0.011
    rigs["root"].rotation_euler = Euler((0.0, 0.0, 0.0), "XYZ")

    # 3. T2 180-Degree Flat Tabletop Spread + Curled Translucent Vellum Sheet + Paperclip & Memo Slip!
    # Rotate -90 deg around X so the front faces UP (+Z) and top of pad points away (+Y)!
    rigs["root"].rotation_euler = Euler((math.radians(-90), 0.0, 0.0), "XYZ")
    rigs["root"].location = (0.105, -0.135, D / 2.0 + 0.001)
    rigs["front_pivot"].rotation_euler = Euler((0.0, 0.0, math.radians(-179)), "XYZ")
    # Place paperclip & warm-butter memo slip visibly on the open left spread!
    rigs["memo_slip"].hide_render = False
    rigs["paperclip_pivot"].location = (-W - 0.045, -D / 2.0 + 0.002, H - 0.016)
    rigs["paperclip_pivot"].rotation_euler = Euler((0.0, 0.0, 0.0), "XYZ")
    # Demonstrate organic mid-flip upward curl of Vellum_Sheet_01!
    curl_sheet_geometry(rigs["sheets"][0], curl_amount=1.05)
    cam_obj.data.lens = 50
    aim_camera(cam_obj, (0.0, -0.58, 0.44), (0.0, 0.01, 0.02))
    scene.render.filepath = os.path.join(PREVIEWS_DIR, "03_b33_t2_spread_180.png")
    bpy.ops.render.render(write_still=True)

    # 4. Six-Pad Morning Gallery Shelf Lineup (01..06 resting squarely on Y=0 with clean margins!)
    for obj in list(bpy.data.collections["Product_TwinRingPad"].objects):
        obj.hide_render = True

    palette = [
        ("Pad_01_Oat", "#E2D8C5"),
        ("Pad_02_Charcoal", "#43413E"),
        ("Pad_03_Terracotta", "#C46842"),
        ("Pad_04_Cobalt", "#4B6488"),
        ("Pad_05_Sage", "#8B9A74"),
        ("Pad_06_Stone", "#B3B1AA"),
    ]
    spacing = 0.244
    start_x = -spacing * 2.5
    for idx, (pname, hex_col) in enumerate(palette):
        pcol = bpy.data.collections.new(pname)
        scene.collection.children.link(pcol)
        pmats = dict(mats)
        m_copy = mats["Mat_Cotton_Cover"].copy()
        m_copy.name = f"Mat_{pname}"
        m_copy.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*hex_to_linear(hex_col), 1.0)
        pmats["Mat_Cotton_Cover"] = m_copy
        pmats["Mat_Cover_Art"] = m_copy
        prig = build_twinring_pad(pcol, pmats)
        prig["memo_slip"].hide_render = True
        y_off = -0.032 if idx == 0 else 0.0
        prig["root"].location = (start_x + idx * spacing, y_off, 0.0)
        prig["root"].rotation_euler = Euler((0.0, 0.0, math.radians(-8)), "XYZ")

    cam_obj.data.lens = 50
    aim_camera(cam_obj, (-0.04, -2.52, 0.34), (0.0, 0.0, 0.138))
    scene.render.filepath = os.path.join(PREVIEWS_DIR, "04_b33_six_pads_shelf.png")
    bpy.ops.render.render(write_still=True)


def main():
    clear_scene()
    scene = bpy.context.scene
    product_col = bpy.data.collections.new("Product_TwinRingPad")
    scene.collection.children.link(product_col)

    mats = build_materials()
    rigs = build_twinring_pad(product_col, mats)

    # Export clean, closed, unmodified master GLB BEFORE preview poses & studio lights
    export_purified_glb(product_col)

    # Render Phase 0 validation previews
    _, cam_obj = setup_studio(scene)
    render_previews(scene, cam_obj, rigs, mats)
    print("[Phase 0] All 4 B3-3 Twin-Ring validation previews rendered successfully.")


if __name__ == "__main__":
    main()
