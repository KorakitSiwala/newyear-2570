// ฉากสถานที่ของแต่ละจังหวัด: รูปทรงจำลองอย่างย่อ ไม่ใช่แบบจำลองตามสัดส่วนจริง
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// สถานที่จัดงานเคานต์ดาวน์ที่มีข่าวยืนยัน [สถานที่, ปีที่จัด] จังหวัดอื่นใช้จุดเด่นของจังหวัดแทน
export const venues = {
  ร้อยเอ็ด: ['หอโหวด 101', 2569], บึงกาฬ: ['ถนนข้าวเม่าริมโขง', 2570], นครราชสีมา: ['ลานหน้าศาลากลางจังหวัด', 2570],
  ขอนแก่น: ['บึงแก่นนคร', 2570], อุดรธานี: ['ทุ่งศรีเมือง', 2570], หนองคาย: ['ริมแม่น้ำโขง', 2570], นครพนม: ['ริมฝั่งโขง', 2570],
  บุรีรัมย์: ['ช้าง อารีนา', 2569], พะเยา: ['ลานอนุสาวรีย์พ่อขุนงำเมือง', 2569], กรุงเทพมหานคร: ['ไอคอนสยาม', 2570],
  ชลบุรี: ['ชายหาดพัทยา', 2570], สงขลา: ['สี่แยกโอเดียน หาดใหญ่', 2569], นราธิวาส: ['สวนสาธารณะสิรินธร สุไหงโก-ลก', 2569],
};

// จังหวัด: [แบบฉาก, ตัวเลือก]
const GOLD = 0xe0a63a, BRONZE = 0x8a6a3a, STONE = 0x9c6a52, WHITE = 0xe9e4d8, GREY = 0x77736c;
export const looks = {
  // อีสาน
  กาฬสินธุ์: ['dino'], ขอนแก่น: ['nineTier'], ชัยภูมิ: ['flowers', { color: 0xff7ac0 }], นครพนม: ['naga', { heads: 7 }],
  นครราชสีมา: ['statue', { gate: true }], บึงกาฬ: ['naga', { heads: 1, color: 0x2f9e6b }], บุรีรัมย์: ['stadium'],
  มหาสารคาม: ['that', { color: 0xd8b98a, wide: 1.35 }], มุกดาหาร: ['glassTower'], ยโสธร: ['toad'], เลย: ['cliff', { flat: true }],
  ศรีสะเกษ: ['cliff', { edge: true }], สกลนคร: ['that', { color: WHITE }], สุรินทร์: ['khmer', { towers: 5 }], หนองคาย: ['naga', { heads: 7, color: 0x9aa0a8 }],
  หนองบัวลำภู: ['cliff', { cave: true }], อำนาจเจริญ: ['buddha'], อุดรธานี: ['temple', { roof: 0xc2571f }], อุบลราชธานี: ['cliff', { edge: true, color: 0xa86a42 }],
  // เหนือ
  เชียงราย: ['temple', { roof: 0xf2f4fa, wall: 0xf2f4fa }], เชียงใหม่: ['chedi', { color: GOLD }], น่าน: ['temple', { roof: 0x8a4a2a }],
  พะเยา: ['statue', { color: BRONZE }], แพร่: ['chedi', { color: GOLD, octagon: true }], แม่ฮ่องสอน: ['lake'], ลำปาง: ['chedi', { color: 0xc98f4a }],
  ลำพูน: ['chedi', { color: GOLD, halls: true }], อุตรดิตถ์: ['statue', { swords: 2 }],
  // กลาง
  กรุงเทพมหานคร: ['city', { river: true }], กำแพงเพชร: ['chedi', { color: STONE, ruin: true }], ชัยนาท: ['dam'], นครนายก: ['dam', { tall: true }],
  นครปฐม: ['chedi', { color: 0xd98a35, wide: 1.4 }], นครสวรรค์: ['lotus'], นนทบุรี: ['chedi', { color: WHITE, tilt: 0.08 }], ปทุมธานี: ['cubes'],
  พระนครศรีอยุธยา: ['khmer', { towers: 5, color: 0x9a5a3e }], พิจิตร: ['crocodile'], พิษณุโลก: ['buddha', { roof: true }], เพชรบูรณ์: ['buddha', { color: 0xf4f4f0, stack: 5 }],
  ลพบุรี: ['khmer', { towers: 3, row: true }], สมุทรปราการ: ['temple', { roof: 0xc9862a, big: true }], สมุทรสงคราม: ['market'], สมุทรสาคร: ['market', { boats: 9 }],
  สระบุรี: ['temple', { mondop: true }], สิงห์บุรี: ['statue', { figures: 5, swords: 1 }], สุโขทัย: ['chedi', { color: STONE, lotus: true, ruin: true }],
  สุพรรณบุรี: ['lotus', { pavilion: true }], อ่างทอง: ['buddha', { size: 1.5 }], อุทัยธานี: ['cliff', { cave: true, palms: true }],
  // ตะวันออก
  จันทบุรี: ['church'], ฉะเชิงเทรา: ['temple', { roof: 0xf0ede4, big: true, spire: true }], ชลบุรี: ['sea', { city: true }], ตราด: ['sea', { hills: true }],
  ปราจีนบุรี: ['cliff', { flat: true, fall: true }], ระยอง: ['sea', { color: 0xf3ead2, hills: true, huts: true }], สระแก้ว: ['khmer', { towers: 1 }],
  // ตะวันตก
  กาญจนบุรี: ['bridge'], ตาก: ['cliff', { fall: true, wide: true }], ประจวบคีรีขันธ์: ['sea', { hills: true, huts: true }], เพชรบุรี: ['hillPalace'], ราชบุรี: ['market', { boats: 7 }],
  // ใต้
  กระบี่: ['sea', { karsts: 3 }], ชุมพร: ['sea', { hills: true, cape: true }], ตรัง: ['sea', { karsts: 2, cave: true }], นครศรีธรรมราช: ['chedi', { color: WHITE, tip: GOLD, wide: 1.15 }],
  นราธิวาส: ['mosque', { color: 0xe7d3a0 }], ปัตตานี: ['mosque', {}], พังงา: ['sea', { nail: true }], พัทลุง: ['lotus', { huts: true }], ภูเก็ต: ['sea', { cape: true }],
  ยะลา: ['skywalk'], ระนอง: ['spring'], สงขลา: ['city'], สตูล: ['sea', { karsts: 1, huts: true }], สุราษฎร์ธานี: ['dam', { karsts: true }],
};

// จอสัมผัส (มือถือ แท็บเล็ต) วาดแบบเบา: คนและใบไม้น้อยลง ลายละเอียดน้อยลง
export const lite = matchMedia('(pointer: coarse)').matches;

// รวมชิ้นส่วนนิ่งที่ใช้วัสดุเดียวกันเป็นก้อนเดียว ลดจำนวนครั้งที่สั่งวาดต่อเฟรม
export function fuse(group) {
  group.updateMatrixWorld(true);
  const home = group.matrixWorld.clone().invert(), sets = new Map();
  group.traverse(o => {
    const m = o.material;
    if (!o.isMesh || o.isInstancedMesh || o.children.length || !(m.isMeshStandardMaterial || m.isMeshBasicMaterial) || m.transparent || o.matrixWorld.determinant() < 0) return;
    const key = m.uuid + Object.keys(o.geometry.attributes).sort();
    sets.set(key, [...(sets.get(key) ?? []), o]);
  });
  for (const list of sets.values()) if (list.length > 1) {
    const merged = mergeGeometries(list.map(o => {
      const g = o.geometry.clone().applyMatrix4(o.matrixWorld.clone().premultiply(home));
      if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
      return g;
    }));
    const one = new THREE.Mesh(merged, list[0].material);
    one.castShadow = list[0].castShadow; one.receiveShadow = list[0].receiveShadow;
    for (const o of list) o.removeFromParent();
    group.add(one);
  }
}

/* พื้นผิวคำนวณในเชดเดอร์จากตำแหน่งจริงในฉาก จึงไม่ต้องกาง UV และไม่ยืดตามรูปทรง */
const SKINS = {
  plaster: 'tint = mix(0.74, 1.08, big) * mix(0.9, 1.06, fine) * mix(0.78, 1.0, smoothstep(0.25, 0.6, fbm(vec3(u * 0.9, vDet.y * 0.07, 3.0)))); high = fine * 0.12;',
  blocks: `vec2 b = vec2(u / 2.4 + mod(floor(vDet.y / 1.4), 2.0) * 0.5, vDet.y / 1.4), q = abs(fract(b) - 0.5);
    float joint = smoothstep(0.41, 0.49, max(q.x, q.y)) * near;
    tint = mix(0.68, 1.18, hash(vec3(floor(b), 1.0))) * mix(0.62, 1.12, big) * (1.0 - 0.6 * joint); high = fine * 0.2 - joint * 0.3;`,
  scales: `vec2 b = vec2(u * 0.8 + mod(floor(vDet.y * 0.9), 2.0) * 0.5, vDet.y * 0.9), q = fract(b) - 0.5;
    float d = length(q + vec2(0.0, -0.25)); tint = mix(1.15, 0.55, smoothstep(0.35, 0.75, d) * near) * mix(0.85, 1.1, big); high = -d * 0.35 * near;`,
  strata: `float layer = noise(vec3(vDet.x * 0.06, vDet.y * 0.7, vDet.z * 0.06)); tint = mix(0.5, 1.3, layer) * mix(0.6, 1.15, big) * mix(0.8, 1.1, fine); high = layer * 0.7 + fine * 0.5;`,
  leaves: 'tint = mix(0.35, 1.5, fine) * mix(0.6, 1.15, big); high = fine * 0.9;',
  paving: `vec2 b = vDet.xz / 2.6, q = abs(fract(b) - 0.5); float seen = clamp(1.6 - max(fwidth(b.x), fwidth(b.y)) * 3.0, 0.0, 1.0);
    float joint = smoothstep(0.45, 0.49, max(q.x, q.y)) * seen; tint = mix(0.8, 1.15, hash(vec3(floor(b), 2.0))) * mix(0.62, 1.12, big) * (1.0 - 0.55 * joint); high = fine * 0.05 - joint * 0.1;`,
  planks: `float b = vDet.y / 0.55, joint = smoothstep(0.4, 0.49, abs(fract(b) - 0.5)) * near;
    tint = mix(0.7, 1.2, hash(vec3(floor(b), floor(u / 5.0), 4.0))) * mix(0.8, 1.1, fine) * (1.0 - 0.6 * joint); high = -joint * 0.15 + fine * 0.05;`,
  gold: 'tint = mix(0.94, 1.06, hash(floor(vDet * 1.5))) * mix(0.8, 1.08, big); high = fine * 0.07;',
};
function dress(material, skin) {
  material.customProgramCacheKey = () => skin;
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDet;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 detailAt = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          detailAt = instanceMatrix * detailAt;
        #endif
        vDet = (modelMatrix * detailAt).xyz;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vDet; float high;
        float hash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
        float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
        float fbm(vec3 p) { return ${lite ? 'noise(p)' : '(noise(p) * 4.0 + noise(p * 2.1) * 2.0 + noise(p * 4.3)) / 7.0'}; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 facing = abs(cross(dFdx(vDet), dFdy(vDet)));
        float u = facing.x > facing.z ? vDet.z : vDet.x, big = fbm(vDet * 0.17), fine = fbm(vDet * 1.2), tint;
        float near = clamp(1.6 - fwidth(vDet.y) * 2.0, 0.0, 1.0); // ไกลจนลายถี่กว่าพิกเซล ให้จางไป ไม่ระยิบ
        ${SKINS[skin]}
        diffuseColor.rgb *= tint;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1);
        vec3 bumped = abs(det) * normal - sign(det) * (dFdx(high) * r1 + dFdy(high) * r2);
        if (dot(bumped, bumped) > 1e-20) normal = normalize(bumped); // ศูนย์จะกลายเป็น NaN แล้ว bloom ลามเป็นบล็อกดำ`);
  };
  return material;
}

// ฉากที่อยู่บนน้ำ ไม่ใช้เกาะกลางบึง
const ON_WATER = new Set(['sea', 'market', 'bridge', 'lotus', 'lake', 'dam']);
export const onWater = name => ON_WATER.has(looks[name]?.[0]);

export function placeBuilder({ add, cyl, box, gable, mat, warm, trim, env }) {
  const { PI, sin, cos } = Math;
  const rand = (a, b) => a + Math.random() * (b - a);
  const metal = new Set([GOLD, BRONZE]), stony = new Set([STONE, 0x9a5a3e]);
  const lit = (color, { skin = metal.has(color) ? 'gold' : stony.has(color) ? 'blocks' : 'plaster', ...o } = {}) =>
    dress(mat(color, { emissive: new THREE.Color(color).multiplyScalar(0.05), roughness: 0.8,
      ...(metal.has(color) && { metalness: 0.65, roughness: 0.32, envMap: env, envMapIntensity: 0.6 }), ...o }), skin);
  const ball = (r, w = 24, h = 16) => new THREE.SphereGeometry(r, w, h);
  const time = { value: 0 }; // เวลาที่เชดเดอร์น้ำ ไฟ และคนใช้ร่วมกัน
  // พุ่มใบ: แผ่นใบไม้เล็ก ๆ กระจายรอบทรงกลม แทนลูกกลมเรียบ
  const leafArt = document.createElement('canvas'); leafArt.width = leafArt.height = 128;
  const la = leafArt.getContext('2d');
  for (let i = 0; i < 34; i++) {
    const a = rand(0, PI * 2), d = rand(4, 46);
    la.fillStyle = `hsl(${rand(88, 118)},${rand(30, 48)}%,${rand(38, 72)}%)`;
    la.beginPath(); la.ellipse(64 + cos(a) * d, 64 + sin(a) * d, rand(9, 15), rand(3.5, 6), a + rand(-0.7, 0.7), 0, PI * 2); la.fill();
  }
  const leafMap = new THREE.CanvasTexture(leafArt); leafMap.colorSpace = THREE.SRGBColorSpace;
  const foliage = new THREE.BufferGeometry();
  {
    const at = [], normal = [], uv = [], shade = [], o = new THREE.Object3D(), v = new THREE.Vector3();
    for (let i = 0; i < 46; i++) {
      const up = 1 - 2 * (i + 0.5) / 46, r = Math.sqrt(1 - up * up), a = i * 2.4, out = rand(0.6, 0.95), light = rand(0.5, 1) * (0.72 + 0.28 * up);
      o.position.set(sin(a) * r, up, cos(a) * r).multiplyScalar(out);
      o.lookAt(sin(a) * r * 2 + rand(-0.9, 0.9), up * 2 + rand(-0.9, 0.9), cos(a) * r * 2 + rand(-0.9, 0.9)); o.updateMatrix();
      for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
        v.set(x * 0.44, y * 0.44, 0).applyMatrix4(o.matrix); at.push(v.x, v.y, v.z); uv.push((x + 1) / 2, (y + 1) / 2); shade.push(light, light, light);
        v.normalize(); normal.push(v.x, v.y, v.z);
      }
    }
    for (const [name, list, n] of [['position', at, 3], ['normal', normal, 3], ['uv', uv, 2], ['color', shade, 3]]) foliage.setAttribute(name, new THREE.Float32BufferAttribute(list, n));
  }
  const foliageMat = mat(0x7f9a6a, { map: leafMap, alphaTest: 0.4, side: THREE.DoubleSide, vertexColors: true, roughness: 0.75, emissive: 0x040a04 });
  foliageMat.onBeforeCompile = shader => { // แสงตามทรงพุ่ม ไม่พลิกตามหน้าแผ่นใบ
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;');
  };
  const wood = lit(0x7a4e2e), rock = lit(0x8d8880, { skin: 'strata' }), leafy = lit(0x2f6a35, { skin: 'leaves' }), sand = lit(0xd9c48f), plank = lit(0x7d5232, { skin: 'planks' }), dark = mat(0x14100e);

  // ทรงเหลี่ยมต้องมีสันคม ไม่ไล่เงาโค้งข้ามมุม
  const faceted = geo => { const flat = geo.toNonIndexed(); flat.computeVertexNormals(); return flat; };
  function many(g, geo, m, spots) { // [x, y, z, หมุนรอบแกนตั้ง, เอียง, ขนาด]
    const mesh = new THREE.InstancedMesh(geo, m, spots.length), o = new THREE.Object3D();
    spots.forEach(([x, y, z, turn = 0, tilt = 0, size = 1], i) => {
      o.position.set(x, y, z); o.rotation.set(tilt, turn, 0, 'YXZ'); o.scale.setScalar(size); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
    });
    g.add(mesh);
    return mesh;
  }
  // กลีบขนุน/กลีบบัว/ใบระกา เรียงรอบขอบชั้น (square = ฐานสี่เหลี่ยม)
  const petal = new THREE.ConeGeometry(0.42, 1, 4);
  petal.translate(0, 0.5, 0); petal.scale(1, 1, 0.5);
  function fringe(g, m, r, y, n, size, square = false, x = 0, z = 0, tilt = 0.15) {
    const spots = [];
    if (square) { const half = r * 0.707; for (let side = 0; side < 4; side++) for (let i = 0; i < n; i++) {
      const a = side * PI / 2, k = ((i + 0.5) / n * 2 - 1) * half; spots.push([x + sin(a) * half + cos(a) * k, y, z + cos(a) * half - sin(a) * k, a, tilt, size]);
    } } else for (let i = 0; i < n; i++) { const a = i / n * PI * 2; spots.push([x + sin(a) * r, y, z + cos(a) * r, a, tilt, size]); }
    many(g, petal, m, spots);
  }
  const leafTint = new THREE.Color();
  function clumps(g, spots) { // สีใบต่างกันเล็กน้อยทุกพุ่ม
    const mesh = many(g, foliage, foliageMat, spots);
    for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, leafTint.setHSL(rand(0.2, 0.36), rand(0.15, 0.5), rand(0.55, 0.9)));
    return mesh;
  }
  const trunk = cyl(0.1, 0.2, 1, 7), bough = cyl(0.04, 0.09, 0.9, 5); bough.translate(0, 0.45, 0);
  function trees(g, list) { // [x, y, z, ขนาด]
    many(g, trunk, wood, list.map(([x, y, z, k]) => [x, y + k / 2, z, rand(0, 6), 0, k]));
    many(g, bough, wood, list.flatMap(([x, y, z, k]) => [0, 1, 2, 3].map(i => [x, y + k * 0.7, z, i * 1.6 + x, 0.75, k])));
    clumps(g, list.flatMap(([x, y, z, k]) => Array.from({ length: 11 }, (_, i) => { const a = i * 2.4 + x, r = 0.75 * Math.sqrt((i % 6) / 6); return [x + sin(a) * r * k, y + k * (1.05 + 0.75 * (1 - r) * rand(0.5, 1.2)), z + cos(a) * r * k, a, 0, k * rand(0.32, 0.55)]; })));
  }
  const tree = (g, x, y, z, size) => trees(g, [[x, y, z, size]]);
  // เนินเขาปกคลุมด้วยเรือนยอดไม้
  function hill(g, x, y, z, rx, ry, rz) {
    add(ball(1, 40, 24), leafy, x, y, z, g).scale.set(rx, ry, rz);
    clumps(g, Array.from({ length: lite ? 320 : 620 }, () => { const v = Math.random() ** 1.15, a = rand(0, PI * 2), q = Math.sqrt(1 - v * v); return [x + sin(a) * q * rx, y + v * ry, z + cos(a) * q * rz, a, 0, rand(1.8, 4.4) * (lite ? 1.3 : 1)]; }));
  }
  // ผิวหินขรุขระ
  function rough(geo, r, strength) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x);
      const k = 1 + strength * (sin(a * 3 + r) + 0.6 * sin(a * 7 + y * 0.25) + 0.45 * sin(a * 13 - y * 0.5) + 0.4 * sin(y * 0.9 + a * 2) + 0.25 * sin(a * 29 + y * 1.4));
      p.setX(i, x * k); p.setZ(i, z * k);
    }
    geo.computeVertexNormals();
    return geo;
  }
  // หน้าต่างตึกยามค่ำ เปิดไฟสุ่ม
  const windows = [0, 1, 2].map(() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128;
    const d = c.getContext('2d'); d.fillStyle = '#05070f'; d.fillRect(0, 0, 64, 128);
    for (let y = 3; y < 128; y += 8) for (let x = 3; x < 64; x += 8) if (Math.random() < 0.55) { d.fillStyle = ['#ffd38a', '#ffe9c4', '#a9c8ff', '#c98f4a'][Math.random() * 4 | 0]; d.globalAlpha = rand(0.35, 1); d.fillRect(x, y, 5, 5); d.globalAlpha = 1; }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return mat(0x2a3148, { roughness: 0.35, metalness: 0.4, envMap: env, envMapIntensity: 0.4, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.55 });
  });
  const lotusCup = new THREE.LatheGeometry([[0, 0], [0.7, 0.15], [1.15, 0.6], [1.2, 1.1], [0.95, 1.5]].map(p => new THREE.Vector2(...p)), 16);
  const cup = lotusCup.attributes.position; // หยักปลายกลีบ
  for (let i = 0; i < cup.count; i++) { const a = Math.atan2(cup.getZ(i), cup.getX(i)), k = Math.abs(cos(a * 4)), h = cup.getY(i) / 1.5; cup.setXYZ(i, cup.getX(i) * (1 + 0.3 * k * h), cup.getY(i) * (0.7 + 0.5 * k), cup.getZ(i) * (1 + 0.3 * k * h)); }
  lotusCup.translate(0, -1, 0); lotusCup.computeVertexNormals();
  const flowNoise = `float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`;
  // สายน้ำตก: ม่านน้ำไหลลงเป็นเส้น ขอบขาดไม่เรียบ ฟองหนาขึ้นที่ด้านล่าง
  const falling = new THREE.ShaderMaterial({
    uniforms: { time }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 at; varying float w; void main() { at = uv; vec4 world = modelMatrix * vec4(position, 1.0); w = world.x; gl_Position = projectionMatrix * viewMatrix * world; }',
    fragmentShader: `uniform float time; varying vec2 at; varying float w; ${flowNoise}
      void main() {
        float fall = at.y * 1.6 + time * (0.9 + 0.35 * noise(vec2(w * 0.8, 1.0)));
        float strand = noise(vec2(w * 5.0, fall * 2.0)) * 0.55 + noise(vec2(w * 13.0, fall * 3.5)) * 0.45;
        float body = smoothstep(0.22, 0.8, strand + 0.3 * (1.0 - at.y));
        float ragged = 0.05 + 0.13 * noise(vec2(at.y * 7.0 + time * 1.5, w));
        float edge = smoothstep(0.0, ragged, at.x) * smoothstep(0.0, ragged, 1.0 - at.x) * smoothstep(0.0, 0.08, 1.0 - at.y) * smoothstep(0.0, 0.1, at.y);
        gl_FragColor = vec4(mix(vec3(0.10, 0.17, 0.22), vec3(0.62, 0.72, 0.78), body), (0.28 + 0.66 * body) * edge);
      }`,
  });
  const curtain = new THREE.PlaneGeometry(1, 1, 1, 12), cp = curtain.attributes.position;
  for (let i = 0; i < cp.count; i++) cp.setZ(i, 1.6 * Math.sqrt(0.5 - cp.getY(i))); // โค้งพุ่งออกแล้วทิ้งตัว
  const cascade = (g, w, h, x, y, z, lean = 0) => { const f = add(curtain, falling, x, y, z, g); f.scale.set(w, h, 1); f.rotation.x = lean; return f; };
  // ละอองน้ำลอยขึ้นจากแอ่ง
  const mistMat = new THREE.ShaderMaterial({
    uniforms: { time }, transparent: true, depthWrite: false,
    vertexShader: `attribute float seed; uniform float time; varying float a;
      void main() { float t = fract(seed + time * (0.05 + seed * 0.05)); a = sin(t * 3.1416);
        vec4 mv = modelViewMatrix * vec4(position + vec3(sin(seed * 40.0 + time * 0.3) * 2.0, t * 9.0, t * 4.0), 1.0);
        gl_PointSize = (6.0 + 9.0 * t) * projectionMatrix[1][1] * 420.0 / -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: 'varying float a; void main() { float d = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)); gl_FragColor = vec4(0.5, 0.58, 0.64, d * d * a * 0.13); }',
  });
  function mist(g, width, y, z, count = 60) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: count }, () => [rand(-width / 2, width / 2), y + rand(-1, 1), z + rand(-2, 3)]).flat(), 3));
    geo.setAttribute('seed', new THREE.Float32BufferAttribute(Array.from({ length: count }, Math.random), 1));
    const m = new THREE.Points(geo, mistMat); m.frustumCulled = false; g.add(m);
  }
  // บรรยากาศงาน: ลำไฟสปอตไลต์ ฝูงชน ร้านค้า และราวไฟ
  const beam = cyl(5.5, 0.5, 95, 40, true); beam.translate(0, 47.5, 0);
  const beamMat = color => new THREE.ShaderMaterial({
    uniforms: { time, color: { value: new THREE.Color(color) } }, transparent: true, depthWrite: false, side: THREE.FrontSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 n, eye, at; varying float up;
      void main() { up = position.y / 95.0; vec4 world = modelMatrix * vec4(position, 1.0); at = world.xyz;
        n = normalize(mat3(modelMatrix) * normal); eye = cameraPosition - world.xyz; gl_Position = projectionMatrix * viewMatrix * world; }`,
    // แกนกลางสว่าง ขอบฟุ้งหาย จางตามระยะ และมีฝุ่นควันลอยผ่านลำแสง
    fragmentShader: `uniform float time; uniform vec3 color; varying vec3 n, eye, at; varying float up; ${flowNoise}
      void main() {
        float core = pow(abs(dot(normalize(n), normalize(eye))) + 1e-4, 2.6);
        float haze = 0.55 + 0.65 * noise(at.xy * 0.09 + vec2(time * 0.25, -time * 0.1)) * noise(at.xy * 0.25 - time * 0.2) * 2.0;
        float reach = pow(max(1.0 - up, 0.0), 1.7) + 0.5 * exp(-up * 22.0);
        gl_FragColor = vec4(mix(color, vec3(1.0), 0.35 * exp(-up * 6.0)) * core * haze * reach * 0.5, 1.0);
      }`,
  });
  // คนโยกและกระโดดไม่พร้อมกัน จังหวะต่างกันตามจุดที่ยืน
  const cloth = new THREE.MeshStandardMaterial({ roughness: 0.9 });
  cloth.customProgramCacheKey = () => 'crowd';
  cloth.onBeforeCompile = shader => {
    shader.uniforms.time = time;
    shader.vertexShader = 'uniform float time;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        float phase = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9, 78.2))) * 43758.5) * 6.283;
        transformed.x += sin(time * 2.4 + phase) * 0.07 * position.y;
        transformed.y += max(0.0, sin(time * 5.2 + phase)) * step(4.2, phase) * 0.35;
      #endif`);
  };
  const part = (geo, x, y, tilt = 0) => { geo.rotateZ(tilt); geo.translate(x, y, 0); return geo; };
  const torso = part(new THREE.CapsuleGeometry(0.27, 0.5, 2, 7), 0, 1.22), leg = [-0.13, 0.13].map(x => part(new THREE.CapsuleGeometry(0.11, 0.7, 1, 4), x, 0.45)),
    skull = part(ball(0.17, 7, 5), 0, 1.86), arm = [-1, 1].map(s => part(new THREE.CapsuleGeometry(0.07, 0.62, 1, 4), s * 0.38, 1.85, -s * 0.22));
  const krathong = lit(0x3f7a3a);
  function grounds(g, land, kind) {
    if (kind === 'sea') return;
    if (!land) { // กระทงลอยน้ำ
      const spots = Array.from({ length: 70 }, () => { const a = rand(-1.3, 1.3), r = rand(48, 120); return [sin(a) * r, 0.15, cos(a) * r, rand(0, 6), 0, rand(0.7, 1.2)]; });
      many(g, petal, krathong, spots.flatMap(([x, y, z, , , k]) => Array.from({ length: 8 }, (_, i) => [x + sin(i * PI / 4) * 0.7 * k, y, z + cos(i * PI / 4) * 0.7 * k, i * PI / 4, 0.7, k])));
      many(g, ball(0.2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffc26a }), spots.map(([x, y, z]) => [x, y + 0.75, z]));
      return;
    }
    const wild = ['cliff', 'flowers', 'hillPalace', 'skywalk', 'spring', 'dino'].includes(kind);
    const lawn = add(new THREE.CircleGeometry(61.5, 72), lit(0x2c5226, { skin: 'leaves', roughness: 1 }), 0, 0.06, 0, g); lawn.rotation.x = -PI / 2;
    if (!wild) { const plaza = add(new THREE.CircleGeometry(40, 72), lit(0xa89a86, { skin: 'paving' }), 0, 0.14, 0, g); plaza.rotation.x = -PI / 2; }
    const walk = add(new THREE.RingGeometry(wild ? 41 : 43, 60.5, 72, 1, -PI / 2 - 1.3 + PI, 2.6), lit(0x8d8478, { skin: 'paving' }), 0, 0.1, 0, g); walk.rotation.x = -PI / 2; walk.rotation.z = PI;
    const gap = (x, z) => z > 0 && Math.abs(x) < 9;
    const hedge = Array.from({ length: 150 }, (_, i) => { const a = i / 150 * PI * 2; return [sin(a) * 41.6, 0.7, cos(a) * 41.6, a, 0, rand(0.9, 1.25)]; }).filter(([x, , z]) => !gap(x, z));
    clumps(g, hedge);
    const blossom = many(g, ball(0.2, 6, 5), lit(0xffffff), hedge.flatMap(([x, , z]) => Array.from({ length: 4 }, () => [x + rand(-0.9, 0.9), rand(1.2, 1.9), z + rand(-0.9, 0.9)])));
    for (let i = 0; i < blossom.count; i++) blossom.setColorAt(i, leafTint.set(pick([0xff5c8a, 0xffd23a, 0xffffff, 0xff8a3a])));
    trees(g, Array.from({ length: 30 }, (_, i) => { const a = 2.1 + i / 29 * 2.08, r = 46 + (i * 7) % 13; return [sin(a) * r, 0, cos(a) * r, rand(4, 7.5)]; }));
    many(g, cyl(0.1, 0.18, 6, 8), dark, Array.from({ length: 10 }, (_, i) => [(i < 5 ? -1 : 1) * 10, 3, 24 + (i % 5) * 9])); // เสาไฟสองข้างทางเข้า
    many(g, ball(0.45, 10, 8), warm, Array.from({ length: 10 }, (_, i) => [(i < 5 ? -1 : 1) * 10, 6.3, 24 + (i % 5) * 9]));
  }
  function festival(g, land) {
    const beams = g.userData.beams = [];
    [0x7fb4ff, 0xff8ad0, 0xffd27a, 0x8affc8].forEach((color, i) => {
      const light = beamMat(color);
      for (const s of [-1, 1]) { const b = add(beam, light, s * (16 + i * 11), 0, -34, g); add(cyl(0.9, 0.6, 1.4, 12), dark, b.position.x, 0.6, -34, g); b.userData = { side: s, lean: 0.1 + i * 0.13, phase: i * 0.8 }; beams.push(b); }
    });
    if (!land) return;
    const spots = Array.from({ length: lite ? 380 : 900 }, () => { const a = rand(-1.25, 1.25), r = rand(42, 60.5); return [sin(a) * r, 0, cos(a) * r, a + PI + rand(-0.5, 0.5), 0, rand(0.95, 1.2)]; });
    const c = new THREE.Color(), cheering = spots.filter((_, i) => i % 3 === 0);
    const paint = (mesh, run) => { for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, run(i)); };
    paint(many(g, torso, cloth, spots), () => c.setHSL(Math.random(), rand(0.05, 0.5), rand(0.06, 0.32)));
    for (const l of leg) paint(many(g, l, cloth, spots), i => c.setHSL(0.6, 0.25, 0.04 + (i % 5) * 0.02));
    paint(many(g, skull, cloth, spots), () => c.setHSL(0.06, 0.3, rand(0.02, 0.07))); // หันหลังให้เรา เห็นเป็นผม
    for (const l of arm) paint(many(g, l, cloth, cheering), () => c.setHSL(0.07, 0.4, rand(0.25, 0.45)));
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { // ร้านค้าหลังคาผ้าใบ
      const a = s * (1.35 + i * 0.17), x = sin(a) * 50, z = cos(a) * 50, tent = new THREE.Group();
      tent.position.set(x, 0, z); tent.rotation.y = a + PI; g.add(tent);
      for (const px of [-2.2, 2.2]) for (const pz of [-2.2, 2.2]) add(cyl(0.1, 0.1, 3.4, 5), wood, px, 1.7, pz, tent);
      add(faceted(cyl(0.1, 3.7, 1.9, 4)), lit([0xc8372e, 0xf0ede4, 0x2f6fb5, 0xe0a030][i]), 0, 4.3, 0, tent).rotation.y = PI / 4;
      add(box(4.2, 1.1, 1.2), wood, 0, 0.6, 2, tent); add(ball(0.32, 8, 8), warm, 0, 3, 0, tent);
    }
    const bulbs = [];
    ring(12, 41, (x, z, i) => {
      if (Math.abs(x) > 12 || z < 0) add(cyl(0.14, 0.18, 9, 6), wood, x, 4.5, z, g);
      const a = i / 12 * PI * 2; for (let k = 0; k < 14; k++) { const t = a + k / 14 * PI / 6; bulbs.push([sin(t) * 41, 9 - 2.2 * sin(k / 14 * PI), cos(t) * 41]); }
    });
    many(g, ball(0.2, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffcf86 }), bulbs);
  }

  // ซ้อนชั้นขึ้นไป [รัศมีบน, รัศมีล่าง, สูง, วัสดุ] seg=4 คือทรงสี่เหลี่ยม คืนค่าความสูงยอด
  function stack(g, m, layers, seg = 32, x = 0, y = 0, z = 0) {
    for (const [top, bottom, h, own] of layers) {
      add(seg <= 8 ? faceted(cyl(top, bottom, h, seg)) : cyl(top, bottom, h, seg), own ?? m, x, y + h / 2, z, g).rotation.y = seg === 4 ? PI / 4 : 0;
      y += h;
    }
    return y;
  }
  const ring = (n, r, run) => { for (let i = 0; i < n; i++) run(sin(i / n * PI * 2) * r, cos(i / n * PI * 2) * r, i); };
  // แท่งมนเชื่อมสองจุด ใช้ทำแขน ขา และค้ำยัน
  const UP = new THREE.Vector3(0, 1, 0);
  function limb(g, m, a, b, r) {
    const from = new THREE.Vector3(...a), way = new THREE.Vector3(...b).sub(from), l = add(new THREE.CapsuleGeometry(r, way.length(), 4, 12), m, 0, 0, 0, g);
    l.position.copy(from).addScaledVector(way, 0.5); l.quaternion.setFromUnitVectors(UP, way.normalize());
    return l;
  }
  const frondArt = document.createElement('canvas'); frondArt.width = 64; frondArt.height = 256;
  const fa = frondArt.getContext('2d'); fa.lineCap = 'round';
  for (let y = 6; y < 250; y += 5) for (const side of [-1, 1]) { const w = 30 * Math.sqrt(sin((y + 8) / 264 * PI)); fa.strokeStyle = `hsl(${rand(80, 110)},45%,${rand(35, 62)}%)`; fa.lineWidth = 3.2; fa.beginPath(); fa.moveTo(32, y + 5); fa.lineTo(32 + side * w, y - 8); fa.stroke(); }
  fa.strokeStyle = '#b8b070'; fa.lineWidth = 3; fa.beginPath(); fa.moveTo(32, 0); fa.lineTo(32, 256); fa.stroke();
  const frondMap = new THREE.CanvasTexture(frondArt); frondMap.colorSpace = THREE.SRGBColorSpace;
  const frondMat = mat(0x8fae6a, { map: frondMap, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.7, emissive: 0x050a04 });
  const frond = new THREE.PlaneGeometry(2.6, 7, 2, 10); frond.translate(0, 3.5, 0);
  { const p = frond.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / 7, x = p.getX(i); p.setXYZ(i, x, 2.6 * t - 4.6 * t * t - Math.abs(x) * 0.35, t * 6); } frond.computeVertexNormals(); }
  function palm(g, x, z, h = 12) { // มะพร้าว ลำต้นโค้ง ทางใบห้อย
    const lean = rand(-2.5, 2.5), curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, 0, z), new THREE.Vector3(x + lean * 0.2, h * 0.55, z), new THREE.Vector3(x + lean, h, z + 1));
    add(new THREE.TubeGeometry(curve, 14, 0.3, 7), wood, 0, 0, 0, g);
    many(g, frond, frondMat, Array.from({ length: 17 }, (_, i) => [x + lean, h, z + 1, i * 2.4, i < 6 ? -0.55 : rand(-0.1, 0.3), rand(0.8, 1.1)]));
    many(g, ball(0.4, 8, 6), wood, [0, 1, 2, 3].map(i => [x + lean + sin(i * 1.6) * 0.6, h - 0.5, z + 1 + cos(i * 1.6) * 0.6]));
  }
  const straw = lit(0xcfae6a), skinTone = lit(0x9a6440);
  function person(g, x, y, z, turn = 0, shirt = 0x2f6fb5, hat = true) {
    const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = turn; g.add(p);
    add(torso, lit(shirt), 0, 0, 0, p); add(skull, skinTone, 0, 0, 0, p); for (const l of leg) add(l, dark, 0, 0, 0, p);
    if (hat) add(new THREE.ConeGeometry(0.5, 0.34, 14), straw, 0, 2.08, 0, p);
  }
  // เรือพาย: ท้องเรือโค้ง หัวท้ายเชิด
  const hull = new THREE.PlaneGeometry(2, 2, 12, 28); hull.rotateX(-PI / 2);
  { const p = hull.attributes.position; for (let i = 0; i < p.count; i++) { const k = p.getX(i), t = p.getZ(i), w = 1.35 * (1 - Math.abs(t) ** 2.6) + 0.05; p.setXYZ(i, w * k, 0.95 + 1.5 * Math.abs(t) ** 3 - 1.25 * Math.sqrt(Math.max(0, 1 - k * k)) * (1 - t ** 4), t * 6.2); } hull.computeVertexNormals(); }
  const hullMat = lit(0x7a4a2a, { side: THREE.DoubleSide });
  function boat(g, x, z, turn = 0, cargo) {
    const b = new THREE.Group();
    b.position.set(x, 0, z); b.rotation.y = turn; g.add(b);
    add(hull, hullMat, 0, 0, 0, b);
    for (const at of [-3.4, -1.2, 1.4, 3.4]) add(box(2, 0.12, 0.5), plank, 0, 0.75, at, b);
    person(b, 0, 0.1, -3.6, 0, pick([0x2f6fb5, 0xb03a48, 0x3a7a4a, 0xd8c8a0]));
    limb(b, wood, [0.4, 1.6, -3.2], [1.7, -0.1, -5], 0.05);
    if (cargo) for (const [at, c] of [[-0.4, cargo], [1.4, 0x5aa040], [3, 0xffc23a]]) {
      add(cyl(0.9, 0.7, 0.35, 14), straw, 0, 0.9, at, b);
      many(b, ball(0.24, 8, 6), lit(c), Array.from({ length: 14 }, (_, i) => { const a = i * 2.4, r = 0.68 * Math.sqrt(i / 14); return [sin(a) * r, 1.12 + 0.3 * (1 - r), at + cos(a) * r]; }));
    } else {
      const roof = add(new THREE.CylinderGeometry(1.35, 1.35, 4, 16, 1, true, -PI / 2, PI), straw, 0, 1.4, 1, b); roof.rotation.x = -PI / 2; roof.material = awning;
      for (const s of [-1.3, 1.3]) for (const at of [-0.8, 2.8]) add(cyl(0.05, 0.05, 1.1, 5), wood, s, 1.1, at, b);
    }
    add(ball(0.22, 8, 8), warm, 0, 2.3, 3.2, b); add(cyl(0.04, 0.04, 1.5, 5), wood, 0, 1.6, 3.2, b);
  }
  const awning = lit(0xb08a4a, { side: THREE.DoubleSide });
  const pick = list => list[Math.random() * list.length | 0];
  // ป้ายไฟตัวหนังสือ
  function sign(text, color, bg, w = 1024, h = 256) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const d = c.getContext('2d'); if (bg) { d.fillStyle = bg; d.fillRect(0, 0, w, h); }
    d.fillStyle = color; d.textAlign = 'center'; d.textBaseline = 'middle'; d.font = `800 ${h * 0.62}px sans-serif`; d.fillText(text, w / 2, h / 2, w * 0.94);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return new THREE.MeshBasicMaterial({ map: t, transparent: !bg, side: THREE.DoubleSide });
  }
  // หินปูนตั้งกลางทะเล
  function karst(g, x, z, r, h, narrowFoot = false) {
    const profile = narrowFoot ? [0.45, 0.5, 0.75, 1, 1.05, 0.9, 0.6, 0] : [1.05, 1, 0.95, 1, 0.85, 0.7, 0.4, 0];
    const curve = new THREE.SplineCurve(profile.map((p, i) => new THREE.Vector2(p * r, i / 7 * h)));
    const geo = rough(new THREE.LatheGeometry(curve.getPoints(44), 72), r, 0.05);
    add(geo, rock, x, 0, z, g);
    trees(g, Array.from({ length: 12 }, (_, i) => { const a = i * 2.4, d = r * 0.62 * Math.sqrt(i / 12); return [x + sin(a) * d, h * (0.97 - 0.2 * d / r), z + cos(a) * d, r * rand(0.16, 0.3)]; }));
    clumps(g, Array.from({ length: 30 }, () => { const a = rand(0, 6.3), t = rand(0.45, 0.95), k = narrowFoot ? 1 : 0.95 - 0.35 * Math.max(0, t - 0.5); return [x + sin(a) * r * k, h * t, z + cos(a) * r * k, a, 0, r * rand(0.05, 0.14)]; }));
  }
  function hut(g, x, z, turn = 0, floor = 3) {
    const h = new THREE.Group();
    h.position.set(x, 0, z); h.rotation.y = turn; g.add(h);
    for (const a of [-3, 3]) for (const b of [-2.5, 2.5]) add(cyl(0.25, 0.25, floor + 1, 5), wood, a, floor / 2 - 0.5, b, h);
    add(box(9, 0.4, 9), plank, 0, floor, 0.8, h);
    add(box(6.5, 4, 5), plank, 0, floor + 2.2, 0, h);
    for (const s of [-1.9, 1.9]) { add(box(1.3, 1.9, 0.12), warm, s, floor + 2.5, 2.52, h); for (const [w2, h2] of [[1.6, 0.14], [0.12, 2.1]]) add(box(w2, h2, 0.2), wood, s, floor + 2.5, 2.6, h); add(box(1.7, 0.14, 0.3), wood, s, floor + 1.5, 2.6, h); }
    add(box(1.3, 2.8, 0.15), dark, 0, floor + 1.6, 2.52, h);
    many(h, box(0.12, 1.1, 0.12), wood, Array.from({ length: 13 }, (_, i) => [-4.2 + i * 0.7, floor + 0.7, 5.1]).filter(([x2]) => Math.abs(x2) > 0.8)); // ราวระเบียง
    for (const s of [-1, 1]) { add(box(3.5, 0.14, 0.18), wood, s * 2.7, floor + 1.3, 5.1, h); add(cyl(0.12, 0.12, 4, 6), wood, s * 4, floor + 2.2, 4.8, h); add(ball(0.26, 10, 8), warm, s * 3, floor + 3.5, 4.8, h); }
    person(h, 1.8, floor + 0.2, 4, 0, pick([0xb03a48, 0x2f6fb5, 0xd8c8a0]), false);
    gable(9, 3.4, 7, floor + 4.2, h);
  }
  function figure(g, m, x, y, z, s, swords = 0) {
    const f = new THREE.Group();
    f.position.set(x, y, z); f.scale.setScalar(s); g.add(f);
    const lathe = (points, z) => { const l = add(new THREE.LatheGeometry(points.map(p => new THREE.Vector2(...p)), 32), m, 0, 0, 0, f); l.scale.z = z; return l; };
    for (const k of [-1, 1]) { // ขา เท้า และโจงกระเบน
      limb(f, m, [k * 0.8, 0.7, 0], [k * 0.75, 3.2, 0.05], 0.42);
      add(ball(1, 14, 10), m, k * 0.85, 0.3, 0.45, f).scale.set(0.45, 0.3, 0.95);
      const thigh = limb(f, m, [k * 0.85, 3.2, 0.05], [k * 0.7, 5.2, 0], 0.92); thigh.scale.z = 0.95;
      for (let i = 0; i < 6; i++) limb(f, m, [k * (0.3 + i * 0.26), 2.6, 0.92 - i * 0.1], [k * (0.15 + i * 0.24), 5.6, 1.02 - i * 0.08], 0.07); // จีบผ้า
    }
    lathe([[0, 5], [1.5, 5.1], [1.42, 6], [1.3, 6.6], [1.42, 7.5], [1.78, 8.7], [1.74, 9.4], [1.2, 10], [0.62, 10.25], [0.52, 11.2]], 0.68);
    add(new THREE.TorusGeometry(1.42, 0.17, 8, 32), trim, 0, 5.9, 0, f).rotation.x = PI / 2; f.children.at(-1).scale.y = 0.72;
    add(box(0.5, 2.6, 0.14), trim, 0, 4.7, 1.12, f); // ชายผ้าหน้า
    const sash = add(new THREE.TorusGeometry(1.86, 0.2, 8, 40), trim, 0, 7.9, 0, f); sash.rotation.set(PI / 2, 0.62, 0); sash.scale.y = 0.7;
    add(new THREE.TorusGeometry(0.85, 0.12, 8, 28), trim, 0, 9.95, 0.1, f).rotation.x = PI / 2 - 0.25;
    // หัว: หน้า ผม หู จมูก คิ้ว ปาก
    add(ball(1), m, 0, 12, 0.05, f).scale.set(0.84, 1.08, 0.92);
    add(ball(1), dress(mat(0x3a2c18, { metalness: 0.6, roughness: 0.45, envMap: env, envMapIntensity: 0.4 }), 'leaves'), 0, 12.35, -0.16, f).scale.set(0.92, 0.92, 0.92);
    add(new THREE.ConeGeometry(0.17, 0.5, 6), m, 0, 11.95, 0.98, f); add(box(0.4, 0.07, 0.1), dark, 0, 11.45, 0.88, f);
    for (const k of [-1, 1]) { add(ball(1, 10, 8), m, k * 0.84, 11.95, 0.05, f).scale.set(0.12, 0.3, 0.2); add(box(0.3, 0.06, 0.1), dark, k * 0.32, 12.18, 0.9, f).rotation.z = -k * 0.12; }
    // แขน: ถือดาบปลายจรดดิน อีกข้างเท้าสะเอว
    const blade = (k, hand, tip) => { limb(f, trim, hand, tip, 0.13).scale.z = 0.4; const hilt = add(ball(0.32, 10, 8), trim, ...hand, f); hilt.scale.set(1.5, 0.4, 1); limb(f, m, hand, [hand[0] - (tip[0] - hand[0]) * 0.22, hand[1] - (tip[1] - hand[1]) * 0.22, hand[2] - (tip[2] - hand[2]) * 0.22], 0.14); };
    for (const k of [-1, 1]) {
      const armed = k > 0 ? swords > 0 : swords > 1, shoulder = [k * 1.62, 9.25, 0], elbow = armed ? [k * 2.35, 7.2, 0.1] : [k * 2.85, 7.35, -0.35], hand = armed ? [k * 2.3, 5.5, 1.1] : [k * 1.55, 6.1, 0.55];
      add(ball(0.62, 14, 10), m, ...shoulder, f); limb(f, m, shoulder, elbow, 0.44); limb(f, m, elbow, hand, 0.33); add(ball(0.38, 12, 8), m, ...hand, f);
      add(new THREE.TorusGeometry(0.46, 0.09, 6, 18), trim, k * 2.05, 8.1, 0.05, f).rotation.x = PI / 2;
      if (armed) blade(k, hand, swords > 1 ? [k * 4.4, k > 0 ? 9.8 : 8, 2.2] : [k * 2.7, 0.3, 1.9]);
    }
  }
  function towers(g, n, r0) { // ตึกเปิดไฟ
    ring(n, r0, (x, z, i) => {
      if (z > r0 * 0.35) return;
      const h = 22 + (i * 17) % 34, w = 6 + i % 3;
      add(box(w, h, w), windows[i % 3], x, h / 2, z, g);
      add(box(w * 0.5, 2, w * 0.5), windows[0], x, h + 1, z, g); add(cyl(0.08, 0.12, 5, 5), wood, x, h + 4, z, g);
      add(ball(0.35, 6, 6), new THREE.MeshBasicMaterial({ color: 0xff3020 }), x, h + 6.6, z, g);
    });
  }

  const kinds = {
    that(g, { color, wide = 1 }) { // พระธาตุทรงบัวเหลี่ยมแบบอีสาน
      const m = lit(color), w = r => r * wide;
      const top = stack(g, m, [[w(18), w(19), 2], [w(14), w(15), 3], [w(9), w(9.5), 13], [w(11), w(9.5), 1.5, trim], [w(7), w(8), 7], [w(8.5), w(7), 1.2, trim],
        [w(6.5), w(4), 6], [w(4), w(6.5), 6], [w(1.4), w(4), 14], [0.3, w(1.4), 10, trim]], 4);
      [[15, 5], [11, 19.5], [8.5, 27.7], [6.5, 33.7]].forEach(([r, y], i) => fringe(g, i % 2 ? trim : m, w(r), y, 11 - i, w(1.7), true));
      for (let side = 0; side < 4; side++) for (const k of [-1, 1]) for (const [r, y, h] of [[9.3, 5, 13], [7.6, 19.5, 7]]) { // เสาติดผนังและลายก้านขด
        const a = side * PI / 2, d = w(r) * 0.707; add(box(w(1.3), h, 0.7), m, sin(a) * d + cos(a) * k * d * 0.82, y + h / 2, cos(a) * d - sin(a) * k * d * 0.82, g).rotation.y = a;
      }
      for (let i = 0; i < 6; i++) add(cyl(w(1.8 - i * 0.25), w(2 - i * 0.25), 0.4, 20), trim, 0, 60 + i * 1.6, 0, g);
      for (const s of [-1, 1]) for (const z of [-1, 1]) { add(box(25 * wide, 2.4, 0.8), m, 0, 1.2, z * 21 * wide, g); add(box(0.8, 2.4, 42 * wide), m, s * 21 * wide, 1.2, 0, g); }
      fringe(g, m, w(29.7), 2.4, 16, 1.3, true);
      for (const [x, z, r] of [[0, 1, 0], [1, 0, PI / 2], [0, -1, PI], [-1, 0, -PI / 2]]) {
        fringe(g, trim, 1.6, 14.2, 7, 2.2, false, x * w(6.6), z * w(6.6), 0); const door = add(box(4, 8, 0.6), trim, x * w(6.6), 9, z * w(6.6), g); door.rotation.y = r;
      }
      for (const x of [-1, 1]) for (const z of [-1, 1]) stack(g, m, [[2, 2, 4], [0.1, 1.6, 7, trim]], 4, x * w(12), 2, z * w(12));
      return top;
    },
    nineTier(g) { // พระมหาธาตุแก่นนคร เก้าชั้น
      const body = lit(WHITE), roof = lit(0xa8402a);
      let y = stack(g, body, [[21, 22, 3]], 4);
      for (let i = 0; i < 9; i++) {
        const r = 17 - i * 1.55;
        y = stack(g, body, [[r, r, 3.6], [r * 0.86, r + 1.8, 1.8, i % 2 ? trim : roof]], 4, 0, y);
        fringe(g, trim, r + 1.7, y - 1.8, 14 - i, 1.5, true);
        for (let side = 0; side < 4; side++) for (const k of [-1, 1]) { const a = side * PI / 2, d = (r + 1.8) * 0.707; const horn = add(new THREE.TorusGeometry(1.1, 0.16, 5, 10, PI * 0.7), trim, sin(a) * d + cos(a) * k * d, y - 0.8, cos(a) * d - sin(a) * k * d, g); horn.rotation.y = a + PI / 4; }
        for (let side = 0; side < 4; side++)
          for (let k = -1; k <= 1; k++) {
            const a = side * PI / 2, d = r * 0.71 + 0.05, m = add(box(r * 0.2, 2, 0.2), warm, sin(a) * d + cos(a) * k * r * 0.4, y - 3.6, cos(a) * d - sin(a) * k * r * 0.4, g);
            m.rotation.y = a;
          }
      }
      return stack(g, trim, [[2, 3, 4], [0.2, 2, 12]], 16, 0, y);
    },
    chedi(g, { color, wide = 1, octagon, halls, ruin, lotus, tilt = 0, tip }) {
      const m = lit(color, color === GOLD ? { metalness: 0.4, roughness: 0.35 } : {}), top = tip ? lit(tip) : m;
      const c = new THREE.Group(); c.rotation.z = tilt; g.add(c);
      let y = stack(c, m, [[18 * wide, 19 * wide, 3], [15 * wide, 16 * wide, 3], [12.5 * wide, 13.5 * wide, 4]], octagon ? 8 : lotus ? 4 : 32);
      if (!ruin) { fringe(c, top, 15.4 * wide, 6, 40, 1.5); fringe(c, top, 12.6 * wide, 10, 34, 1.7, false, 0, 0, 0.5); add(new THREE.TorusGeometry(11.7 * wide, 0.5, 8, 48), top, 0, 10.6, 0, c).rotation.x = PI / 2; }
      if (lotus) { // ทรงพุ่มข้าวบิณฑ์
        y = stack(c, m, [[6.5, 8, 14], [7.5, 6.5, 2]], 4, 0, y);
        const bud = new THREE.LatheGeometry([[4, 0], [5.6, 3], [5.8, 6], [4.2, 11], [1.6, 17], [0.3, 25]].map(p => new THREE.Vector2(...p)), 24);
        add(bud, m, 0, y, 0, c); y += 25;
      } else {
        const bell = [[11.5, 0], [11, 3], [9.4, 7], [8.2, 12], [6.6, 16], [3.6, 18.5]].map(([r, h]) => new THREE.Vector2(r * wide, h));
        add(new THREE.LatheGeometry(bell, 40), m, 0, y, 0, c); y += 18.5;
        y = stack(c, top, [[4 * wide, 4 * wide, 3]], 4, 0, y);
        for (let i = 0; i < 9; i++) y = stack(c, top, [[(3 - i * 0.28) * wide, (3.3 - i * 0.28) * wide, 1.4]], 24, 0, y);
        y = stack(c, top, [[0.15, 0.7 * wide, 9]], 12, 0, y);
      }
      if (!ruin) {
        const niche = lit(color === GOLD ? GOLD : WHITE);
        for (let i = 0; i < 4; i++) { const a = i * PI / 2, p = new THREE.Group(); p.rotation.y = a; c.add(p); const d = 14.2 * wide;
          add(box(5, 8, 5), niche, 0, 7, d, p); add(box(2.2, 5, 0.3), dark, 0, 6, d + 2.5, p); for (const k of [-1, 1]) add(cyl(0.35, 0.4, 7, 10), top, k * 1.9, 6.5, d + 2.8, p);
          for (let j = 0; j < 3; j++) add(faceted(cyl(0.2, 3.9 - j, 2.6, 4)), top, 0, 12 + j * 1.7, d, p).rotation.y = PI / 4;
          add(cyl(0.03, 0.3, 3, 8), top, 0, 17.8, d, p); }
        if (!halls) ring(8, 27, (x, z, i) => { if (i % 2) { stack(g, m, [[2.6, 3, 1.4], [2, 2.2, 1.6]], 8, x, 0, z); add(new THREE.LatheGeometry([[1.8, 0], [1.6, 1.5], [1, 3.2], [0.5, 4], [0.05, 8]].map(p => new THREE.Vector2(...p)), 20), top, x, 3, z, g); } });
        many(g, box(0.5, 1.6, 0.5), niche, Array.from({ length: 96 }, (_, i) => { const a = i / 96 * PI * 2; return [sin(a) * 32, 0.9, cos(a) * 32, a]; }).filter(([x, , z]) => z < 0 || Math.abs(x) > 5));
        add(new THREE.TorusGeometry(32, 0.28, 6, 90, PI * 1.9), niche, 0, 1.9, 0, g).rotation.set(PI / 2, 0, PI / 2 + PI * 0.05);
      }
      if (ruin) many(g, box(1.2, 0.8, 0.9), m, Array.from({ length: 70 }, () => { const a = rand(0, 6.3), r = rand(20, 34); return [sin(a) * r, 0.3, cos(a) * r, rand(0, 6), rand(-0.3, 0.3), rand(0.6, 1.6)]; })); // อิฐหักรอบฐาน
      if (ruin) ring(14, 21, (x, z, i) => stack(g, m, [[1, 1.1, 4 + (i * 7) % 8]], 10, x, 0, z));
      if (halls) for (const s of [-1, 1]) temple(g, 11, 0xa32a20, WHITE, s * 38, 4, 0.7);
      if (color === GOLD) ring(4, 24, (x, z) => stack(g, trim, [[0.3, 0.3, 10], [0.2, 3, 2], [0.2, 2, 2], [0.1, 1, 3]], 8, x, 0, z));
      return y;
    },
    khmer(g, { towers: n, color = STONE, row }) { // ปรางค์ทรงฝักข้าวโพดกับระเบียงคด
      const m = lit(color);
      const prang = (x, z, s) => {
        const layers = [[8 * s, 8.6 * s, 4 * s], [6 * s, 6 * s, 11 * s], [7.2 * s, 6.4 * s, 1.4 * s]];
        for (let i = 0; i < 7; i++) { const r = 6.6 * Math.sqrt(1 - (i / 7.3) ** 2) * s; layers.push([r * 0.86, r, 3 * s], [r * 0.95, r * 0.95, 0.7 * s]); }
        layers.push([0.2, 1.6 * s, 4 * s]);
        for (let i = 0; i < 7; i++) { const r = 6.6 * Math.sqrt(1 - (i / 7.3) ** 2) * s; fringe(g, m, r * 0.97, (19.4 + i * 3.7) * s, 16, 2.3 * s, false, x, z, -0.1); }
        many(g, box(0.7 * s, 11 * s, 0.7 * s), m, Array.from({ length: 16 }, (_, i) => [x + sin((i + 0.5) * PI / 8) * 5.9 * s, 9.5 * s, z + cos((i + 0.5) * PI / 8) * 5.9 * s, (i + 0.5) * PI / 8]));
        fringe(g, m, 1.7 * s, 11.4 * s, 9, 3 * s, false, x, z + 6 * s, 0);
        for (let i = 0; i < 6; i++) add(box((6 - i * 0.3) * s, 0.7 * s, 1.2 * s), m, x, i * 0.7 * s, z + (13 - i) * s, g);
        const top = stack(g, m, layers, 8, x, 0, z);
        add(box(3 * s, 7 * s, 1), dark, x, 7.5 * s, z + 5.7 * s, g);
        add(ball(0.9 * s, 8, 8), warm, x, 6 * s, z + 6.6 * s, g);
        return top;
      };
      const top = prang(0, 0, 1.35);
      if (row) for (const s of [-1, 1]) prang(s * 17, 0, 1.1);
      else if (n > 1) for (const x of [-1, 1]) for (const z of [-1, 1]) prang(x * 15, z * 13, 0.75);
      for (const z of [-22, 22]) for (const s of [-1, 1]) { add(box(18, 4, 3), m, s * 15, 2, z, g); add(box(19, 1, 4), m, s * 15, 4.5, z, g); }
      for (const x of [-24, 24]) add(box(3, 4, 44), m, x, 2, 0, g);
      for (const s of [-1, 1]) add(box(2, 8, 4), m, s * 5, 4, 22, g);
      add(box(13, 2, 4), m, 0, 9, 22, g);
      fringe(g, m, 3, 10, 9, 3.4, false, 0, 22, 0);
      many(g, box(1, 2, 0.4), dark, Array.from({ length: 12 }, (_, i) => [(i < 6 ? -1 : 1) * (8 + (i % 6) * 2.8), 2.4, 23.5]));
      return top;
    },
    temple(g, { roof = 0xa32a20, wall = WHITE, big, spire, mondop }) {
      const s = big ? 1.35 : 1.1;
      temple(g, 20, roof, wall, 0, 0, s, true);
      if (!spire && !mondop) return 34 * s;
      return stack(g, mondop ? trim : lit(roof), [[8, 11, 4], [6, 8, 4], [4, 6, 4], [2, 4, 5], [0.2, 1.6, 16, trim]], mondop ? 4 : 16, 0, 26 * s);
    },
    buddha(g, { color = GOLD, size = 1.15, stack: tiers = 1, roof }) {
      const m = lit(color, { metalness: color === GOLD ? 0.4 : 0, roughness: 0.4 });
      let y = stack(g, lit(WHITE), [[20, 21, 3], [15, 17, 4], [16, 14, 2, trim]], 32);
      fringe(g, trim, 15.6, 5.2, 34, 3, false, 0, 0, 0.5); fringe(g, lit(WHITE), 20, 3, 44, 1.6);
      for (let i = 0; i < tiers; i++) { // หลายองค์ซ้อนเรียงเหมือนวัดผาซ่อนแก้ว
        const f = new THREE.Group(), s = size * (1 - i * 0.18);
        f.position.set(0, y - (tiers > 1 ? 2 : 0), i * 6.2 - (tiers > 1 ? 13 : 0)); f.scale.setScalar(s * (tiers > 1 ? 1.3 : 1)); g.add(f);
        add(ball(1), m, 0, 3, 1, f).scale.set(13, 3.4, 8);
        for (const k of [-1, 1]) {
          add(ball(1), m, k * 9, 3.4, 3, f).scale.set(5, 3, 5);
        }
        limb(f, m, [6, 18, 0], [8.2, 11.6, 0.4], 1.75); limb(f, m, [8.2, 11.6, 0.4], [8.4, 6.8, 6.4], 1.35); // ปางมารวิชัย พระหัตถ์ขวาพาดเข่า
        limb(f, m, [-6, 18, 0], [-8, 11.4, 0.6], 1.75); limb(f, m, [-8, 11.4, 0.6], [-1.2, 7.4, 6.4], 1.35);
        for (let j = 0; j < 4; j++) { limb(f, m, [7.6 + j * 0.62, 6.3, 7.3], [7.5 + j * 0.62, 3.4, 8.4], 0.3); limb(f, m, [-0.6, 7 + j * 0.05, 6 + j * 0.6], [2.6, 7, 6.1 + j * 0.6], 0.32); }
        const body = add(new THREE.LatheGeometry([[0, 4], [5.4, 4.2], [4.9, 7], [4.7, 9.5], [5.5, 13], [6.6, 16.4], [6.5, 18.3], [4.8, 19.9], [2.3, 20.8], [1.9, 22], [1.9, 23.4]].map(p => new THREE.Vector2(...p)), 40), m, 0, 0, 0, f); body.scale.z = 0.66;
        const cloak = limb(f, m, [-3.4, 19.4, 2.2], [-3, 9.6, 3.5], 0.95); cloak.scale.z = 0.35; // สังฆาฏิ
        add(ball(3.6), m, 0, 25, 0, f).scale.y = 1.2;
        add(ball(1.8), m, 0, 29.4, 0, f);
        add(cyl(0.1, 0.9, 5, 10), trim, 0, 32.5, 0, f);
        many(f, ball(0.42, 6, 5), m, Array.from({ length: 150 }, (_, j) => { const v = 1 - j / 150 * 0.9, a = j * 2.4, q = Math.sqrt(1 - v * v) * 3.65; return [sin(a) * q, 25 + v * 4.35, cos(a) * q]; }).filter(([, y, z]) => z < 1.6 || y > 27.4)); // เม็ดพระศก
        add(new THREE.ConeGeometry(0.5, 1.8, 6), m, 0, 24.9, 3.6, f);
        for (const k of [-1, 1]) { const lid = add(new THREE.TorusGeometry(0.75, 0.09, 6, 14, PI), dark, k * 1.35, 25.3, 3.28, f); lid.rotation.z = PI; lid.scale.y = 0.35; const brow = add(new THREE.TorusGeometry(0.95, 0.1, 6, 16, PI), m, k * 1.35, 26, 3.3, f); brow.scale.y = 0.5; add(ball(1), m, k * 3.55, 24.2, 0, f).scale.set(0.4, 2.1, 0.8); add(ball(1), m, k * 2, 6.2, 7.4, f).scale.set(3, 0.8, 1.6); }
        const smile = add(new THREE.TorusGeometry(0.75, 0.1, 6, 14, PI), dark, 0, 23.5, 3.12, f); smile.rotation.z = PI; smile.scale.y = 0.35;
        const hem = add(new THREE.TorusGeometry(6.1, 0.26, 8, 44), m, 0, 14.4, 0, f); hem.rotation.set(PI / 2, 0.62, 0); hem.scale.y = 0.7; // ชายจีวร
      }
      if (roof) { for (const s of [-19, 19]) for (const z of [-14, 14]) add(cyl(1, 1.1, 44, 10), trim, s, 22, z, g); gable(48, 16, 36, 44, g); return 62; }
      return y + 35 * size;
    },
    statue(g, { color = BRONZE, figures = 1, swords = 0, gate }) {
      const m = lit(color, { metalness: 0.5, roughness: 0.4 }), base = lit(WHITE);
      const y = stack(g, base, [[17, 18, 2], [12, 13, 2], [7.5, 9, 14], [9, 8, 1.2, trim]], 4);
      fringe(g, trim, 9, 18, 8, 1.3, true); add(box(7, 4, 0.4), trim, 0, 11, 6.2, g);
      for (let i = 0; i < 5; i++) add(box(10 - i, 0.6, 1.4), base, 0, 0.3 + i * 0.6, 15 - i * 1.4, g);
      if (figures > 1) for (let i = 0; i < figures; i++) figure(g, m, (i - (figures - 1) / 2) * 3.4, y, i % 2 ? 1.5 : -1.5, 1.35, swords);
      else figure(g, m, 0, y, 0, 2.5, swords);
      ring(12, 21, (x, z) => { stack(g, base, [[0.5, 0.6, 3]], 8, x, 0, z); add(ball(0.7, 8, 8), warm, x, 3.6, z, g); });
      if (gate) { // ประตูเมืองเก่าด้านหลัง
        const brick = lit(0x9a5a3e);
        for (const s of [-1, 1]) { add(box(26, 12, 5), brick, s * 22, 6, -26, g); for (let i = 0; i < 6; i++) add(box(2.4, 2.4, 5), brick, s * (11 + i * 4.4), 13, -26, g); }
        add(box(20, 4, 6), brick, 0, 14, -26, g);
        gable(22, 7, 9, 16, g.children.at(-1));
        g.children.at(-1).children.forEach(c => c.position.y -= 14);
      }
      return y + 36;
    },
    naga(g, { heads, color = GOLD }) { // พญานาคริมโขง
      const m = lit(color, { metalness: 0.5, roughness: 0.34, envMap: env, envMapIntensity: 0.6, skin: 'scales' });
      const y = stack(g, lit(WHITE), [[18, 19, 2], [14, 15, 4], [15, 14, 1, trim]], 8);
      const path = [];
      for (let i = 0; i <= 60; i++) { const t = i / 60, a = t * PI * 5, r = 10 * (1 - t * 0.75); path.push(new THREE.Vector3(sin(a) * r, y + 2 + t * 14, cos(a) * r)); }
      path.push(new THREE.Vector3(0, y + 20, -5), new THREE.Vector3(0, y + 27, -4), new THREE.Vector3(0, y + 33, 1));
      if (heads > 1) add(ball(1), lit(0x1f5a48, { skin: 'scales' }), 0, y + 38, -0.6, g).scale.set(9.5, 11, 1.3); // แผ่นพังพาน
      const spine = new THREE.CatmullRomCurve3(path);
      add(new THREE.TubeGeometry(spine, 400, 2.7, 18), m, 0, 0, 0, g);
      many(g, petal, trim, Array.from({ length: 110 }, (_, i) => { const q = spine.getPoint(i / 110 * 0.93), out = Math.hypot(q.x, q.z) || 1; return [q.x + q.x / out * 1.6, q.y + 1.9, q.z + q.z / out * 1.6, Math.atan2(q.x, q.z), 0.5, 2]; })); // ครีบหลัง
      fringe(g, trim, 14.6, 6.8, 40, 1.8);
      for (let i = 0; i < heads; i++) {
        const lean = (i - (heads - 1) / 2) * 0.36, h = 13 - Math.abs(lean) * 5, x = sin(lean) * h, hy = y + 31 + cos(lean) * h;
        const neck = add(cyl(1, 1.6, h, 10), m, x / 2, y + 31 + cos(lean) * h / 2, 1, g); neck.rotation.z = -lean;
        const head = new THREE.Group();
        head.position.set(x, hy, 2); head.rotation.z = -lean * 0.8; head.scale.setScalar(heads > 1 ? 1.3 : 2); g.add(head);
        add(ball(2), m, 0, 0, 0, head).scale.set(1, 0.95, 1.2);
        add(ball(1.4), m, 0, 0.3, 2.6, head).scale.set(0.95, 0.6, 1.5);
        const jaw = add(ball(1.2), m, 0, -1.2, 2.2, head); jaw.scale.set(0.9, 0.35, 1.5); jaw.rotation.x = 0.35;
        add(box(0.35, 0.12, 2.4), lit(0xc02020), 0, -0.7, 3.2, head);
        for (const e of [-1, 1]) {
          add(ball(0.42, 10, 8), warm, e * 1.35, 0.9, 1.5, head); add(new THREE.ConeGeometry(0.14, 0.8, 5), lit(WHITE), e * 0.7, -0.5, 4, head).rotation.x = PI;
          add(new THREE.TorusGeometry(1.5, 0.16, 5, 12, PI * 0.8), trim, e * 1.5, 1.4, -0.6, head).rotation.y = e * 0.9;
        }
        many(head, petal, trim, Array.from({ length: 6 }, (_, j) => [0, 1.6, 1 - j * 0.6, 0, -0.35, 1.8 + sin(j / 5 * PI) * 2.2])); // หงอน
      }
      return y + 50;
    },
    glassTower(g) { // หอแก้วมุกดาหาร
      const m = lit(WHITE);
      let y = stack(g, m, [[17, 18, 6], [18.5, 18.5, 1.2, trim], [13, 14, 6], [3.6, 5, 44], [9, 4, 4], [10, 10, 1, trim], [9, 9, 5, warm], [10, 10, 1, trim], [3, 9, 3]], 32);
      many(g, box(0.5, 44, 0.5), m, Array.from({ length: 12 }, (_, i) => [sin(i * PI / 6) * 4.5, 35, cos(i * PI / 6) * 4.5, i * PI / 6]));
      many(g, box(1.6, 4, 0.3), warm, Array.from({ length: 28 }, (_, i) => [sin(i * PI / 14) * 17.8, 3, cos(i * PI / 14) * 17.8, i * PI / 14]));
      many(g, box(0.25, 5, 0.3), dark, Array.from({ length: 32 }, (_, i) => [sin(i * PI / 16) * 9.05, 64.6, cos(i * PI / 16) * 9.05, i * PI / 16]));
      fringe(g, trim, 18.3, 7, 40, 1.6); fringe(g, trim, 10, 61.8, 30, 1.2);
      add(ball(5.5), mat(0xbfe6ff, { emissive: 0x3a6a88, metalness: 0.4, roughness: 0.1 }), 0, y + 5, 0, g);
      return stack(g, trim, [[0.1, 0.8, 8]], 8, 0, y + 10);
    },
    stadium(g) { // ช้าง อารีนา
      const blue = lit(0x1c3f9a), led = new THREE.MeshBasicMaterial({ color: 0x4f8cff });
      const oval = (geo, m, y) => { const o = add(geo, m, 0, y, 0, g); o.scale.x = 1.25; return o; };
      oval(cyl(20, 20, 0.6, 48), new THREE.MeshBasicMaterial({ color: 0x2f8a3c }), 0.6);
      for (let i = 0; i < 5; i++) oval(new THREE.TorusGeometry(22 + i * 2.8, 1.6, 6, 64), i % 2 ? lit(0x2a55c8) : blue, 2 + i * 3).rotation.x = PI / 2;
      g.children.slice(-5).forEach(o => o.scale.set(1.25, 1, 1));
      oval(cyl(36, 34, 5, 64, true), led, 14).material.side = THREE.DoubleSide;
      oval(new THREE.TorusGeometry(33, 1.4, 6, 64), lit(WHITE), 21).rotation.x = PI / 2;
      g.children.at(-1).scale.set(1.25, 1, 1);
      const around = (n, r, y, run) => Array.from({ length: n }, (_, i) => { const a = i / n * PI * 2; return [sin(a) * r * 1.25, y, cos(a) * r, Math.atan2(sin(a) / 1.25, cos(a))]; });
      many(g, box(0.5, 20, 1.6), lit(WHITE), around(64, 36.5, 10)); // ครีบโครงสร้างรอบสนาม
      many(g, box(2.2, 4.4, 0.4), windows[1], around(64, 35.2, 5)); many(g, box(0.22, 0.3, 9), lit(0xc8ced8), around(64, 31, 21.6)); // โครงหลังคา
      const roofing = oval(new THREE.RingGeometry(25, 35, 72), new THREE.MeshStandardMaterial({ color: 0xe8edf5, transparent: true, opacity: 0.75, side: THREE.DoubleSide }), 21.2); roofing.scale.set(1.25, 1, 1); roofing.rotation.x = -PI / 2;
      const fans = many(g, ball(0.28, 6, 5), lit(0xffffff), Array.from({ length: 1500 }, (_, i) => { const a = rand(0, 6.3), row = i % 10; return [sin(a) * (22.5 + row * 1.25) * 1.25, 3.8 + row * 1.35, cos(a) * (22.5 + row * 1.25)]; }));
      for (let i = 0; i < fans.count; i++) fans.setColorAt(i, leafTint.set(pick([0x2f5fd0, 0x2f5fd0, 0xffffff, 0xc03030, 0xd8a070])));
      add(box(26, 4.6, 0.5), sign('CHANG ARENA', '#ffffff', '#12307c', 1024, 180), 0, 14, 37.4, g);
      many(g, box(0.12, 0.12, 8), lit(0xc8ced8), around(64, 31, 23.4)); many(g, cyl(0.06, 0.06, 2, 5), lit(0xc8ced8), around(128, 31, 22.4)); // โครงถัก
      for (let i = -4; i <= 4; i += 2) add(box(2.6, 0.1, 30), new THREE.MeshBasicMaterial({ color: 0x3ca04a }), i * 4.4, 0.95, 0, g);
      many(g, box(2.4, 1.2, 0.3), warm, around(36, 25.4, 20.2));
      for (const x of [-1, 1]) for (const z of [-1, 1]) { stack(g, lit(WHITE), [[0.6, 1, 38]], 8, x * 38, 0, z * 26); add(box(8, 5, 1), warm, x * 37, 39, z * 25, g).lookAt(0, 3, 0); }
      return 42;
    },
    toad(g) { // พญาคันคาก
      const m = lit(0xa88a3e, { skin: 'leaves' }), belly = lit(0xe7d9a0);
      add(ball(1), m, 0, 17, 0, g).scale.set(14, 17, 13);
      add(ball(1), belly, 0, 15, 3.5, g).scale.set(11, 14, 11);
      add(ball(1), m, 0, 36, 2, g).scale.set(12, 8, 11);
      add(box(17, 0.7, 1), dark, 0, 34, 12.4, g);
      for (const s of [-1, 1]) {
        add(ball(3.6), m, s * 6.5, 43, 4, g); add(ball(2.2), warm, s * 6.8, 43.6, 6.2, g); add(ball(1.1), dark, s * 7, 43.8, 8, g);
        add(ball(1), m, s * 14, 7, 4, g).scale.set(6, 8, 9);
        add(new THREE.CapsuleGeometry(2, 13, 6, 10), m, s * 11, 14, 10, g).rotation.z = s * 0.25;
        add(ball(1), m, s * 13, 1.5, 14, g).scale.set(4.5, 1.5, 6);
      }
      many(g, ball(0.7, 8, 6), m, Array.from({ length: 150 }, (_, i) => { const v = 1 - i / 75, a = i * 2.4, q = Math.sqrt(Math.max(0, 1 - v * v)); return [sin(a) * q * 14, 17 + v * 17, cos(a) * q * 13, 0, 0, rand(0.6, 1.5)]; }).filter(([, y, z]) => z < 7 || y > 30)); // ปุ่มหนังคางคก
      stack(g, lit(WHITE), [[21, 22, 1.2]], 32); fringe(g, trim, 21, 1.2, 50, 1.5);
      for (const s of [-1, 1]) for (let k = -1; k <= 1; k++) add(new THREE.CapsuleGeometry(0.8, 4, 4, 8), m, s * 13 + k * 2.6, 1.6, 19, g).rotation.x = PI / 2;
      for (let i = 0; i < 26; i++) add(ball(0.9, 8, 6), trim, sin(i * 2.4) * 11, 22 + (i * 5) % 14, -8 - cos(i) * 2, g);
      return 48;
    },
    dino(g) { // ภูกุ้มข้าว: ซอโรพอด
      const m = lit(0x7f8a5a, { skin: 'scales' });
      const line = [[-34, 6, 0], [-22, 13, -2], [-9, 19, 0], [3, 20, 0], [12, 25, 1], [18, 38, 2], [22, 48, 3], [28, 50, 4]].map(p => new THREE.Vector3(...p));
      const curve = new THREE.CatmullRomCurve3(line), width = t => 0.5 + 8 * Math.exp(-(((t - 0.42) / 0.16) ** 2)) + 1.7 * sin(t * PI);
      many(g, ball(1, 20, 14), m, Array.from({ length: 220 }, (_, i) => { const p = curve.getPoint(i / 219); return [p.x, p.y, p.z, 0, 0, width(i / 219)]; }));
      many(g, petal, lit(0x4a5a34), Array.from({ length: 60 }, (_, i) => { const t = i / 60, p = curve.getPoint(t); return [p.x, p.y + width(t) * 0.95, p.z, PI / 2, 0, 1.6]; }));
      for (const x of [-10, 4]) for (const s of [-1, 1]) for (let k = -1; k <= 1; k++) add(ball(1, 8, 6), m, x + 2, 0.7, s * 5 + k * 1.3, g);
      ring(16, 25, (x, z) => tree(g, x, 0, z, rand(2.5, 4)));
      add(box(4.5, 0.25, 0.3), dark, 32, 49.4, 5.9, g);
      add(ball(1), m, 30, 50, 4, g).scale.set(4, 2.2, 2.4);
      for (const s of [-1, 1]) { add(ball(0.5, 8, 8), warm, 30.5, 51.4, 4 + s * 2, g); for (const x of [-10, 4]) add(cyl(2.8, 2.3, 17, 12), m, x, 8, s * 5, g); }
      return 54;
    },
    cliff(g, { color = 0x8a7260, flat, edge, cave, fall, wide, palms }) {
      const m = lit(color, { skin: 'strata' }), seeds = edge ? [[-16, 0, 20, 30], [4, -4, 22, 36], [22, -8, 13, 44]] : flat ? [[-14, -6, 20, 34], [12, -8, 22, 36], [0, 6, 16, 26]] : [[-20, -8, 18, 36], [0, -10, 20, 54], [20, -8, 18, 42]];
      for (const [x, z, r, h] of seeds) {
        const geo = rough(new THREE.CylinderGeometry(r * 0.86, r, h, 90, 36), r + x, 0.045);
        add(geo, m, x, h / 2, z, g);
        trees(g, Array.from({ length: 24 }, (_, k) => { const a = k * 2.4, d = r * 0.8 * Math.sqrt(k / 24); return [x + sin(a) * d, h - 0.3, z + cos(a) * d, rand(2.2, 4.8)]; }));
        clumps(g, Array.from({ length: 26 }, () => { const a = rand(-1.5, 1.5); return [x + sin(a) * r, rand(1, h * 0.92), z + cos(a) * r, a, 0, rand(0.5, 1.5)]; })); // ไม้เลื้อยตามซอกหิน
      }
      if (edge) { add(box(20, 1.2, 6), m, 30, 44, -4, g); add(cyl(0.12, 0.12, 14, 6), lit(WHITE), 22, 52, -4, g); }
      if (cave) { add(ball(1), dark, 0, 14, 7, g).scale.set(9, 12, 6); add(ball(1.4), warm, 0, 5, 14, g); for (let i = 0; i < 24; i++) add(box(5, 0.5, 1.2), lit(WHITE), 0, i * 0.35, 26 - i * 0.7, g); }
      if (fall) {
        const pool = mat(0x18323c, { roughness: 0.12, metalness: 0.3, envMap: env, envMapIntensity: 0.5 });
        for (const x of wide ? [-19, 0, 19] : [0]) for (let k = 0; k < 3; k++) {
          const out = flat ? 9 : 0; // ผาเตี้ยมีก้อนหน้ายื่นออกมา
          cascade(g, 17 + k * 2, 14, x, (flat ? 20 : 31) - k * (flat ? 7 : 11.5), 14 + out + k * 2.6); cascade(g, 11, 13, x + 3, (flat ? 20 : 31) - k * (flat ? 7 : 11.5), 14.6 + out + k * 2.6);
          if (k && !flat) add(rough(ball(1, 40, 16), k, 0.05), m, x, 25 - (k - 1) * 11.5, 9 + k * 2.6, g).scale.set(11, 1.6, 7); // ชะง่อนหิน
        }
        add(cyl(20, 20, 0.4, 32), pool, 0, 0.4, 22, g); mist(g, wide ? 48 : 20, 2, flat ? 28 : 22); many(g, rough(ball(1.4, 14, 10), 2, 0.08), m, Array.from({ length: 34 }, () => [rand(-24, 24), 0.4, rand(17, 38), rand(0, 6), 0, rand(0.6, 1.9)]));
      }
      if (palms) ring(10, 26, (x, z) => palm(g, x, z, 14));
      return Math.max(...seeds.map(s => s[3])) + 6;
    },
    flowers(g, { color }) { // ทุ่งดอกไม้บนเนิน
      add(ball(1), leafy, 0, -6, -4, g).scale.set(56, 22, 44);
      const at = (x, z) => -6 + 22 * Math.sqrt(Math.max(0, 1 - (x / 56) ** 2 - ((z + 4) / 44) ** 2)), spots = Array.from({ length: 1500 }, () => { const a = rand(0, 6.3), r = Math.sqrt(Math.random()) * 0.84, x = sin(a) * r * 56, z = cos(a) * r * 44 - 4; return [x, at(x, z), z, rand(0, 6), rand(-0.12, 0.12), rand(0.7, 1.25)]; });
      const bloom = new THREE.LatheGeometry([[0.16, 0], [0.5, 0.3], [0.42, 0.7], [0.62, 1], [0.5, 1.4], [0.66, 1.7], [0.42, 2.2], [0.05, 2.7]].map(p => new THREE.Vector2(...p)), 9); bloom.translate(0, 1.3, 0);
      const heads = many(g, bloom, lit(0xffffff), spots); for (let i = 0; i < heads.count; i++) heads.setColorAt(i, leafTint.set(color).offsetHSL(rand(-0.03, 0.03), 0, rand(-0.12, 0.12)));
      many(g, cyl(0.07, 0.09, 1.5, 5), lit(0x4a8a3a), spots.map(([x, y, z, a, b, k]) => [x, y + 0.7 * k, z, a, b, k]));
      const blade = new THREE.PlaneGeometry(0.5, 2.4, 1, 4); blade.translate(0, 1.2, 0); { const p = blade.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / 2.4; p.setX(i, p.getX(i) * sin((t * 0.85 + 0.12) * PI)); p.setZ(i, t * t * 0.9); } blade.computeVertexNormals(); }
      many(g, blade, lit(0x3f7a34, { side: THREE.DoubleSide }), spots.flatMap(([x, y, z, a, , k]) => [0, 1, 2].map(i => [x, y - 0.1, z, a + i * 2.1, 0.25, k])));
      trees(g, Array.from({ length: 14 }, () => { const x = rand(-40, 40), z = rand(-34, -14); return [x, at(x, z), z, rand(2.5, 4.5)]; }));
      many(g, rough(ball(1, 14, 10), 2, 0.09), rock, Array.from({ length: 26 }, () => { const x = rand(-40, 40), z = rand(-24, 24); return [x, at(x, z), z, rand(0, 6), 0, rand(0.6, 1.8)]; }));
      for (const [x, h] of [[-16, 13], [-9, 20], [13, 16]]) karst(g, x, -12, 5, h + 14);
      return 40;
    },
    sea(g, { color, karsts = 0, nail, hills, huts, city, cape, cave }) {
      const beach = color ? lit(color) : sand;
      add(ball(1), beach, 0, -3, 6, g).scale.set(46, 6, 24);
      const foam = add(new THREE.RingGeometry(0.985, 1.03, 90), new THREE.MeshBasicMaterial({ color: 0xbfd4e0, transparent: true, opacity: 0.35, depthWrite: false }), 0, 0.12, 6, g); foam.rotation.x = -PI / 2; foam.scale.set(40, 21, 1);
      const sandAt = (x, z) => -3 + 6 * Math.sqrt(Math.max(0, 1 - (x / 46) ** 2 - ((z - 6) / 24) ** 2));
      for (let i = 0; i < 9; i++) { // ร่มกับเก้าอี้ผ้าใบ
        const x = -28 + i * 7, z = 15 - Math.abs(i - 4) * 0.9, y = sandAt(x, z);
        add(cyl(0.07, 0.07, 3.4, 6), wood, x, y + 1.7, z, g); add(faceted(cyl(0.05, 2, 0.9, 10)), lit(pick([0xd83a4a, 0xf0ede4, 0x2f7fc0, 0xffb530])), x, y + 3.5, z, g);
        for (const k of [-1, 1]) { const bed = add(box(0.8, 0.12, 2.2), lit(0xf0ede4), x + k * 0.9, y + 0.55, z + 0.4, g); bed.rotation.x = 0.22; }
      }
      for (let i = 0; i < 26; i++) { const x = rand(-34, 34), z = rand(2, 19); person(g, x, sandAt(x, z), z, rand(0, 6), pick([0xd83a4a, 0xffffff, 0x2f7fc0, 0xffb530, 0x3a9a6a]), false); }
      for (const [x, z] of [[-30, 6], [-22, 14], [-12, 2], [14, 4], [25, 13], [33, 4]]) palm(g, x, z, rand(10, 15));
      for (const [x, z, t] of [[-18, 34, 0.5], [16, 38, -0.7], [44, 30, 1.2], [-46, 30, 1.9]]) boat(g, x, z, t);
      if (nail) { karst(g, 0, -4, 8, 46, true); karst(g, -46, -30, 20, 44); karst(g, 48, -34, 22, 38); return 48; }
      if (hills || cape) for (const [x, z, r, h] of [[-26, -30, 34, 30], [20, -36, 42, 40]]) hill(g, x, -2, z, r, h, 22);
      if (cape) { add(ball(1), rock, 0, 0, -6, g).scale.set(14, 16, 20); stack(g, lit(WHITE), [[3, 4, 14], [3.6, 3.6, 1, trim], [2, 2, 4, warm], [0.1, 2.6, 4, trim]], 16, 0, 14, -8); }
      for (let i = 0; i < karsts; i++) karst(g, [0, -40, 40][i], [-16, -30, -26][i], [13, 11, 15][i], [44, 34, 38][i]);
      if (cave) { const c = add(ball(1), dark, 0, 2, -3.5, g); c.scale.set(6, 8, 3); add(ball(2), new THREE.MeshBasicMaterial({ color: 0x38d6a0 }), 0, 1.5, -1, g); }
      if (huts) for (const x of [-34, 0, 34]) hut(g, x, 20, 0, 3);
      if (city) { const c = new THREE.Group(); c.position.z = -24; g.add(c); towers(c, 16, 42); hill(g, 0, -2, -30, 34, 15, 14); add(new THREE.PlaneGeometry(34, 8), sign('PATTAYA', '#ffffff'), 0, 17, -17, g); return 56; }
      return cape ? 38 : karsts ? 46 : hills ? 42 : 24;
    },
    lotus(g, { pavilion, huts }) { // บึงบัว
      const pads = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.8, 1.8, 0.15, 10), leafy, 420), buds = new THREE.InstancedMesh(lotusCup, lit(0xf76aa6, { side: THREE.DoubleSide }), 420), at = new THREE.Matrix4();
      for (let i = 0; i < 420; i++) { const a = rand(0, 6.3), r = 22 + Math.sqrt(Math.random()) * 62, x = sin(a) * r, z = cos(a) * r, size = rand(0.6, 1.15); pads.setMatrixAt(i, at.makeScale(size * 1.2, 1, size * 1.2).setPosition(x + 1.2, 0.2, z)); buds.setMatrixAt(i, at.makeScale(size, size * rand(0.7, 1.2), size).setPosition(x, 1.2 * size + 0.2, z)); }
      g.add(pads, buds);
      for (const [x, z, t] of [[-30, 26, 0.6], [26, 30, -0.4], [40, -6, 1.4]]) boat(g, x, z, t, 0xf76aa6);
      add(cyl(17, 18, 2, 32), leafy, 0, 1, 0, g);
      if (huts) { for (const x of [-12, 0, 12]) hut(g, x, x ? -4 : 6, 0, 4); return 18; }
      const top = stack(g, lit(WHITE), [[12, 13, 2], [9, 9, 0.6]], 8, 0, 2);
      ring(8, 8, (x, z) => add(cyl(0.4, 0.4, 10, 8), lit(WHITE), x, top + 5, z, g));
      return stack(g, lit(pavilion ? 0x2f7a4a : 0xa32a20), [[7, 13, 4], [4, 9, 4], [1.6, 5, 4], [0.1, 1, 9, trim]], 8, 0, top + 10);
    },
    lake(g) { // ปางอุ๋ง: ทิวสนริมทะเลสาบหมอก
      add(cyl(60, 62, 2, 48), leafy, 0, 0.4, -40, g);
      for (const [x, r, h] of [[-50, 44, 32], [10, 56, 42], [62, 40, 28]]) hill(g, x, -2, -92, r, h, 26);
      const pines = Array.from({ length: 64 }, () => [rand(-56, 56), rand(-38, -11), rand(18, 31)]); // สนสามใบ
      many(g, cyl(0.008, 0.018, 1, 7), wood, pines.map(([x, z, h]) => [x, h / 2, z, 0, 0, h]));
      clumps(g, pines.flatMap(([x, z, h]) => Array.from({ length: 13 }, (_, k) => { const t = k / 12, a = k * 2.4, r = (1 - t) * h * 0.13; return [x + sin(a) * r, h * (0.4 + t * 0.6), z + cos(a) * r, a, 0, h * (0.1 - t * 0.055)]; })));
      for (const [x, z, c] of [[-30, -8, 0xd8743a], [-20, -6, 0x3a7fc0], [24, -7, 0xe0b040], [35, -9, 0x4a9a5a]]) { add(faceted(cyl(0.05, 2.6, 2.6, 4)), lit(c), x, 2.6, z, g).rotation.y = PI / 4; add(ball(0.3, 8, 6), warm, x, 1.9, z + 2.4, g); } // เต็นท์
      mist(g, 120, 0.5, 2, 130);
      for (const [x, z] of [[-14, 26], [12, 32]]) { for (let k = 0; k < 9; k++) limb(g, straw, [x - 5, 0.35, z - 2 + k * 0.5], [x + 5, 0.35, z - 2 + k * 0.5], 0.25); person(g, x - 3, 0.6, z, 0.4); person(g, x + 1.5, 0.6, z, -0.3, 0xb03a48); add(ball(0.35, 8, 8), warm, x + 4, 1.8, z, g); limb(g, wood, [x + 4, 0.5, z], [x + 4, 1.6, z], 0.05); }
      return 48;
    },
    dam(g, { tall, karsts }) {
      const m = lit(0xb9b6ac), h = tall ? 44 : 24;
      const wall = add(cyl(6, 14, h, 4), m, 0, h / 2, -6, g); wall.rotation.y = PI / 4; wall.scale.set(1, 1, 1);
      const bar = new THREE.Shape([[-14, 0], [6, 0], [3, h], [-3, h]].map(p => new THREE.Vector2(...p)));
      const body = add(new THREE.ExtrudeGeometry(bar, { depth: 130, bevelEnabled: false }), m, -65, 0, -6, g); body.rotation.y = PI / 2;
      for (let i = -4; i <= 4; i++) { add(box(2.4, h + 7, 5), lit(WHITE), i * 9, (h + 7) / 2, -3, g); if (i < 4) { for (const z of [6, 6.8]) cascade(g, 6.4, h * 1.05, i * 9 + 4.5, h * 0.42, z, -0.3); } }
      add(box(130, 1.4, 7), lit(WHITE), 0, h + 7, -4, g); mist(g, 76, 1, 14, 90);
      for (let i = -14; i <= 14; i++) add(ball(0.6, 6, 6), warm, i * 4.5, h + 9, -1, g);
      for (const s of [-1, 1]) hill(g, s * 78, -2, -14, 32, h + 18, 34);
      if (karsts) for (const [x, z] of [[-34, 34], [36, 28], [52, 44]]) karst(g, x, z, 7, 24);
      return h + 10;
    },
    bridge(g) { // สะพานข้ามแม่น้ำแคว
      const steel = lit(0x3a3f47), pier = lit(0xa39c8c);
      add(box(190, 1.2, 6), steel, 0, 14, 0, g);
      for (let i = -4; i <= 4; i++) stack(g, pier, [[3, 4, 13.5]], 4, i * 20, 0, 0);
      for (let i = -4; i < 4; i++) for (const z of [-3, 3]) {
        const boxy = i === -1 || i === 0; // สองช่วงกลางเป็นทรงเหลี่ยม
        if (boxy) { add(box(18, 0.8, 0.8), steel, i * 20 + 10, 22, z, g); for (const s of [-1, 1]) { const b = add(box(0.8, 9, 0.8), steel, i * 20 + 10 + s * 9.4, 18, z, g); b.rotation.z = s * 0.25; } }
        else add(new THREE.TorusGeometry(10, 0.5, 6, 24, PI), steel, i * 20 + 10, 14, z, g).scale.y = 0.85;
        for (let k = 1; k < 5; k++) add(box(0.4, boxy ? 8 : 8.5 * sin(k * PI / 5), 0.4), steel, i * 20 + k * 4, 14 + (boxy ? 4 : 4.2 * sin(k * PI / 5)), z, g);
      }
      many(g, box(0.5, 0.25, 5.4), wood, Array.from({ length: 150 }, (_, i) => [-94 + i * 1.26, 14.75, 0])); for (const z of [-1.2, 1.2]) add(box(190, 0.25, 0.2), lit(0xb8bcc4, { metalness: 0.8, roughness: 0.3 }), 0, 15, z, g);
      many(g, ball(0.16, 6, 5), lit(0x9aa0a8), Array.from({ length: 300 }, (_, i) => [-93 + (i >> 1) * 1.24, 14, i % 2 ? 3.1 : -3.1]));
      const coach = (x, len, c) => {
        add(box(len, 3.8, 3.6), lit(c), x, 17.9, 0, g); const top = add(new THREE.CylinderGeometry(1.9, 1.9, len + 0.4, 18, 1, false, 0, PI), lit(0xb0b4ba), x, 19.7, 0, g); top.rotation.set(0, 0, PI / 2); top.scale.x = 0.45;
        for (const z of [-1.84, 1.84]) { many(g, box(0.95, 1.2, 0.1), warm, Array.from({ length: Math.floor(len / 1.5) - 1 }, (_, i) => [x - len / 2 + 1.5 + i * 1.5, 18.5, z])); add(box(len, 0.3, 0.1), lit(WHITE), x, 17.2, z, g); }
        many(g, new THREE.CylinderGeometry(0.55, 0.55, 0.3, 16).rotateX(PI / 2), dark, [-1, 1].flatMap(e => [-0.8, 0.8].flatMap(d => [-1.3, 1.3].map(z => [x + e * (len / 2 - 2) + d, 15.6, z]))));
      };
      coach(-30, 10, 0x2a5a3a); add(cyl(0.5, 0.6, 1.2, 10), dark, -33, 20.9, 0, g); add(ball(0.5, 10, 8), warm, -35.1, 18.6, 0, g); for (let i = 0; i < 4; i++) coach(-17.5 + i * 13.6, 13, i % 2 ? 0xa8402a : 0xc9862a);
      for (let i = -5; i <= 4; i++) add(rough(ball(1, 16, 10), i, 0.08), rock, i * 20 + 3, 0, 5, g).scale.set(3, 1.2, 2.4);
      for (const x of [-32, 28]) boat(g, x, 24, 1.3);
      for (const s of [-1, 1]) hill(g, s * 96, -4, -10, 26, 18, 40);
      return 24;
    },
    market(g, { boats = 6 }) {
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) hut(g, s * 24, -34 + i * 17, -s * PI / 2, 3);
      add(box(30, 0.8, 4), wood, 0, 9, -30, g); for (const s of [-1, 1]) add(box(14, 0.8, 4), wood, s * 20, 6, -30, g).rotation.z = -s * 0.5;
      for (let i = 0; i < boats; i++) { boat(g, (i % 3 - 1) * 9, -20 + i * 8, 0.3 - (i % 2) * 0.6, [0xff7a2a, 0xffd23a, 0xd83a5a][i % 3]); }
      for (const s of [-1, 1]) { trees(g, Array.from({ length: 9 }, (_, i) => [s * (36 + (i * 5) % 9), 0, -44 + i * 9, rand(5, 8)])); add(box(26, 1.2, 84), lit(0x6b5a44), s * 42, 0, -8, g); for (let i = 0; i < 3; i++) palm(g, s * 33, -26 + i * 18, rand(11, 15)); }
      for (let i = 0; i < 12; i++) { const lx = -18 + i * 3.3, ly = 13 - sin(i / 11 * PI) * 3; add(ball(0.9, 14, 10), new THREE.MeshBasicMaterial({ color: 0xd0402c }), lx, ly, 0, g).scale.y = 0.85; for (const e of [-1, 1]) add(cyl(0.35, 0.35, 0.16, 10), trim, lx, ly + e * 0.78, 0, g); }
      return 16;
    },
    city(g, { river }) {
      towers(g, 22, 40);
      if (river) { // ไอคอนสยาม
        const glass = mat(0x3a4a78, { emissive: 0x1a2444, metalness: 0.6, roughness: 0.15 });
        for (let i = 0; i < 9; i++) { const b = add(box(7, 16 + (i % 3) * 3, 12), i % 2 ? glass : trim, (i - 4) * 6.4, 9, 4, g); b.rotation.x = -0.1; for (let y = 4; y < 16; y += 4) add(box(6, 0.6, 0.4), warm, (i - 4) * 6.4, y, 11, g); }
        stack(g, windows[2], [[7, 8, 74], [1, 7, 10, trim]], 16, -18, 0, -16); ring(16, 7.7, (x, z) => add(box(0.3, 74, 0.3), trim, x - 18, 37, z - 16, g));
        stack(g, windows[0], [[6, 7, 62], [1, 6, 8, trim]], 16, 18, 0, -16); ring(16, 6.7, (x, z) => add(box(0.3, 62, 0.3), trim, x + 18, 31, z - 16, g));
        many(g, box(0.22, 13, 0.5), lit(0xf0e2c0), Array.from({ length: 58 }, (_, i) => [-28.5 + i, 8.5, 11.4])); add(box(26, 3.4, 0.4), sign('ICONSIAM', '#ffe9b8', '#1a1408', 1024, 140), 0, 17.4, 11.6, g);
        return 84;
      }
      // เวทีกลางสี่แยก
      add(box(30, 2, 14), dark, 0, 1, 6, g); add(box(26, 14, 1), sign('COUNTDOWN 2570', '#ffe08a', '#4a1a8a', 1024, 552), 0, 10, 0, g); for (const s of [-1, 1]) for (let k = 0; k < 6; k++) add(box(2.4, 1.7, 1.8), dark, s * 17.6, 9 + k * 1.75, 7, g); // ตู้ลำโพงแขวน
      many(g, box(0.12, 0.12, 14), lit(0xc8ced8), Array.from({ length: 9 }, (_, i) => [-14 + i * 3.5, 20, 6])); many(g, cyl(0.45, 0.6, 0.9, 10), warm, Array.from({ length: 14 }, (_, i) => [-13 + i * 2, 19.3, 12])); for (const [x, c] of [[-6, 0xc03030], [0, 0xffffff], [6, 0x2f6fb5]]) person(g, x, 2, 9, 0, c, false);
      for (const z of [-1, 13]) add(box(31, 0.8, 0.8), lit(0xc8ced8), 0, 20, z, g);
      for (const s of [-15, 15]) { add(box(1.2, 20, 1.2), lit(WHITE), s, 10, 6, g); add(ball(1.2), warm, s, 21, 6, g); }
      return 50;
    },
    church(g) { // อาสนวิหารสองหอคอย
      const m = lit(0xd9d2bd), slate = lit(0x4a5568);
      add(box(18, 20, 44), m, 0, 10, -8, g); add(box(9, 30, 1), m, 0, 15, 14.6, g); fringe(g, trim, 6, 30, 5, 1.6, true, 0, 11, 0);
      gable(21, 13, 46, 20, g, slate);
      many(g, box(0.4, 9, 2.2), warm, Array.from({ length: 14 }, (_, i) => [(i % 2 ? 1 : -1) * 9.05, 10, -26 + (i >> 1) * 5.6]));
      for (const s of [-1, 1]) { stack(g, m, [[5.6, 6, 34], [6.2, 6, 1.2, trim], [0.15, 5.4, 20, slate]], 4, s * 9, 0, 15); for (const y of [12, 26]) add(box(2.4, 6, 0.4), warm, s * 9, y, 19.4, g); }
      add(cyl(2.8, 2.8, 0.4, 24), new THREE.MeshBasicMaterial({ color: 0x4a6fc8 }), 0, 16, 15.2, g).rotation.x = PI / 2; add(new THREE.TorusGeometry(3, 0.35, 8, 32), trim, 0, 16, 15.4, g); for (let i = 0; i < 4; i++) add(box(0.22, 5.6, 0.3), trim, 0, 16, 15.5, g).rotation.z = i * PI / 4;
      for (const s of [-1, 1]) { // ค้ำยันผนัง กางเขน ขอบหน้าต่างโค้งแหลม
        many(g, box(1.6, 15, 1.4), m, Array.from({ length: 8 }, (_, i) => [s * 9.8, 7.5, -29 + i * 5.6])); many(g, new THREE.ConeGeometry(0.9, 2.6, 4), slate, Array.from({ length: 8 }, (_, i) => [s * 9.8, 16.2, -29 + i * 5.6]));
        for (const [w2, h2, y] of [[0.3, 3.4, 56.6], [1.9, 0.3, 57.2]]) add(box(w2, h2, 0.3), trim, s * 9, y, 15, g);
        for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(new THREE.ConeGeometry(0.7, 5, 6), slate, s * 9 + cx * 3.7, 37.4, 15 + cz * 3.7, g);
        for (const y of [12, 26]) { add(new THREE.ConeGeometry(1.7, 2.4, 4), warm, s * 9, y + 4, 19.35, g).scale.z = 0.1; for (const e of [-1, 0, 1]) add(box(0.2, 7, 0.3), m, s * 9 + e * 1.2, y, 19.65, g); for (const e of [-2.4, 0, 2.4]) add(box(3, 0.16, 0.3), m, s * 9, y + e, 19.65, g); }
        for (const y of [7.6, 21, 32]) add(box(9.2, 0.5, 9.2), m, s * 9, y, 15, g);
      }
      for (const [r, x2] of [[3, 0], [2.5, 0]]) add(new THREE.TorusGeometry(r, 0.3, 8, 30, PI), m, x2, 7.4, 14.9 + r * 0.05, g); for (let i = 0; i < 5; i++) add(box(14 - i * 1.6, 0.4, 1.4), m, 0, 0.2 + i * 0.4, 22 - i * 1.2, g);
      add(box(4, 8, 0.6), wood, 0, 4, 14.8, g); add(box(0.12, 8, 0.2), dark, 0, 4, 15.2, g);
      return 55;
    },
    mosque(g, { color = 0xf0ece0 }) {
      const m = lit(color), dome = lit(0x3f9a5c);
      add(box(38, 14, 26), m, 0, 7, 0, g);
      for (let i = -3; i <= 3; i++) { add(box(3, 8, 0.4), warm, i * 5, 5, 13.2, g); add(cyl(1.5, 1.5, 0.4, 16), warm, i * 5, 9, 13.2, g).rotation.x = PI / 2; }
      const cup = (x, z, r, y) => { add(cyl(r, r, r * 0.6, 24), m, x, y + r * 0.3, z, g); add(ball(r * 1.08), dome, x, y + r * 0.95, z, g).scale.y = 1.12; add(cyl(0.05, 0.3, r * 0.8, 6), trim, x, y + r * 2.4, z, g); };
      cup(0, 0, 10, 14); for (const x of [-15, 15]) for (const z of [-9, 9]) cup(x, z, 3.4, 14);
      for (const x of [-25, 25]) { stack(g, m, [[2, 2.6, 34], [3.4, 2.6, 1.4, trim], [1.6, 1.6, 7]], 12, x, 0, 8); add(ball(2.3), dome, x, 43, 8, g); }
      const crescent = (x, y, z, r) => { const c = add(new THREE.TorusGeometry(r, r * 0.2, 6, 20, PI * 1.5), trim, x, y, z, g); c.rotation.z = -PI / 4 + PI / 2; };
      crescent(0, 40.6, 0, 1.1); for (const x of [-15, 15]) for (const z of [-9, 9]) crescent(x, 24.2, z, 0.5); for (const x of [-25, 25]) { add(cyl(0.05, 0.2, 3, 6), trim, x, 46, 8, g); crescent(x, 48, 8, 0.6); }
      for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, rib = add(new THREE.TorusGeometry(10.9, 0.12, 5, 24, PI / 2), trim, 0, 23.5, 0, g); rib.rotation.y = a; rib.scale.y = 1.12; }
      many(g, box(1.3, 1.5, 0.8), m, Array.from({ length: 19 }, (_, i) => [-18 + i * 2, 14.8, 12.8])); many(g, box(0.8, 1.5, 1.3), m, Array.from({ length: 26 }, (_, i) => [(i % 2 ? 1 : -1) * 18.7, 14.8, -12 + (i >> 1) * 2]));
      for (let i = -3; i <= 3; i++) { add(new THREE.TorusGeometry(1.75, 0.22, 8, 20, PI), trim, i * 5, 9, 13.5, g); for (const k of [-1, 1]) add(cyl(0.22, 0.26, 8, 10), lit(WHITE), i * 5 + k * 1.75, 5, 13.6, g); for (const k of [-0.6, 0, 0.6]) add(box(0.1, 8, 0.12), m, i * 5 + k, 5, 13.45, g); for (const y of [3, 5, 7]) add(box(3, 0.1, 0.12), m, i * 5, y, 13.45, g); }
      for (let i = 0; i < 4; i++) add(box(40 - i, 0.35, 1.4), lit(WHITE), 0, 0.2 + i * 0.35, 18 - i * 1.2, g);
      add(box(12, 0.7, 17), lit(WHITE), 0, 0.3, 28.5, g); add(box(10.6, 0.1, 15.6), mat(0x0e3038, { roughness: 0.05, metalness: 0.6, envMap: env, envMapIntensity: 0.7 }), 0, 0.7, 28.5, g); // สระน้ำหน้ามัสยิด
      return 48;
    },
    cubes(g) { // พิพิธภัณฑ์วิทยาศาสตร์: ลูกบาศก์สามลูกตั้งบนมุม
      const art = document.createElement('canvas'); art.width = art.height = 512; const d = art.getContext('2d');
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const v = rand(205, 255) | 0; d.fillStyle = `rgb(${v},${v},${v})`; d.fillRect(x * 32 + 1, y * 32 + 1, 30, 30); }
      const panels = new THREE.CanvasTexture(art); panels.colorSpace = THREE.SRGBColorSpace; panels.anisotropy = 8;
      add(box(44, 6, 20), windows[1], 0, 3, -4, g); add(box(47, 0.8, 23), lit(0xd0d4da), 0, 6.3, -4, g); add(box(12, 4.6, 0.4), warm, 0, 2.4, 6.2, g); many(g, box(0.2, 4.8, 0.6), dark, Array.from({ length: 7 }, (_, i) => [-6 + i * 2, 2.4, 6.4]));
      many(g, cyl(0.3, 0.3, 12, 10), lit(0xd0d4da), [[-14, 6, 10], [14, 6, 10], [-22, 6, 0], [22, 6, 0]]); add(box(20, 2.2, 0.4), sign('SCIENCE MUSEUM', '#ffffff', '#1a2c58', 1024, 112), 0, 7.6, 7.8, g);
      const skins = [0x6f8fc9, 0xc9ced8, 0x4a6aa8].map(c => mat(c, { metalness: 0.55, roughness: 0.3, envMap: env, envMapIntensity: 0.7, emissive: 0x0a1020, map: panels }));
      for (const [i, x, y, z, s] of [[0, -14, 19, 0, 22], [1, 14, 19, -2, 22], [2, 0, 27, -10, 26]]) { const c = add(box(s, s, s), skins[i], x, y, z, g); c.rotation.set(0.615, 0, PI / 4); c.add(new THREE.LineSegments(new THREE.EdgesGeometry(c.geometry), new THREE.LineBasicMaterial({ color: 0xffd98a }))); }
      return 50;
    },
    crocodile(g) { // บึงสีไฟ: รูปปั้นจระเข้ชาละวัน
      const m = lit(0x5e7a3e, { skin: 'scales' });
      for (let i = 0; i <= 60; i++) { const t = i / 60, r = 0.8 + 5.4 * Math.min(1, t * 1.9); add(ball(r, 12, 8), m, -40 + t * 62, 6 + 2 * t, 6 * sin(t * 5), g).scale.y = 0.7; if (i % 3 === 0) add(new THREE.ConeGeometry(1.2, 3, 4), trim, -40 + t * 62, 6 + 2 * t + r * 0.75, 6 * sin(t * 5), g); }
      many(g, new THREE.ConeGeometry(0.8, 1.7, 4), lit(0x46602c), Array.from({ length: 150 }, (_, i) => { const row = i % 3 - 1, t = 0.06 + (i / 3 | 0) / 50 * 0.9, r = 0.8 + 5.4 * Math.min(1, t * 1.9); return [-40 + t * 62, 6 + 2 * t + r * (0.72 - Math.abs(row) * 0.12), 6 * sin(t * 5) + row * r * 0.45, 0, 0, 0.5 + r * 0.12]; })); // เกล็ดสันหลัง
      const head = new THREE.Group(); head.position.set(23, 8.4, -5.4); g.add(head);
      add(ball(1, 28, 18), m, 0, 1, 0, head).scale.set(7, 4.6, 5.6);
      for (const [y, tilt, flat] of [[2.6, 0.2, 0.42], [-1.6, -0.12, 0.28]]) {
        const jaw = new THREE.Group(); jaw.position.set(2, y, 0); jaw.rotation.z = tilt; head.add(jaw);
        const snout = add(new THREE.CapsuleGeometry(1, 1, 8, 24), m, 10, 0, 0, jaw); snout.geometry = cyl(2.2, 5, 21, 28); snout.rotation.z = -PI / 2; snout.scale.x = flat;
        add(ball(1, 20, 14), m, 20.4, 0, 0, jaw).scale.set(2.4, 2.3 * flat, 2.5);
        const bite = y > 0 ? -1 : 1; add(box(19, 0.3, 5.4), lit(0xb0524a), 10, bite * 0.5, 0, jaw).scale.z = 0.8;
        many(jaw, new THREE.ConeGeometry(0.34, 1.7, 6).rotateX(bite < 0 ? PI : 0), lit(0xf4efdc), Array.from({ length: 26 }, (_, i) => { const k = (i >> 1) / 12, side = i % 2 ? 1 : -1; return [2 + k * 18, bite * (1.4 - k * 0.3), side * (4.3 - k * 2.3), 0, 0, 0.8 + (i * 7 % 5) * 0.12]; }));
        if (y > 0) for (const e of [-1, 1]) add(ball(0.6, 10, 8), m, 21, 1.1, e * 0.9, jaw);
      }
      for (const e of [-1, 1]) {
        add(ball(1.9, 18, 14), m, 1, 5.2, e * 2.7, head); add(ball(1.15, 14, 10), warm, 1.9, 5.7, e * 3.2, head); add(box(0.2, 1.4, 0.3), dark, 2.9, 5.8, e * 3.7, head);
        for (const [x, z] of [[-14, -1], [10, -1]]) { const elbow = [x - 2, 5, z + e * 9], foot = [x + 1.5, 0.8, z + e * 10.5]; limb(g, m, [x, 7, z + e * 4], elbow, 2.1); limb(g, m, elbow, foot, 1.5); for (let k = -1; k <= 1; k++) { limb(g, m, foot, [foot[0] + 3, 0.5, foot[2] + k * 1.5], 0.55); add(new THREE.ConeGeometry(0.3, 1.1, 6), lit(0xf4efdc), foot[0] + 4, 0.5, foot[2] + k * 1.7, g).rotation.z = -PI / 2; } }
      }
      return 26;
    },
    hillPalace(g) { // เขาวัง
      for (const [x, r, h] of [[-26, 24, 22], [0, 26, 30], [26, 22, 20]]) hill(g, x, 0, -4, r, h, 20);
      stack(g, lit(WHITE), [[4, 5, 3], [3.4, 3.8, 5], [1.2, 3, 5], [0.1, 1, 12]], 24, -26, 21, -4);
      for (let i = 0; i < 46; i++) { const t = i / 45; add(box(4.4, 0.5, 1), lit(WHITE), sin(t * 5) * 4, 1 + t * 26, 17.5 - t * t * 14, g); } // บันไดขึ้นเขา
      many(g, box(1, 2, 0.7), lit(WHITE), Array.from({ length: 34 }, (_, i) => [-16.5 + i, 28 - Math.abs(i - 16.5) * 0.12, 5.4]));
      const palace = new THREE.Group(); palace.position.set(0, 28, -4); g.add(palace);
      add(box(24, 8, 12), lit(WHITE), 0, 4, 0, palace); for (let i = -4; i <= 4; i++) add(box(1.3, 4, 0.3), warm, i * 2.5, 4, 6.1, palace);
      many(palace, cyl(0.35, 0.4, 8, 10), lit(WHITE), Array.from({ length: 10 }, (_, i) => [-11.2 + i * 2.5, 4, 7.4])); add(box(25, 0.6, 3), lit(WHITE), 0, 8, 7, palace);
      gable(27, 6, 14, 8, palace);
      const top = stack(g, lit(WHITE), [[3, 3, 14], [3.6, 3.6, 1, trim], [2.6, 2.6, 4, warm], [0.2, 3, 4, trim]], 16, 11, 34, -4);
      stack(g, lit(0x9a8a7a), [[3.6, 4, 9], [0.4, 3.4, 9]], 8, 26, 19, -4);
      return top;
    },
    skywalk(g) { // อัยเยอร์เวง
      for (const [x, r, h] of [[-30, 30, 26], [26, 34, 30]]) hill(g, x, -2, -14, r, h, 24);
      const steel = lit(0xd8dde4);
      stack(g, steel, [[2, 3, 40]], 12, 0, 0, -6);
      for (const s of [-1, 1]) { const leg = add(cyl(0.7, 0.7, 42, 8), steel, s * 9, 20, -6, g); leg.rotation.z = s * 0.42; }
      add(box(6, 0.5, 46), steel, 0, 40, 6, g); const glass = new THREE.MeshStandardMaterial({ color: 0x9fd8ff, emissive: 0x1a3a4c, transparent: true, opacity: 0.45, roughness: 0.05, metalness: 0.4, side: THREE.DoubleSide });
      add(cyl(9, 9, 0.5, 40), glass, 0, 40, 30, g); add(new THREE.TorusGeometry(9, 0.45, 8, 48), steel, 0, 40, 30, g).rotation.x = PI / 2; add(new THREE.TorusGeometry(9, 0.16, 8, 48), trim, 0, 42.6, 30, g).rotation.x = PI / 2;
      add(cyl(9, 9, 2.4, 40, true), glass, 0, 41.4, 30, g); many(g, cyl(0.09, 0.09, 2.6, 6), steel, Array.from({ length: 24 }, (_, i) => [sin(i * PI / 12) * 9, 41.3, 30 + cos(i * PI / 12) * 9]));
      for (const s of [-3, 3]) { add(box(0.18, 0.18, 38), trim, s, 42.6, 2, g); many(g, cyl(0.08, 0.08, 2.6, 6), steel, Array.from({ length: 20 }, (_, i) => [s, 41.3, -17 + i * 2]));
        add(box(0.4, 0.4, 44), steel, s, 36, 5, g); for (let i = 0; i < 11; i++) limb(g, steel, [s, i % 2 ? 40 : 36, -17 + i * 4], [s, i % 2 ? 36 : 40, -13 + i * 4], 0.16); } // โครงถักใต้ทางเดิน
      for (let i = 0; i < 5; i++) limb(g, steel, [0, 24, -4], [(i - 2) * 1.4, 36, 8 + i * 4], 0.35);
      for (let i = 0; i < 14; i++) person(g, rand(-2.4, 2.4), 40.3, -10 + i * 3.4, rand(0, 6), pick([0xd83a4a, 0xffffff, 0x2f7fc0, 0xffb530]), false);
      for (const [z, n] of [[8, 90], [30, 90], [44, 60]]) mist(g, 110, 3, z, n); // ทะเลหมอก
      return 48;
    },
    spring(g) { // บ่อน้ำร้อน
      const water = mat(0x2f9a94, { roughness: 0.08, metalness: 0.2, envMap: env, envMapIntensity: 0.6, emissive: 0x0c3a38 });
      for (const [x, z] of [[-10, 20], [9, 19]]) { person(g, x, 0, z, 2, 0xffffff, false); add(box(5, 0.4, 1.4), plank, x + 3, 1, z, g); }
      for (const [x, z, r] of [[0, 6, 12], [-22, 0, 7], [21, -4, 8]]) {
        add(cyl(r, r + 1.5, 3, 24), rock, x, 1.5, z, g); add(cyl(r - 1.4, r - 1.4, 0.4, 24), water, x, 3.1, z, g);
        many(g, rough(ball(1, 14, 10), 3, 0.1), rock, Array.from({ length: Math.round(r * 2.6) }, (_, i) => { const a = i / Math.round(r * 2.6) * PI * 2; return [x + sin(a) * r, 3, z + cos(a) * r, rand(0, 6), 0, rand(0.7, 1.4)]; }));
        const steam = new THREE.Group(); steam.position.set(x, 0, 0); g.add(steam); mist(steam, r * 1.4, 4, z, 70);
      }
      for (const [x, r, h] of [[-26, 26, 34], [16, 34, 42]]) hill(g, x, -2, -36, r, h, 16);
      return 42;
    },
  };

  const goldFace = lit(GOLD), redFace = lit(0x6a1420, { roughness: 0.25, metalness: 0.4, envMap: env, envMapIntensity: 0.5 });
  // โบสถ์/วิหารหลังคาซ้อนสามชั้น
  function temple(g, w, roofColor, wallColor, x, z, s, columns) {
    const t = new THREE.Group(), roof = lit(roofColor, { skin: 'scales', roughness: 0.55 }), wall = lit(wallColor), h = w * 0.55;
    t.position.set(x, 0, z); t.scale.setScalar(s); g.add(t);
    add(box(w + 10, 2, w * 1.7 + 8), lit(WHITE), 0, 1, 0, t); add(box(w + 5, 1.5, w * 1.7 + 3), wall, 0, 2.6, 0, t);
    add(box(w, h, w * 1.5), wall, 0, 3.3 + h / 2, 0, t);
    add(box(w * 0.22, h * 0.7, 0.4), trim, 0, 3.3 + h * 0.36, w * 0.75 + 0.2, t);
    const crown = (x2, y2, z2, k) => { for (let j = 0; j < 3; j++) add(faceted(cyl(0.05, w * (0.1 - j * 0.028) * k, w * 0.075 * k, 4)), goldFace, x2, y2 + j * w * 0.05 * k, z2, t).rotation.y = PI / 4; };
    crown(0, 3.3 + h * 0.76, w * 0.75 + 0.3, 1.5); for (const s2 of [-1, 1]) crown(s2 * w * 0.3, 3.3 + h * 0.72, w * 0.75 + 0.3, 1);
    many(t, box(w * 0.085, h * 0.3, 0.12), redFace, [-1, 1].flatMap(k => [0, 1].map(j => [k * w * 0.05, 3.3 + h * (0.19 + j * 0.34), w * 0.75 + 0.42])));
    for (const s2 of [-1, 1]) add(box(w * 0.14, h * 0.45, 0.4), warm, s2 * w * 0.3, 3.3 + h * 0.45, w * 0.75 + 0.2, t);
    for (const s2 of [-1, 1]) {
      many(t, box(0.3, h * 0.5, w * 0.09), warm, Array.from({ length: 6 }, (_, i) => [s2 * (w / 2 + 0.05), 3.3 + h * 0.45, (i - 2.5) * w * 0.23]));
      many(t, box(0.5, h * 0.62, w * 0.14), trim, Array.from({ length: 6 }, (_, i) => [s2 * (w / 2 - 0.1), 3.3 + h * 0.46, (i - 2.5) * w * 0.23]));
      if (columns) many(t, cyl(0.45, 0.5, h, 10), wall, Array.from({ length: 8 }, (_, i) => [s2 * (w / 2 + 2), 3.3 + h / 2, (i - 3.5) * w * 0.2]));
      const rail = w / 2 + 4.6; many(t, cyl(0.16, 0.2, 1.4, 6), wall, Array.from({ length: 22 }, (_, i) => [s2 * rail, 2.7, (i - 10.5) * w * 0.08])); add(box(0.4, 0.3, w * 1.7), wall, s2 * rail, 3.5, 0, t);
      const guard = add(new THREE.TorusGeometry(2.2, 0.45, 8, 16, PI), trim, s2 * w * 0.2, 1.8, w * 0.85 + 5, t); guard.rotation.y = PI / 2; // ราวบันไดนาค
    }
    for (let i = 0; i < 5; i++) add(box(w * 0.36, 0.7, 1.2), wall, 0, 0.35 + i * 0.7, w * 0.85 + 7.5 - i * 1.1, t);
    if (columns) for (let i = 0; i < 6; i++) add(cyl(0.6, 0.7, h, 10), wall, (i - 2.5) * w * 0.2, 3.3 + h / 2, w * 0.75 + 4, t);
    for (const [k, d, y] of [[1.35, 1.95, 0], [1.05, 1.6, w * 0.16], [0.75, 1.25, w * 0.34]]) {
      const wide = w * k, tall = w * 0.42 * k + 1, base = 3.3 + h + y, end = w * d / 2 + 0.3;
      gable(wide, tall, w * d, base, t, roof);
      const tilt = Math.atan2(tall, wide / 2);
      for (const e of [-1, 1]) {
        for (const s2 of [-1, 1]) { // ใบระกาและหางหงส์
          many(t, petal, trim, Array.from({ length: 11 }, (_, i) => [s2 * wide / 2 * (1 - i / 11), base + tall * i / 11 + 0.2, e * end, 0, 0, w * 0.06]));
          const tail = add(new THREE.TorusGeometry(w * 0.05, 0.16, 5, 10, PI), trim, s2 * (wide / 2 + w * 0.03), base + 0.4, e * end, t); tail.rotation.z = -s2 * tilt;
        }
        const horn = add(new THREE.TorusGeometry(w * 0.11, 0.2, 6, 14, PI * 0.6), trim, 0, base + tall + w * 0.06, e * (end + w * 0.05), t); horn.rotation.set(0, e * PI / 2, 0.6); // ช่อฟ้า
      }
      const face = add(new THREE.ShapeGeometry(new THREE.Shape([[-wide * 0.36, 0], [wide * 0.36, 0], [0, tall * 0.76]].map(p => new THREE.Vector2(...p)))), trim, 0, base + tall * 0.08, end + 0.05, t); face.material = roofColor === 0xf2f4fa ? wall : redFace; // หน้าบันกระจกสี ลายกนกทอง
      const motif = [];
      for (let r = 0; r < 7; r++) { const half = wide * 0.33 * (1 - r / 7.2), n = Math.max(1, Math.round(half * 2 / (w * 0.055))); for (let i = 0; i < n; i++) motif.push([n > 1 ? -half + half * 2 * i / (n - 1) : 0, base + tall * (0.1 + r * 0.095), end + 0.12, 0, 0, w * 0.062]); }
      many(t, petal, goldFace, motif); add(new THREE.TorusGeometry(w * 0.05 * k, w * 0.012, 8, 24), goldFace, 0, base + tall * 0.34, end + 0.25, t);
      for (const s2 of [-1, 1]) limb(t, goldFace, [s2 * wide * 0.36, base + tall * 0.08, end + 0.1], [0, base + tall * 0.84, end + 0.1], w * 0.01);
    }
  }

  // ลำไฟซ้ายขวาส่ายสมมาตรกัน ไล่จังหวะเป็นคลื่นจากกลางออกข้าง
  const sweep = (g, now) => { time.value = now; g.userData.beams?.forEach(b => {
    const { side, lean, phase } = b.userData;
    b.rotation.set(0.18 * sin(now * 0.7 + phase), 0, -side * (lean + 0.24 * sin(now * 0.9 - phase)));
  }); };

  const build = name => {
    const [kind, options = {}] = looks[name];
    const g = new THREE.Group();
    g.position.y = onWater(name) ? 0 : 3;
    const size = { temple: 1.4, market: 1.8, crocodile: 1.4, lotus: 1.4, chedi: 1.2, naga: 1.15, church: 1.15 }[kind] ?? 1;
    const model = new THREE.Group();
    model.scale.setScalar(size);
    g.add(model);
    g.userData.top = kinds[kind](model, options) * size + g.position.y;
    grounds(g, !onWater(name), kind);
    festival(g, !onWater(name));
    fuse(g);
    g.traverse(o => {
      if (o.isMesh && o.material.isMeshStandardMaterial && !o.material.transparent) o.castShadow = o.receiveShadow = true;
      if (lite && o.material === cloth) o.layers.set(1); // กล้องของเงาน้ำไม่เห็นชั้น 1 จึงไม่ต้องวาดฝูงชนซ้ำ
    });
    sweep(g, 0);
    return g;
  };
  return { build, sweep, foliage, foliageMat };
}
