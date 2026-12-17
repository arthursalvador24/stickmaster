# render_bx.py (hail cannon-yard Blender test, 12-12). Runs on a GPU render PC (tested: RTX 3080, Blender 5.3, EEVEE):
#   blender -b --factory-startup -P render_bx.py -- <data dir> <out dir> [frames: 1490,1650 or 1451-1815]
# Rebuilds the scene that ../export.mjs took from the three.js page (scene.json, geo.bin, tex/, cards/) under a root that
# turns three.js Y-up into Blender Z-up, renders every view (views.json) with EEVEE, applies the engine's own grade in
# numpy (main.js: sat, gain x exp, lift, vignette, flash, bloom from the HDR render, unsharp mask, soft shoulder), mixes
# a dissolve's two views in linear light like renderFrame, and writes out/f%04d.jpg. Only the renderer differs from the
# three.js frames: same geometry, textures, cards, camera, light values, fog and grade.
# Light units (calibrated on the RTX 3080 render PC, 12-12): sun strength = three.js intensity; point power = 4 pi x intensity at 1 m.
# Env: BX_SAMPLES (32), BX_SUN_ANGLE degrees (1.5).
import bpy, sys, os, json, math, time
import numpy as np
import OpenImageIO as oiio
from mathutils import Matrix, Vector

argv = sys.argv[sys.argv.index('--') + 1:]
DATA, OUT = os.path.abspath(argv[0]), os.path.abspath(argv[1])   # Blender's image loader needs absolute paths
SPEC = argv[2] if len(argv) > 2 else None
SAMPLES = int(os.environ.get('BX_SAMPLES', '32'))
SUN_ANGLE = math.radians(float(os.environ.get('BX_SUN_ANGLE', '1.5')))
os.makedirs(OUT, exist_ok=True)
T0 = time.time()
S = json.load(open(os.path.join(DATA, 'scene.json')))
V = json.load(open(os.path.join(DATA, 'views.json')))
BIN = np.fromfile(os.path.join(DATA, 'geo.bin'), dtype=np.uint8)
def arr(ref, dt):
    off, n = ref; return np.frombuffer(BIN, dtype=dt, count=n, offset=off)
def m4(e):   # three.js column-major elements -> mathutils Matrix
    return Matrix(((e[0], e[4], e[8], e[12]), (e[1], e[5], e[9], e[13]), (e[2], e[6], e[10], e[14]), (e[3], e[7], e[11], e[15])))
def hexlin(h):   # '#rrggbb' (sRGB) -> linear rgb, like THREE.Color.set
    h = h.lstrip('#'); c = np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def sock(socks, name, typ):   # Mix nodes carry float, vector and colour sockets of the same name
    return [s for s in socks if s.name == name and s.type == typ][0]

# ---------- scene, render settings ----------
sc = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc.render.engine = 'BLENDER_EEVEE'
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1080, 1920, 100
ev = sc.eevee
ev.taa_render_samples = SAMPLES; ev.use_shadows = True; ev.shadow_ray_count = 2; ev.light_threshold = 0.001
ev.shadow_pool_size = '1024'   # the blended boom smoke tags ~2977 shadow pages; the 512 MB default holds 2048
ev.use_raytracing = True; ev.ray_tracing_method = 'SCREEN'; ev.use_fast_gi = True   # 'PROBE' (no band under the barrel rings) lifted 1650's mean 131 -> 153 and p5 44 -> 72 against three.js
try: ev.fast_gi_method = 'GLOBAL_ILLUMINATION'
except Exception: pass
sc.render.film_transparent = False
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
vl = sc.view_layers[0]; aov = vl.aovs.add(); aov.name = 'card'; aov.type = 'VALUE'
# Blender 5.3's write_still saves only Combined (AOV and Z left out, probed 12-12): a compositor File Output node saves both
CMP = bpy.data.node_groups.new('comp', 'CompositorNodeTree'); sc.compositing_node_group = CMP
rl = CMP.nodes.new('CompositorNodeRLayers'); CMP.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
CMP.links.new(rl.outputs['Image'], CMP.nodes.new('NodeGroupOutput').inputs[0])
for nm, ty, src in (('rgb', 'RGBA', 'Image'), ('card', 'FLOAT', 'card')):   # one node per pass: a node with two items wrote only the first
    FO = CMP.nodes.new('CompositorNodeOutputFile'); FO.directory = OUT; FO.file_name = '_' + nm   # multilayer EXR by default
    FO.format.color_depth = '32'; FO.format.exr_codec = 'ZIP'; FO.file_output_items.clear()
    FO.file_output_items.new(ty, nm); CMP.links.new(rl.outputs[src], FO.inputs[nm])

ROOT = bpy.data.objects.new('ROOT', None); sc.collection.objects.link(ROOT); ROOT.rotation_euler = (math.pi / 2, 0, 0)
def link(ob, m=None):
    sc.collection.objects.link(ob); ob.parent = ROOT
    if m is not None: ob.matrix_basis = m
    return ob

# ---------- node helpers ----------
def mix_rgb(nt, fac, a, b):
    n = nt.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'
    for s, x in ((sock(n.inputs, 'Factor', 'VALUE'), fac), (sock(n.inputs, 'A', 'RGBA'), a), (sock(n.inputs, 'B', 'RGBA'), b)):
        if isinstance(x, (int, float)): s.default_value = x
        elif isinstance(x, tuple): s.default_value = x
        else: nt.links.new(x, s)
    return sock(n.outputs, 'Result', 'RGBA')
def math_(nt, op, a, b=None, clamp=False):
    n = nt.nodes.new('ShaderNodeMath'); n.operation = op; n.use_clamp = clamp
    for i, x in enumerate((a, b)):
        if x is None: continue
        if isinstance(x, (int, float)): n.inputs[i].default_value = x
        else: nt.links.new(x, n.inputs[i])
    return n.outputs[0]
def vmath(nt, op, a, b=None, scale=None):
    n = nt.nodes.new('ShaderNodeVectorMath'); n.operation = op; nt.links.new(a, n.inputs[0])
    if b is not None: nt.links.new(b, n.inputs[1])
    if scale is not None:
        if isinstance(scale, (int, float)): n.inputs['Scale'].default_value = scale
        else: nt.links.new(scale, n.inputs['Scale'])
    return n.outputs[0]
def maprange(nt, val, name=None):
    n = nt.nodes.new('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'; n.clamp = True
    if name: n.name = name
    nt.links.new(val, n.inputs['Value']); return n

# ---------- shared node groups: fog (smoothstep(near, far, view depth), main.js scene.fog) and the storm front ----------
def group(name, outs):
    ng = bpy.data.node_groups.new(name, 'ShaderNodeTree')
    for nm, ty in outs: ng.interface.new_socket(name=nm, in_out='OUTPUT', socket_type=ty)
    return ng
FOG = group('FOG', [('Fac', 'NodeSocketFloat'), ('Color', 'NodeSocketColor')]); N_ = FOG.nodes
cd = N_.new('ShaderNodeCameraData'); fn = N_.new('ShaderNodeValue'); fn.name = 'near'; ff = N_.new('ShaderNodeValue'); ff.name = 'far'
fc = N_.new('ShaderNodeRGB'); fc.name = 'col'; mr = maprange(FOG, cd.outputs['View Z Depth'])
FOG.links.new(fn.outputs[0], mr.inputs['From Min']); FOG.links.new(ff.outputs[0], mr.inputs['From Max'])
go = N_.new('NodeGroupOutput'); FOG.links.new(mr.outputs[0], go.inputs['Fac']); FOG.links.new(fc.outputs[0], go.inputs['Color'])
STORM = group('STORM', [('Tint', 'NodeSocketColor')]); N_ = STORM.nodes   # world.js stormShade: indirect x (.36,.4,.48) west of the front
geo_ = N_.new('ShaderNodeNewGeometry'); sx = N_.new('ShaderNodeSeparateXYZ'); STORM.links.new(geo_.outputs['Position'], sx.inputs[0])
f0 = N_.new('ShaderNodeValue'); f0.name = 'front_hi'; f1 = N_.new('ShaderNodeValue'); f1.name = 'front_lo'
mr = maprange(STORM, sx.outputs['X']); STORM.links.new(f0.outputs[0], mr.inputs['From Min']); STORM.links.new(f1.outputs[0], mr.inputs['From Max'])
go = N_.new('NodeGroupOutput'); STORM.links.new(mix_rgb(STORM, mr.outputs[0], (1, 1, 1, 1), (0.36, 0.4, 0.48, 1)), go.inputs['Tint'])
def set_fog(c, near, far):
    FOG.nodes['col'].outputs[0].default_value = (*c, 1); FOG.nodes['near'].outputs[0].default_value = near; FOG.nodes['far'].outputs[0].default_value = far
def set_front(front):
    STORM.nodes['front_hi'].outputs[0].default_value = front + 6; STORM.nodes['front_lo'].outputs[0].default_value = front - 6

# ---------- images ----------
IMG = {}
def tex_img(i):
    if i in IMG: return IMG[i]
    t = S['texs'][i]; im = bpy.data.images.load(os.path.join(DATA, 'tex', t['file']), check_existing=True)
    im.colorspace_settings.name = 'sRGB' if t['srgb'] else 'Non-Color'; im.alpha_mode = 'STRAIGHT'; IMG[i] = im
    if not t['flipY'] or t['rot']: print('WARN texture', i, 'flipY', t['flipY'], 'rot', t['rot'])
    return im
CARDIMG = {}
def card_img(f):
    if f not in CARDIMG:
        im = bpy.data.images.load(os.path.join(DATA, 'cards', f), check_existing=True); im.colorspace_settings.name = 'sRGB'; im.alpha_mode = 'STRAIGHT'; CARDIMG[f] = im
    return CARDIMG[f]

# ---------- materials ----------
MATN = {}
def tex_node(nt, i, uvsock=None):
    t = S['texs'][i]; N = nt.nodes
    n = N.new('ShaderNodeTexImage'); n.image = tex_img(i); n.interpolation = 'Linear'
    if uvsock is None: uvsock = N.new('ShaderNodeTexCoord').outputs['UV']
    if t['rep'] != [1, 1] or t['off'] != [0, 0]:
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (t['rep'][0], t['rep'][1], 1); mp.inputs['Location'].default_value = (t['off'][0], t['off'][1], 0)
        nt.links.new(uvsock, mp.inputs['Vector']); uvsock = mp.outputs[0]
    if t['wrapS'] == t['wrapT']: n.extension = {'repeat': 'REPEAT', 'mirror': 'MIRROR'}.get(t['wrapS'], 'EXTEND')
    else:   # one Blender extension for both axes: wrap the repeating axis by hand
        n.extension = 'EXTEND'; sp = N.new('ShaderNodeSeparateXYZ'); nt.links.new(uvsock, sp.inputs[0]); cb = N.new('ShaderNodeCombineXYZ')
        nt.links.new(math_(nt, 'FRACT', sp.outputs['X']) if t['wrapS'] == 'repeat' else sp.outputs['X'], cb.inputs['X'])
        nt.links.new(math_(nt, 'FRACT', sp.outputs['Y']) if t['wrapT'] == 'repeat' else sp.outputs['Y'], cb.inputs['Y']); uvsock = cb.outputs[0]
    nt.links.new(uvsock, n.inputs['Vector']); return n
def build_mat(m, vcol):
    j = m['j']; st = m['state'] or [1, 1, 1, 1, 0, 0, 0, 0, None]
    mat = bpy.data.materials.new(f'm{j}{"v" if vcol else ""}'); mat.use_nodes = True; nt = mat.node_tree; N, Lk = nt.nodes, nt.links; N.clear()
    out = N.new('ShaderNodeOutputMaterial'); h = {}
    col = N.new('ShaderNodeRGB'); col.outputs[0].default_value = (*st[0:3], 1); h['col'] = col
    op = N.new('ShaderNodeValue'); op.outputs[0].default_value = st[3]; h['op'] = op
    c, a = col.outputs[0], op.outputs[0]
    if m['map'] is not None or m['card']:
        if m['card']:
            tn = N.new('ShaderNodeTexImage'); tn.interpolation = 'Linear'; tn.extension = 'EXTEND'; h['img'] = tn
            if st[8] and st[8].startswith('card:'): tn.image = card_img(st[8][5:])
        else: tn = tex_node(nt, m['map'])
        c = vmath(nt, 'MULTIPLY', c, tn.outputs['Color'])
        if m['transparent'] or m['alphaTest']: a = math_(nt, 'MULTIPLY', a, tn.outputs['Alpha'])
        if m['alphaTest']: a = math_(nt, 'MULTIPLY', a, math_(nt, 'GREATER_THAN', tn.outputs['Alpha'], m['alphaTest'] - 1e-4))
        if m['card']:   # the bloom pass skips cards (main.js brightScene reads the card mark in the normal/depth target)
            ao = N.new('ShaderNodeOutputAOV'); setattr(ao, 'aov_name' if hasattr(ao, 'aov_name') else 'name', 'card')
            Lk.new(math_(nt, 'GREATER_THAN', tn.outputs['Alpha'], 0.5), ao.inputs['Value'])
    if vcol:
        vc = N.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'; c = vmath(nt, 'MULTIPLY', c, vc.outputs['Color'])
    fogg = None
    if m['fog']: fogg = N.new('ShaderNodeGroup'); fogg.node_tree = FOG
    if m['type'] == 'MeshBasicMaterial':
        if fogg: c = mix_rgb(nt, fogg.outputs['Fac'], c, fogg.outputs['Color'])
        em = N.new('ShaderNodeEmission'); Lk.new(c, em.inputs['Color']); em.inputs['Strength'].default_value = 1; sh = em.outputs[0]
        if m['transparent'] or m['alphaTest']:
            tr = N.new('ShaderNodeBsdfTransparent'); ms = N.new('ShaderNodeMixShader'); Lk.new(a, ms.inputs[0]); Lk.new(tr.outputs[0], ms.inputs[1]); Lk.new(sh, ms.inputs[2]); sh = ms.outputs[0]
    else:
        if m['storm']:
            sg = N.new('ShaderNodeGroup'); sg.node_tree = STORM; c = vmath(nt, 'MULTIPLY', c, sg.outputs['Tint'])
        if m['detail'] is not None:   # world.js terrain: x texture2D(detail, world xz / 0.55) x 1.95 (mesh data keeps three.js coords)
            tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); Lk.new(tc.outputs['Object'], sp.inputs[0]); cb = N.new('ShaderNodeCombineXYZ')
            Lk.new(math_(nt, 'MULTIPLY', sp.outputs['X'], 1 / 0.55), cb.inputs['X']); Lk.new(math_(nt, 'MULTIPLY', sp.outputs['Z'], 1 / 0.55), cb.inputs['Y'])
            dn = tex_node(nt, m['detail'], cb.outputs[0]); dn.extension = 'REPEAT'
            c = vmath(nt, 'SCALE', vmath(nt, 'MULTIPLY', c, dn.outputs['Color']), scale=1.95)
        bs = N.new('ShaderNodeBsdfPrincipled'); Lk.new(c, bs.inputs['Base Color'])
        bs.inputs['Roughness'].default_value = m['roughness'] if m['roughness'] is not None else 0.62
        bs.inputs['Metallic'].default_value = m['metalness'] or 0
        if m['transparent']: Lk.new(a, bs.inputs['Alpha'])
        emc = N.new('ShaderNodeRGB'); emc.outputs[0].default_value = (*st[4:7], 1); h['em'] = emc
        ei = N.new('ShaderNodeValue'); ei.outputs[0].default_value = st[7]; h['ei'] = ei
        ecol = emc.outputs[0]
        if m['emissiveMap'] is not None: ecol = vmath(nt, 'MULTIPLY', ecol, tex_node(nt, m['emissiveMap']).outputs['Color'])
        Lk.new(ecol, bs.inputs['Emission Color']); Lk.new(ei.outputs[0], bs.inputs['Emission Strength'])
        sh = bs.outputs[0]
        if fogg:
            fe = N.new('ShaderNodeEmission'); Lk.new(fogg.outputs['Color'], fe.inputs['Color']); ms = N.new('ShaderNodeMixShader')
            Lk.new(fogg.outputs['Fac'], ms.inputs[0]); Lk.new(sh, ms.inputs[1]); Lk.new(fe.outputs[0], ms.inputs[2]); sh = ms.outputs[0]
    Lk.new(sh, out.inputs['Surface'])
    # DITHERED: depth-correct among the smoke, cloud puffs and cards (grainy at 1:1 even at 64 samples). BLENDED (three.js's own way)
    # drew the storm bank's puffs in another order: light grey and streaky at 1650 (12-12)
    mat.surface_render_method = 'DITHERED'
    mat.use_transparent_shadow = True
    mat.use_backface_culling = (m['side'] == 0)
    MATN[(j, vcol)] = h
    return mat
MATS = {}
def mat_for(j, vcol=False):
    if (j, vcol) not in MATS: MATS[(j, vcol)] = build_mat(S['mats'][j], vcol)
    return MATS[(j, vcol)]

# ---------- meshes ----------
def make_mesh(name, pos, idx, uv=None, nrm=None, col=None, mat_ix=None, flat=False):
    me = bpy.data.meshes.new(name)
    if idx is None: idx = np.arange(len(pos), dtype=np.int32)
    idx = np.ascontiguousarray(idx, dtype=np.int32); nl = len(idx)
    me.vertices.add(len(pos)); me.vertices.foreach_set('co', np.ascontiguousarray(pos, dtype=np.float32).ravel())
    me.loops.add(nl); me.loops.foreach_set('vertex_index', idx)
    me.polygons.add(nl // 3); me.polygons.foreach_set('loop_start', np.arange(0, nl, 3, dtype=np.int32))
    me.update(calc_edges=True)
    if uv is not None:
        ul = me.uv_layers.new(name='UVMap'); ul.data.foreach_set('uv', np.ascontiguousarray(uv[idx], dtype=np.float32).ravel())
    if col is not None:
        c4 = np.ones((len(pos), 4), np.float32); c4[:, :3] = col[:, :3]
        ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', c4.ravel())
    if mat_ix is not None: me.polygons.foreach_set('material_index', np.ascontiguousarray(mat_ix, dtype=np.int32))
    if flat: me.shade_flat()
    else:
        me.shade_smooth()
        if nrm is not None:
            nn = np.ascontiguousarray(nrm, dtype=np.float32)
            try: me.normals_split_custom_set_from_vertices(nn)
            except Exception: me.normals_split_custom_set_from_vertices(nn.tolist())
    return me
def geo_arrays(g):
    pos = arr(g['pos'], np.float32).reshape(-1, 3)
    nrm = arr(g['nrm'], np.float32).reshape(-1, 3) if g['nrm'] else None
    uv = arr(g['uv'], np.float32).reshape(-1, 2) if g['uv'] else None
    col = arr(g['col'], np.float32).reshape(-1, g['colN']) if g['col'] else None
    idx = arr(g['idx'], np.uint32).astype(np.int32) if g['idx'] else None
    return pos, nrm, uv, col, idx
def tri_mats(g, ntri):
    mi = np.zeros(ntri, np.int32)
    for st, cnt, k in g['groups']: mi[st // 3:(st + cnt) // 3] = k
    return mi

L0 = V[0]['L']
OBJ = {}
STORM_OBJS, OTHER_OBJS = [], []
for o in S['objs']:
    g = S['geos'][o['geo']]; pos, nrm, uv, col, idx = geo_arrays(g)
    mats = [S['mats'][j] for j in o['mats']]
    flat = any(m['flat'] for m in mats)
    if o['type'] == 'inst':
        K = o['inst']['count']
        if K == 0: continue
        Mi = arr(o['inst']['mat'], np.float32).reshape(K, 4, 4).transpose(0, 2, 1)
        ic = arr(o['inst']['col'], np.float32).reshape(K, 3) if o['inst']['col'] else None
        if o.get('yard0'):   # world.js gOff: no tufts in the yard round the cannon, thinning out; L.yard / L.gbox per light
            yd = L0.get('yard') or o['yard0']; gb = L0.get('gbox') or [0, 0, -1, -1]; gk = L0.get('gboxk', 1)
            for v in V: assert (v['L'].get('yard') or o['yard0']) == yd and (v['L'].get('gbox') or [0, 0, -1, -1]) == gb, 'yard changes inside the range'
            ip = Mi[:, [0, 2], 3].astype(np.float32)
            hh = np.mod(np.sin(ip[:, 0] * np.float32(12.9898) + ip[:, 1] * np.float32(78.233)) * np.float32(43758.5453), 1.0)
            b = np.abs(ip - np.array(gb[:2], np.float32))
            off = (np.hypot(ip[:, 0] - yd[0], ip[:, 1] - yd[1]) < yd[2] + yd[3] * hh) | ((b[:, 0] < gb[2]) & (b[:, 1] < gb[3]) & (hh > gk))
            Mi, ic = Mi[~off], (ic[~off] if ic is not None else None); K = len(Mi)
            print(f'grass: {int(off.sum())} tufts skipped by the yard, {K} kept')
        n = len(pos); R3 = Mi[:, :3, :3]
        P = np.einsum('kij,vj->kvi', R3, pos) + Mi[:, None, :3, 3]
        NN = None
        if nrm is not None:
            NM = np.linalg.inv(R3).transpose(0, 2, 1); NN = np.einsum('kij,vj->kvi', NM, nrm); NN /= np.linalg.norm(NN, axis=2, keepdims=True) + 1e-12
        i0 = idx if idx is not None else np.arange(n, dtype=np.int32)
        I = (i0[None, :] + (np.arange(K, dtype=np.int32) * n)[:, None]).ravel()
        C = None
        if col is not None or ic is not None:
            vc = col[:, :3] if col is not None else np.ones((n, 3), np.float32)
            C = (vc[None, :, :] * (ic[:, None, :] if ic is not None else 1)).reshape(-1, 3)
        U = np.tile(uv, (K, 1)) if uv is not None else None
        me = make_mesh(f'o{o["k"]}', P.reshape(-1, 3), I, U, NN.reshape(-1, 3) if NN is not None else None, C, None, flat)
        vcol = C is not None
    else:
        ntri = (len(idx) if idx is not None else len(pos)) // 3
        mi = tri_mats(g, ntri) if o['arr'] else None
        dr = o.get('dr')
        if dr:
            full = idx if idx is not None else np.arange(len(pos), dtype=np.int32); idx = full[dr[0]:]
            if mi is not None: mi = mi[dr[0] // 3:]
        me = make_mesh(f'o{o["k"]}', pos, idx, uv, nrm, col, mi, flat)
        vcol = col is not None
    for j in o['mats']: me.materials.append(mat_for(j, vcol))
    ob = bpy.data.objects.new(f'o{o["k"]}', me)
    link(ob, m4(o['m']) if not o['dyn'] else None)
    ob.visible_shadow = o['cast']
    if any(S['mats'][j]['type'] == 'MeshBasicMaterial' for j in o['mats']):   # unlit: never lights or reflects into the set
        ob.visible_diffuse = ob.visible_glossy = False; ob.hide_probe_volume = ob.hide_probe_sphere = ob.hide_probe_plane = True
    if o['dyn']: ob.hide_render = True
    OBJ[o['k']] = (ob, o, g)
    (STORM_OBJS if any(S['mats'][j]['storm'] for j in o['mats']) else OTHER_OBJS).append(ob)
print(f'built {len(OBJ)} objects, {len(MATS)} materials in {time.time() - T0:.0f} s', flush=True)

# ---------- lights: two suns (light linking keeps world.js's storm shade on the terrain, grass, vines and trees only) ----------
def sun_obj(name):
    d = bpy.data.lights.new(name, 'SUN'); d.angle = SUN_ANGLE; d.use_shadow = True
    return link(bpy.data.objects.new(name, d))
SUN_A, SUN_B = sun_obj('sunA'), sun_obj('sunB')
# shortcut: world.js stormShade cuts direct light by world x alone; this plane 60 m over the sun's target puts the edge right at the
# target's height only (off by terrain height x tan(sun) on the hills). 24 standing walls fixed that but overflowed EEVEE's
# shadow buffer (2977 / 2048 pages, 2 s -> 20 s a frame, 12-12): upgrade only with a cheaper exact method.
BLK = bpy.data.meshes.new('blocker'); BLK.from_pydata([(-1, 0, -1), (1, 0, -1), (1, 0, 1), (-1, 0, 1)], [], [(0, 1, 2, 3)])
bm = bpy.data.materials.new('blocker'); bm.use_nodes = True; nt = bm.node_tree; N, Lk = nt.nodes, nt.links; N.clear()
o_ = N.new('ShaderNodeOutputMaterial'); tr = N.new('ShaderNodeBsdfTransparent'); df = N.new('ShaderNodeBsdfDiffuse'); ms = N.new('ShaderNodeMixShader')
geo_ = N.new('ShaderNodeNewGeometry'); sp = N.new('ShaderNodeSeparateXYZ'); Lk.new(geo_.outputs['Position'], sp.inputs[0])
edge = maprange(nt, sp.outputs['X'], 'edge'); edge.inputs['To Max'].default_value = 0.94   # sk .06: 6 % of the sun gets through
Lk.new(edge.outputs[0], ms.inputs[0]); Lk.new(tr.outputs[0], ms.inputs[1]); Lk.new(df.outputs[0], ms.inputs[2]); Lk.new(ms.outputs[0], o_.inputs['Surface'])
bm.surface_render_method = 'DITHERED'; bm.use_transparent_shadow = True; BLK.materials.append(bm)
BLOCK = link(bpy.data.objects.new('blocker', BLK)); BLOCK.visible_camera = BLOCK.visible_diffuse = BLOCK.visible_glossy = False
BLOCK.hide_probe_volume = BLOCK.hide_probe_sphere = BLOCK.hide_probe_plane = True
def coll(name, objs, state):
    c = bpy.data.collections.new(name)
    for ob in objs: c.objects.link(ob)
    for co in c.collection_objects: co.light_linking.link_state = state
    return c
SUN_A.light_linking.receiver_collection = coll('a_rcv', STORM_OBJS, 'EXCLUDE')   # A: everything but the storm-shaded set, no blocker
SUN_A.light_linking.blocker_collection = coll('a_blk', [BLOCK], 'EXCLUDE')
SUN_B.light_linking.receiver_collection = coll('b_rcv', OTHER_OBJS, 'EXCLUDE')   # B: only the storm-shaded set, blocker included
PTS = []
for k in range(len(V[0]['pts'])):
    d = bpy.data.lights.new(f'pt{k}', 'POINT'); d.shadow_soft_size = 0.03; d.use_shadow = False   # three.js point lights cast no shadow
    PTS.append(link(bpy.data.objects.new(f'pt{k}', d)))
PT_MATCH = {4: 0.5, 7: 0.8, 30: 4.0, 9: 2.0}   # cutoff distance -> the distance where Blender's 1/d^2 meets three.js's 1/d^decay

# ---------- world: the sky gradient for the camera (main.js sky), env gradient + hemisphere light for the set ----------
w = bpy.data.worlds.new('w'); w.use_nodes = True; sc.world = w; nt = w.node_tree; N, Lk = nt.nodes, nt.links; N.clear()
wo = N.new('ShaderNodeOutputWorld'); bgc = N.new('ShaderNodeBackground'); bgl = N.new('ShaderNodeBackground'); msw = N.new('ShaderNodeMixShader')
lp = N.new('ShaderNodeLightPath'); Lk.new(lp.outputs['Is Camera Ray'], msw.inputs[0]); Lk.new(bgl.outputs[0], msw.inputs[1]); Lk.new(bgc.outputs[0], msw.inputs[2]); Lk.new(msw.outputs[0], wo.inputs['Surface'])
tcw = N.new('ShaderNodeTexCoord'); dsx = N.new('ShaderNodeSeparateXYZ'); Lk.new(tcw.outputs['Generated'], dsx.inputs[0])
def wval(name, v=0.0):
    n = N.new('ShaderNodeValue'); n.name = name; n.outputs[0].default_value = v; return n.outputs[0]
def wrgb(name):
    n = N.new('ShaderNodeRGB'); n.name = name; return n.outputs[0]
y = dsx.outputs['Z']   # three.js y
up = math_(nt, 'GREATER_THAN', y, 0.0)
# camera: c = mix(hor, top, clamp(y)^.55), hor below the horizon; + sunCol * (smoothstep(1-size, 1-size*.6, s) + .35 s^24)
h = math_(nt, 'POWER', math_(nt, 'MAXIMUM', y, 0.0), 0.55)
csky = mix_rgb(nt, math_(nt, 'MULTIPLY', h, up), wrgb('skyHor'), wrgb('skyTop'))
sdir = N.new('ShaderNodeCombineXYZ'); sdir.name = 'sunDir'
s_ = vmath(nt, 'DOT_PRODUCT', tcw.outputs['Generated'], sdir.outputs[0]); s_ = s_.node.outputs['Value']
mrs = maprange(nt, s_); Lk.new(wval('sunLo'), mrs.inputs['From Min']); Lk.new(wval('sunHi'), mrs.inputs['From Max'])
halo = math_(nt, 'ADD', mrs.outputs[0], math_(nt, 'MULTIPLY', math_(nt, 'MULTIPLY', math_(nt, 'POWER', math_(nt, 'MAXIMUM', s_, 0.0), 24.0), 0.35), wval('sunOn')))
halo = math_(nt, 'MULTIPLY', halo, wval('sunOn2'))
Lk.new(vmath(nt, 'ADD', csky, vmath(nt, 'SCALE', wrgb('sunCol'), scale=halo)), bgc.inputs['Color'])
# set lighting: env y>0 mix(hor, top, y^.6), else mix(hor, bot, (-y)^.5) (x envK); + hemi (sky above, ground below) x hemi / pi
ey = mix_rgb(nt, math_(nt, 'POWER', math_(nt, 'MAXIMUM', y, 0.0), 0.6), wrgb('envHor'), wrgb('envTop'))
eb = mix_rgb(nt, math_(nt, 'POWER', math_(nt, 'MAXIMUM', math_(nt, 'MULTIPLY', y, -1.0), 0.0), 0.5), wrgb('envHor'), wrgb('envBot'))
env = mix_rgb(nt, up, eb, ey); hem = mix_rgb(nt, up, wrgb('hemiG'), wrgb('hemiS'))
Lk.new(vmath(nt, 'ADD', env, hem), bgl.inputs['Color'])
def wset(name, v):
    n = N[name]
    if n.type == 'RGB': n.outputs[0].default_value = (float(v[0]), float(v[1]), float(v[2]), 1)
    elif n.type == 'COMBXYZ':
        for i in range(3): n.inputs[i].default_value = float(v[i])
    else: n.outputs[0].default_value = float(v)

CAM = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); sc.camera = CAM
CAM.data.sensor_fit = 'VERTICAL'; CAM.data.sensor_height = 24.0

# ---------- one view ----------
cur_dr = {}
def apply(v):
    L = v['L']
    for ob, o, g in OBJ.values():
        if o['dyn']: ob.hide_render = True
    for e in v['objs']:
        k = e[0]
        if k not in OBJ: continue
        ob, o, g = OBJ[k]; ob.hide_render = False; ob.matrix_basis = m4(e[1:])
        dr = v['dr'].get(str(k))
        if dr and cur_dr.get(k) != dr[0]:   # the burning fuse: draw from dr[0] on
            pos, nrm, uv, col, idx = geo_arrays(g); full = idx if idx is not None else np.arange(len(pos), dtype=np.int32)
            old = ob.data; ob.data = make_mesh(old.name + 'd', pos, full[dr[0]:], uv, nrm, col, None, False)
            for mt in old.materials: ob.data.materials.append(mt)
            cur_dr[k] = dr[0]
    for j, st in v['ms'].items():
        j = int(j)
        for (jj, vc), h in MATN.items():
            if jj != j: continue
            h['col'].outputs[0].default_value = (*st[0:3], 1); h['op'].outputs[0].default_value = st[3]
            if 'em' in h: h['em'].outputs[0].default_value = (*st[4:7], 1); h['ei'].outputs[0].default_value = st[7]
            if 'img' in h and st[8] and st[8].startswith('card:'): h['img'].image = card_img(st[8][5:])
    # camera
    CAM.matrix_basis = m4(v['cam']['m']); fov = math.radians(v['cam']['fov'])
    CAM.data.lens = 12.0 / math.tan(fov / 2); CAM.data.clip_start = v['cam']['near']; CAM.data.clip_end = v['cam']['far']
    D = v['D']; CAM.data.dof.use_dof = (D.get('cinf') or 0) >= 0.5
    if CAM.data.dof.use_dof:   # thin lens with three.js's far-side CoC: radius cinf px at infinity (1920 px high)
        f = CAM.data.lens; s = D['focus'] * 1000; cdiam = 2 * D['cinf'] * 24.0 / 1920
        CAM.data.dof.focus_distance = D['focus']; CAM.data.dof.aperture_fstop = f * f / (cdiam * max(s - f, 1))
    # suns
    sv = v['sun']; P0, P1 = Vector(sv[4:7]), Vector(sv[7:10]); d = (P1 - P0).normalized()
    zax = -d; xax = Vector((0, 1, 0)).cross(zax); xax = xax.normalized() if xax.length > 1e-6 else Vector((1, 0, 0)); yax = zax.cross(xax)
    R = Matrix((xax, yax, zax)).transposed().to_4x4()
    for so in (SUN_A, SUN_B):
        so.matrix_basis = R; so.data.color = sv[0:3]; so.data.energy = sv[3]
    front = v['front']
    if front > -1e4:   # the blocker 60 m over the sun's target, its soft edge where the shade edge lands at that height
        tv = -d; yb = 60.0; fe = front + yb * tv.x / tv.y
        BLOCK.hide_render = False; BLOCK.matrix_basis = Matrix.Translation((fe - 1450, P1.y + yb, P1.z)) @ Matrix.Diagonal((1550, 1, 3000, 1))
        edge.inputs['From Min'].default_value = fe + 6; edge.inputs['From Max'].default_value = fe - 6
        set_front(front)
    else:
        BLOCK.hide_render = True; set_front(-1e5)
    # points
    for ob, p in zip(PTS, v['pts']):
        _, r, g_, b, I, dist, decay, x, y_, z = p
        dm = PT_MATCH.get(int(dist), 1.0); cut = (1 - min(1, (dm / dist) ** 4)) ** 2 if dist > 0 else 1
        ob.data.color = (r, g_, b); ob.data.energy = 4 * math.pi * I * dm ** (2 - decay) * cut
        ob.data.use_custom_distance = dist > 0; ob.data.cutoff_distance = dist if dist > 0 else 40
        ob.location = (x, y_, z); ob.hide_render = I <= 0
    # world, fog
    hs = v['hemi']; k = hs[6] / math.pi
    wset('skyTop', hexlin(L['skyTop'])); wset('skyHor', hexlin(L['skyHor']))
    el, az = math.radians(L['el']), math.radians(L['az'])
    sd = (math.cos(el) * math.cos(az), math.sin(el), math.cos(el) * math.sin(az))
    wset('sunDir', (sd[0], -sd[2], sd[1])); ss = L.get('sunSize', 0) or 0
    wset('sunCol', hexlin(L.get('sunDisc') or '#000000')); wset('sunLo', 1 - ss); wset('sunHi', 1 - ss * 0.6 + 1e-6); wset('sunOn', 1.0); wset('sunOn2', 1.0 if ss > 0.001 else 0.0)
    eK = L.get('envK', 1); wset('envTop', hexlin(L.get('envTop') or L['skyTop']) * eK); wset('envHor', hexlin(L.get('envHor') or L['skyHor']) * eK); wset('envBot', hexlin(L.get('envBot') or L['ground']) * eK)
    wset('hemiS', np.array(hs[0:3]) * k); wset('hemiG', np.array(hs[3:6]) * k)
    set_fog(v['fog'][0:3], v['fog'][3], v['fog'][4])

# ---------- the grade (main.js ink pass without ink, bloom pass, dof pass without blur) ----------
def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t)
def shift(a, dx, dy):   # clamp-to-edge shift by whole pixels
    H, W = a.shape[:2]; ys = np.clip(np.arange(H) + dy, 0, H - 1); xs = np.clip(np.arange(W) + dx, 0, W - 1); return a[ys][:, xs]
GK = np.exp(-np.arange(-8, 9) ** 2 / 32.0); GK /= GK.sum()
def blur1(a, axis):
    o = np.zeros_like(a); n = a.shape[axis]
    for i, wgt in zip(range(-8, 9), GK):
        o += wgt * np.take(a, np.clip(np.arange(n) + i, 0, n - 1), axis=axis)
    return o
def up4(a, H, W):   # bilinear upsample of the quarter-res bloom (texture2D, linear filter, clamp)
    h, w = a.shape[:2]; yy = np.clip((np.arange(H) + 0.5) / 4 - 0.5, 0, h - 1); xx = np.clip((np.arange(W) + 0.5) / 4 - 0.5, 0, w - 1)
    y0 = np.floor(yy).astype(int); x0 = np.floor(xx).astype(int); y1 = np.minimum(y0 + 1, h - 1); x1 = np.minimum(x0 + 1, w - 1)
    fy = (yy - y0)[:, None, None]; fx = (xx - x0)[None, :, None]
    top = a[y0][:, x0] * (1 - fx) + a[y0][:, x1] * fx; bot = a[y1][:, x0] * (1 - fx) + a[y1][:, x1] * fx
    return top * (1 - fy) + bot * fy
def grade(c, card, v):
    L = v['L']; H, W = c.shape[:2]; exp = L.get('exp', 1)
    l = c @ np.array([.299, .587, .114], np.float32); sat = L.get('sat', 1)
    g = l[..., None] + sat * (c - l[..., None])
    gain = hexlin(L.get('gain') or '#ffffff') * exp; lift = L.get('lift', 0) or 0
    lift = np.array([lift] * 3) if isinstance(lift, (int, float)) else hexlin(lift)
    g = np.maximum(g * gain.astype(np.float32) + lift.astype(np.float32), 0)
    vig = L.get('vig', 0) or 0
    if vig:
        qy = (np.arange(H) + 0.5) / H - 0.5; qx = (np.arange(W) + 0.5) / W - 0.5
        g *= (1 - vig * (qx[None, :] ** 2 + (qy[:, None] * 0.75) ** 2) * 2.2)[..., None]
    fl = v['C'].get('flash', 0) or 0
    if fl: g = g + (1 - g) * fl
    bk = L.get('bloom', 0.55); G = 0
    if bk > 0:
        thr = L.get('bloomThr', 1.2); t = c * exp; t = t * smooth(thr, thr + 0.25, t.max(-1))[..., None]; t[card > 0.5] = 0
        q = t.reshape(H // 4, 4, W // 4, 4, 3).mean((1, 3))
        for _ in range(2): q = blur1(blur1(q, 1), 0)
        G = bk * up4(q, H, W)
    sh = L.get('sharp', 0) or 0
    if sh:
        b = (shift(g, 2, 0) + shift(g, -2, 0) + shift(g, 0, 2) + shift(g, 0, -2)) * 0.25; g = np.maximum(g + sh * (g - b), 0)
    o = g + G; knee = L.get('knee', 0.8); top = L.get('top', 1.02)
    hi = knee + (o - knee) / (1 + np.maximum(o - knee, 0) / (top - knee))
    return np.where(o >= knee, hi, o)
def encode(x):
    x = np.clip(x, 0, 1); y = np.where(x <= 0.0031308, x * 12.92, 1.055 * np.power(x, 1 / 2.4) - 0.055)
    return np.clip(np.round(y * 255), 0, 255).astype(np.uint8)

def read_exr(nm, chans, t0):
    path = os.path.join(OUT, f'_{nm}.exr'); assert os.path.getmtime(path) >= t0 - 1, f'{path} was not written by this render'
    inp = oiio.ImageInput.open(path); names = list(inp.spec().channelnames)
    px = inp.read_image(0, 0, 0, inp.spec().nchannels, 'float'); inp.close()
    return np.ascontiguousarray(px[..., [names.index(f'{nm}.{c}') for c in chans]], dtype=np.float32)
def render_view(v):
    t0 = time.time(); apply(v); bpy.ops.render.render(write_still=False)   # the File Output nodes write _rgb.exr and _card.exr
    return grade(read_exr('rgb', 'RGB', t0), read_exr('card', 'V', t0)[..., 0], v)

frames = sorted(set(v['f'] for v in V))
if SPEC:
    want = set()
    for part in SPEC.split(','):
        a, _, b = part.partition('-'); want.update(range(int(a), int(b or a) + 1))
    frames = [f for f in frames if f in want]
print(f'ready in {time.time() - T0:.0f} s; {len(frames)} frames, {SAMPLES} samples', flush=True)
for f in frames:
    path = os.path.join(OUT, f'f{f:04d}.jpg')
    if os.path.exists(path): continue
    t1 = time.time(); acc = None
    for v in [v for v in V if v['f'] == f]:
        o = render_view(v) * v['w']; acc = o if acc is None else acc + o
    im = encode(acc); H, W = im.shape[:2]
    spec = oiio.ImageSpec(W, H, 3, 'uint8'); spec.attribute('compression', 'jpeg:95'); spec.attribute('CompressionQuality', 95)
    buf = oiio.ImageBuf(spec); buf.set_pixels(oiio.ROI(0, W, 0, H, 0, 1, 0, 3), im); buf.write(path)
    print(f'frame {f} {time.time() - t1:.1f} s', flush=True)
print(f'done in {time.time() - T0:.0f} s', flush=True)
