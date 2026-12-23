// ฉากแผนที่ประเทศไทย 3D: รูปทรง 77 จังหวัด
import * as THREE from 'three';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { lite } from './places.js';
import * as terrain from './terrain.js';
import { thailandProvinceRings } from './provinces.js';

// [ชื่อภาค, { จังหวัด: สถานที่เด่น }]
export const regions = [
  ['ภาคอีสาน', {
    ร้อยเอ็ด: 'หอโหวด 101', กาฬสินธุ์: 'พิพิธภัณฑ์สิรินธร', ขอนแก่น: 'พระมหาธาตุแก่นนคร', ชัยภูมิ: 'ทุ่งดอกกระเจียว',
    นครพนม: 'พระธาตุพนม', นครราชสีมา: 'อนุสาวรีย์ท้าวสุรนารี', บึงกาฬ: 'หินสามวาฬ', บุรีรัมย์: 'ปราสาทพนมรุ้ง',
    มหาสารคาม: 'พระธาตุนาดูน', มุกดาหาร: 'หอแก้วมุกดาหาร', ยโสธร: 'พญาคันคาก', เลย: 'ภูกระดึง',
    ศรีสะเกษ: 'ผามออีแดง', สกลนคร: 'พระธาตุเชิงชุม', สุรินทร์: 'ปราสาทศีขรภูมิ', หนองคาย: 'ศาลาแก้วกู่',
    หนองบัวลำภู: 'ถ้ำเอราวัณ', อำนาจเจริญ: 'พระมงคลมิ่งเมือง', อุดรธานี: 'ทะเลบัวแดง', อุบลราชธานี: 'ผาแต้ม',
  }],
  ['ภาคเหนือ', {
    เชียงราย: 'วัดร่องขุ่น', เชียงใหม่: 'พระธาตุดอยสุเทพ', น่าน: 'วัดภูมินทร์', พะเยา: 'กว๊านพะเยา', แพร่: 'พระธาตุช่อแฮ',
    แม่ฮ่องสอน: 'ปางอุ๋ง', ลำปาง: 'พระธาตุลำปางหลวง', ลำพูน: 'พระธาตุหริภุญชัย', อุตรดิตถ์: 'อนุสาวรีย์พระยาพิชัยดาบหัก',
  }],
  ['ภาคกลาง', {
    กรุงเทพมหานคร: 'วัดอรุณราชวราราม', กำแพงเพชร: 'อุทยานประวัติศาสตร์กำแพงเพชร', ชัยนาท: 'เขื่อนเจ้าพระยา',
    นครนายก: 'เขื่อนขุนด่านปราการชล', นครปฐม: 'พระปฐมเจดีย์', นครสวรรค์: 'บึงบอระเพ็ด', นนทบุรี: 'เกาะเกร็ด',
    ปทุมธานี: 'พิพิธภัณฑ์วิทยาศาสตร์แห่งชาติ', พระนครศรีอยุธยา: 'วัดไชยวัฒนาราม', พิจิตร: 'บึงสีไฟ', พิษณุโลก: 'พระพุทธชินราช',
    เพชรบูรณ์: 'วัดพระธาตุผาซ่อนแก้ว', ลพบุรี: 'พระปรางค์สามยอด', สมุทรปราการ: 'เมืองโบราณ', สมุทรสงคราม: 'ตลาดน้ำอัมพวา',
    สมุทรสาคร: 'ศาลพันท้ายนรสิงห์', สระบุรี: 'พระพุทธบาท', สิงห์บุรี: 'อนุสาวรีย์วีรชนค่ายบางระจัน',
    สุโขทัย: 'อุทยานประวัติศาสตร์สุโขทัย', สุพรรณบุรี: 'บึงฉวาก', อ่างทอง: 'วัดม่วง', อุทัยธานี: 'หุบป่าตาด',
  }],
  ['ภาคตะวันออก', {
    จันทบุรี: 'อาสนวิหารพระนางมารีอาฯ', ฉะเชิงเทรา: 'หลวงพ่อโสธร', ชลบุรี: 'พัทยา', ตราด: 'เกาะช้าง',
    ปราจีนบุรี: 'อุทยานแห่งชาติทับลาน', ระยอง: 'เกาะเสม็ด', สระแก้ว: 'ปราสาทสด๊กก๊อกธม',
  }],
  ['ภาคตะวันตก', {
    กาญจนบุรี: 'สะพานข้ามแม่น้ำแคว', ตาก: 'น้ำตกทีลอซู', ประจวบคีรีขันธ์: 'หัวหิน', เพชรบุรี: 'เขาวัง', ราชบุรี: 'ตลาดน้ำดำเนินสะดวก',
  }],
  ['ภาคใต้', {
    กระบี่: 'ทะเลแหวก', ชุมพร: 'หาดทรายรี', ตรัง: 'ถ้ำมรกต', นครศรีธรรมราช: 'วัดพระมหาธาตุวรมหาวิหาร', นราธิวาส: 'หาดนราทัศน์',
    ปัตตานี: 'มัสยิดกลางปัตตานี', พังงา: 'เขาตะปู', พัทลุง: 'ทะเลน้อย', ภูเก็ต: 'แหลมพรหมเทพ', ยะลา: 'สกายวอล์กอัยเยอร์เวง',
    ระนอง: 'บ่อน้ำร้อนรักษะวาริน', สงขลา: 'นางเงือกทอง หาดสมิหลา', สตูล: 'เกาะหลีเป๊ะ', สุราษฎร์ธานี: 'เขื่อนรัชชประภา',
  }],
];

const SCALE = 15; // หน่วยในฉากต่อ 1 องศา
const EDGE = 0.6; // ความยาวสูงสุดของขอบสามเหลี่ยมบนผิวแผ่นดิน (ราว 4 กม.)
// ลองจิจูด/ละติจูด -> พิกัดฉาก พร้อมซอยเส้นขอบให้ถี่พอจะแนบไปกับภูเขา
const parse = ring => {
  const corners = ring.split(' ').map(pair => {
    const [lng, south] = pair.split(',').map(Number);
    return new THREE.Vector2((lng - 101.5) * SCALE * 0.97, -(south + 13) * SCALE);
  });
  return corners.flatMap((a, i) => {
    const b = corners[(i + 1) % corners.length], n = Math.ceil(a.distanceTo(b) / EDGE);
    return Array.from({ length: n }, (_, k) => a.clone().lerp(b, k / n));
  });
};

// ความสูงจริงทุกจุดของประเทศ อ่านจากภาพขาวดำ
const picture = async src => { const img = new Image(); img.src = src; await img.decode(); return img; };
const [heightImage, normalImage, colorImage] = await Promise.all([terrain.height, terrain.normal, terrain.color].map(picture));
const canvas = document.createElement('canvas'), W = canvas.width = heightImage.width, H = canvas.height = heightImage.height;
const pen = canvas.getContext('2d', { willReadFrequently: true });
pen.drawImage(heightImage, 0, 0);
const pixels = pen.getImageData(0, 0, W, H).data;
const { west, east, south, north } = terrain.box;
const uvOf = (x, y) => [(x / (SCALE * 0.97) + 101.5 - west) / (east - west), (y / SCALE + 13 - south) / (north - south)];
const BASE = 1.2, TALL = 0.0045; // หน่วยต่อเมตร: ขยายแนวตั้งราว 33 เท่า ไม่งั้นภูเขาจะแบนจนมองไม่เห็นในสเกลทั้งประเทศ
function heightAt(x, y) {
  const [u, v] = uvOf(x, y), px = THREE.MathUtils.clamp(u * W - 0.5, 0, W - 1.001), py = THREE.MathUtils.clamp((1 - v) * H - 0.5, 0, H - 1.001);
  const i = px | 0, j = py | 0, a = px - i, b = py - j;
  const at = (c, r) => (pixels[(r * W + c) * 4] / 255) ** 2;
  return BASE + TALL * terrain.peak * ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b);
}
const texture = image => { const t = new THREE.Texture(image); t.needsUpdate = true; t.anisotropy = 8; return t; };
const colorMap = texture(colorImage), normalMap = texture(normalImage);
colorMap.colorSpace = THREE.SRGBColorSpace;
const soil = new THREE.MeshStandardMaterial({ color: 0x6b4c33, roughness: 1, side: THREE.DoubleSide });
const slicer = new TessellateModifier(lite ? EDGE * 1.7 : EDGE, 24);

export const mapScene = new THREE.Scene();
mapScene.background = new THREE.Color(0x04051a);
mapScene.add(new THREE.HemisphereLight(0xcfdcff, 0x4a4438, 3));
const sun = new THREE.DirectionalLight(0xfff0d8, 3.2);
sun.position.set(-110, 120, -50); // แดดเฉียงจากตะวันตกเฉียงเหนือ ให้สันเขาทอดเงาชัด
mapScene.add(sun);
const sea = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ color: 0x06203a, roughness: 1 }));
sea.rotation.x = -Math.PI / 2;
mapScene.add(sea);

const shapesOf = new Map(thailandProvinceRings.map(([, name, rings]) => [name, rings.map(parse)]));
const border = new THREE.LineBasicMaterial({ color: 0xfff1d0, transparent: true, opacity: 0.28 });

// แผ่นดินหนึ่งจังหวัด: ผิวบนตามภูมิประเทศจริง (กลุ่ม 0) และผนังดินรอบขอบ (กลุ่ม 1)
function land(rings) {
  const flat = slicer.modify(new THREE.ShapeGeometry(rings.map(r => new THREE.Shape(r)))).attributes.position;
  const at = [], uv = [];
  const put = (x, y, z) => { at.push(x, y, z); uv.push(...uvOf(x, y)); };
  for (let i = 0; i < flat.count; i++) put(flat.getX(i), flat.getY(i), heightAt(flat.getX(i), flat.getY(i)));
  for (const ring of rings) ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], ha = heightAt(a.x, a.y), hb = heightAt(b.x, b.y);
    put(a.x, a.y, 0); put(b.x, b.y, 0); put(b.x, b.y, hb);
    put(a.x, a.y, 0); put(b.x, b.y, hb); put(a.x, a.y, ha);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  geometry.addGroup(0, flat.count, 0);
  geometry.addGroup(flat.count, at.length / 3 - flat.count, 1);
  return geometry;
}

function build(name, place, region) {
  const rings = shapesOf.get(name);
  const main = rings.reduce((a, b) => (Math.abs(THREE.ShapeUtils.area(a)) > Math.abs(THREE.ShapeUtils.area(b)) ? a : b));
  // จุดศูนย์กลางมวลของแผ่นดินผืนใหญ่สุด
  let area = 0, cx = 0, cy = 0;
  main.forEach((p, i) => {
    const q = main[(i + 1) % main.length], cross = p.x * q.y - q.x * p.y;
    area += cross; cx += (p.x + q.x) * cross; cy += (p.y + q.y) * cross;
  });
  const x = cx / (3 * area), y = cy / (3 * area);
  const surface = new THREE.MeshStandardMaterial({ map: colorMap, normalMap, normalMapType: THREE.ObjectSpaceNormalMap, color: new THREE.Color(2.4, 2.3, 2.2), roughness: 0.95, emissive: 0xffb040, emissiveIntensity: 0 });
  const mesh = new THREE.Mesh(land(rings), [surface, soil]);
  mesh.rotation.x = -Math.PI / 2;
  for (const ring of rings) {
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring.map(p => new THREE.Vector3(p.x, p.y, heightAt(p.x, p.y) + 0.12))), border);
    mesh.add(line);
  }
  mapScene.add(mesh);
  const province = { name, place, region, mesh, surface, top: heightAt(x, y), x, z: -y, active: false };
  mesh.userData.province = province;
  return province;
}

export const order = regions.flatMap(([region, places]) => Object.entries(places).map(([name, place]) => build(name, place, region)));
console.assert(order.length === 77 && new Set(order.map(p => p.name)).size === shapesOf.size, 'จังหวัดบนแผนที่ไม่ครบ 77');
console.assert(order.every(p => p.top >= BASE), 'มีจังหวัดที่อ่านความสูงไม่ได้');

// จังหวัดที่เลือกจะยกตัวและสว่างขึ้น
export function animateMap(dt) {
  const k = 1 - Math.exp(-7 * dt);
  for (const p of order) {
    p.mesh.position.y += ((p.active ? 5 : 0) - p.mesh.position.y) * k;
    p.surface.emissiveIntensity += ((p.active ? 0.1 : 0) - p.surface.emissiveIntensity) * k;
  }
}
