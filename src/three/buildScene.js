import * as THREE from 'three';
import { FLOORS, BUILDING_META } from '../data/buildingData';
import {
  createBrickTexture,
  createConcreteTexture,
  createHazardStripeTexture,
  createCoverPlateTexture,
  createSafetyNetTexture,
  createWarningSignTexture,
  createRoofTileTexture,
  createRoadSignTexture,
  createLabelSprite
} from './textures';

function makeMaterials() {
  const redBrickTex = createBrickTexture('#9e4438', '#d4c8be', 18);
  redBrickTex.repeat.set(3, 1.5);

  const lightGreyBrickTex = createBrickTexture('#dad7d0', '#c0bdb5', 10);
  lightGreyBrickTex.repeat.set(3, 1.5);

  const midGreyBrickTex = createBrickTexture('#9a9a96', '#83837f', 10);
  midGreyBrickTex.repeat.set(2.5, 1.5);

  const concreteTex = createConcreteTexture();
  concreteTex.repeat.set(8, 6);

  const hazardTex = createHazardStripeTexture('#facc15', '#18181b');
  hazardTex.repeat.set(4, 1);

  const coverTex = createCoverPlateTexture();
  const netTex = createSafetyNetTexture();
  netTex.repeat.set(3, 3);

  const roofTileTex = createRoofTileTexture('#4a525c', '#2e343d');
  roofTileTex.repeat.set(4, 2);

  const elevSignTex = createWarningSignTexture('⚠ 電梯井危險', '嚴禁靠近・護欄+安全網', '#dc2626');
  const railSignTex = createWarningSignTexture('⚠ 墜落危險區', '臨時施工護欄・前2m禁堆放', '#ea580c');

  return {
    redBrick: new THREE.MeshStandardMaterial({ map: redBrickTex, roughness: 0.85, metalness: 0.05 }),
    lightGrey: new THREE.MeshStandardMaterial({ map: lightGreyBrickTex, roughness: 0.8, metalness: 0.05 }),
    midGrey: new THREE.MeshStandardMaterial({ map: midGreyBrickTex, roughness: 0.82, metalness: 0.06 }),
    terracotta: new THREE.MeshStandardMaterial({ color: '#c76a42', roughness: 0.65, metalness: 0.1 }),
    roofTile: new THREE.MeshStandardMaterial({ map: roofTileTex, roughness: 0.72, metalness: 0.12 }),
    roofSoffit: new THREE.MeshStandardMaterial({ color: '#e7e5e0', roughness: 0.78 }),
    trimWhite: new THREE.MeshStandardMaterial({ color: '#f0eee9', roughness: 0.7 }),
    interiorWall: new THREE.MeshStandardMaterial({ color: '#e5e7eb', roughness: 0.85, side: THREE.DoubleSide }),
    shaftWall: new THREE.MeshStandardMaterial({ color: '#d1d5db', roughness: 0.82, metalness: 0.05 }),
    elevDoorMetal: new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.32, metalness: 0.72 }),
    elevDoorFrame: new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.38, metalness: 0.65 }),
    elevPanelDark: new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.3, metalness: 0.4 }),
    elevLed: new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
    slab: new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.9, metalness: 0.04 }),
    slabDark: new THREE.MeshStandardMaterial({ color: '#7c8490', roughness: 0.92 }),
    stairStep: new THREE.MeshStandardMaterial({ color: '#b8bec8', roughness: 0.85 }),
    glass: new THREE.MeshStandardMaterial({ color: '#60a5fa', roughness: 0.15, metalness: 0.4, transparent: true, opacity: 0.55 }),
    louver: new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.5, metalness: 0.5 }),
    doorFrame: new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.5, metalness: 0.4 }),
    doorLeaf: new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.55, metalness: 0.25 }),
    // Safety materials
    railPipe: new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.35, metalness: 0.3 }),
    railPost: new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.4, metalness: 0.35 }),
    toeBoard: new THREE.MeshStandardMaterial({ map: hazardTex, roughness: 0.6 }),
    coverPlate: new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.55, metalness: 0.1 }),
    coverClamp: new THREE.MeshStandardMaterial({ color: '#1f2937', roughness: 0.4, metalness: 0.7 }),
    safetyNet: new THREE.MeshBasicMaterial({ map: netTex, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false }),
    netRope: new THREE.MeshStandardMaterial({ color: '#047857', roughness: 0.7 }),
    elevSign: new THREE.MeshBasicMaterial({ map: elevSignTex, side: THREE.DoubleSide }),
    railSign: new THREE.MeshBasicMaterial({ map: railSignTex, side: THREE.DoubleSide }),
    dangerGlow: new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.78, side: THREE.DoubleSide }),
    dangerFill: new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }),
    noStackLine: new THREE.MeshBasicMaterial({ color: '#f59e0b', transparent: true, opacity: 0.5, side: THREE.DoubleSide }),
    highlight: new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.85, wireframe: false, side: THREE.DoubleSide })
  };
}

// 建立帶真實挖洞的樓板幾何體
function createSlabWithHoles(slab, holes, floorElevation, thickness, material) {
  const { x1, z1, x2, z2, yOffset = 0 } = slab;
  const shape = new THREE.Shape();
  // Shape uses (x, -z) so after rotateX(-PI/2) it maps to world (x, +y, +z)
  shape.moveTo(x1, -z1);
  shape.lineTo(x2, -z1);
  shape.lineTo(x2, -z2);
  shape.lineTo(x1, -z2);
  shape.closePath();

  const margin = 0.08;
  for (const h of holes) {
    const hx1 = Math.max(x1 + margin, h.x - h.w / 2);
    const hx2 = Math.min(x2 - margin, h.x + h.w / 2);
    const hz1 = Math.max(z1 + margin, h.z - h.d / 2);
    const hz2 = Math.min(z2 - margin, h.z + h.d / 2);
    if (hx2 - hx1 > 0.12 && hz2 - hz1 > 0.12) {
      const holePath = new THREE.Path();
      holePath.moveTo(hx1, -hz1);
      holePath.lineTo(hx1, -hz2);
      holePath.lineTo(hx2, -hz2);
      holePath.lineTo(hx2, -hz1);
      holePath.closePath();
      shape.holes.push(holePath);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false
  });
  geo.rotateX(-Math.PI / 2);

  // Normalize UVs for world-scale tiling
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) * 0.25, pos.getZ(i) * 0.25);
  }

  const mesh = new THREE.Mesh(geo, material);
  mesh.position.y = floorElevation + yOffset - thickness;
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

// 建立單段牆體（可選門洞、示意窗戶、百葉）
function createWallSegment(wall, baseY, defaultHeight, thickness, mat, mats, isExterior) {
  const group = new THREE.Group();
  const dx = wall.x2 - wall.x1;
  const dz = wall.z2 - wall.z1;
  const len = Math.hypot(dx, dz);
  if (len < 0.1) return group;

  const angle = Math.atan2(dz, dx);
  const h = wall.height || defaultHeight;

  group.position.set(wall.x1, baseY, wall.z1);
  group.rotation.y = -angle;

  const doorW = 1.5;
  const doorH = 2.25;

  if (wall.doorAt !== undefined && len > doorW + 0.6) {
    const doorCenter = len * wall.doorAt;
    const leftLen = Math.max(0.2, doorCenter - doorW / 2);
    const rightStart = doorCenter + doorW / 2;
    const rightLen = Math.max(0.2, len - rightStart);

    // Left wall piece
    const gL = new THREE.BoxGeometry(leftLen, h, thickness);
    const mL = new THREE.Mesh(gL, mat);
    mL.position.set(leftLen / 2, h / 2, 0);
    mL.castShadow = true;
    mL.receiveShadow = true;
    group.add(mL);

    // Right wall piece
    const gR = new THREE.BoxGeometry(rightLen, h, thickness);
    const mR = new THREE.Mesh(gR, mat);
    mR.position.set(rightStart + rightLen / 2, h / 2, 0);
    mR.castShadow = true;
    mR.receiveShadow = true;
    group.add(mR);

    // Lintel above door
    const topH = Math.max(0.2, h - doorH);
    const gT = new THREE.BoxGeometry(doorW, topH, thickness);
    const mT = new THREE.Mesh(gT, mat);
    mT.position.set(doorCenter, doorH + topH / 2, 0);
    group.add(mT);

    // Generic schematic door frame & slightly ajar leaf (non-blocking)
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.08, doorH, thickness + 0.04), mats.doorFrame);
    frameL.position.set(doorCenter - doorW / 2 + 0.04, doorH / 2, 0);
    const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.08, doorH, thickness + 0.04), mats.doorFrame);
    frameR.position.set(doorCenter + doorW / 2 - 0.04, doorH / 2, 0);
    const frameT = new THREE.Mesh(new THREE.BoxGeometry(doorW, 0.08, thickness + 0.04), mats.doorFrame);
    frameT.position.set(doorCenter, doorH - 0.04, 0);
    group.add(frameL, frameR, frameT);

    // Ajar schematic door leaf
    const leafPivot = new THREE.Group();
    leafPivot.position.set(doorCenter - doorW / 2 + 0.08, 0, thickness / 2);
    leafPivot.rotation.y = -Math.PI * 0.42;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.72, doorH - 0.08, 0.05), mats.doorLeaf);
    leaf.position.set(doorW * 0.36, doorH / 2, 0);
    leafPivot.add(leaf);
    group.add(leafPivot);
  } else {
    const g = new THREE.BoxGeometry(len, h, thickness);
    const m = new THREE.Mesh(g, mat);
    m.position.set(len / 2, h / 2, 0);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }

  // Generic schematic windows on exterior walls (per user instruction: generic representation)
  if (isExterior && wall.windows && len > 3) {
    const count = wall.windows;
    for (let i = 0; i < count; i++) {
      const frac = (i + 0.5) / count;
      if (wall.doorAt !== undefined && Math.abs(frac - wall.doorAt) < 0.12) continue;
      const wx = len * frac;
      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.55, thickness + 0.06), mats.trimWhite);
      winFrame.position.set(wx, h * 0.52, 0);
      const winGlass = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.35, thickness + 0.09), mats.glass);
      winGlass.position.set(wx, h * 0.52, 0);
      group.add(winFrame, winGlass);
    }
  }

  // Generic louver vent representation
  if (isExterior && wall.louver && len > 4) {
    const louverW = Math.min(4.2, len * 0.42);
    const louverMesh = new THREE.Mesh(new THREE.BoxGeometry(louverW, 1.6, thickness + 0.08), mats.louver);
    louverMesh.position.set(len * 0.5, h * 0.52, 0);
    group.add(louverMesh);
  }

  // Floor horizontal white trim band matching rendering photos
  if (isExterior) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(len + 0.06, 0.16, thickness + 0.06), mats.trimWhite);
    trim.position.set(len / 2, h - 0.08, 0);
    group.add(trim);
  }

  return group;
}

// 建立符合《營造安全衛生設施標準》第 20 條的單段標準施工護欄
// 上欄杆 95cm、中欄杆 50cm、腳趾板 12cm、立柱間距 ≤ 2.0m
function createGuardrailRun(x1, z1, x2, z2, baseY, mats, options = {}) {
  const { yEnd = baseY, showNoStack = false, addSign = false, signMat = mats.railSign } = options;
  const group = new THREE.Group();
  const dx = x2 - x1;
  const dz = z2 - z1;
  const horizLen = Math.hypot(dx, dz);
  if (horizLen < 0.15) return group;

  const dy = yEnd - baseY;
  const slopeLen = Math.hypot(horizLen, dy);
  const yaw = Math.atan2(dz, dx);
  const pitch = Math.atan2(dy, horizLen);

  // Rail heights per Taiwan OSHA Art. 20
  const topH = 0.95;
  const midH = 0.5;
  const toeH = 0.12;
  const pipeRadius = 0.024; // 48mm steel pipe (≥ 38mm)

  // Posts spaced ≤ 2.0m
  const postCount = Math.max(2, Math.ceil(horizLen / 1.9) + 1);
  const postGeo = new THREE.CylinderGeometry(pipeRadius, pipeRadius, topH + 0.03, 8);
  const basePlateGeo = new THREE.BoxGeometry(0.12, 0.02, 0.12);

  for (let i = 0; i < postCount; i++) {
    const t = i / (postCount - 1);
    const px = x1 + dx * t;
    const pz = z1 + dz * t;
    const py = baseY + dy * t;
    const post = new THREE.Mesh(postGeo, mats.railPost);
    post.position.set(px, py + topH / 2, pz);
    post.castShadow = true;
    group.add(post);

    const bp = new THREE.Mesh(basePlateGeo, mats.coverClamp);
    bp.position.set(px, py + 0.01, pz);
    group.add(bp);
  }

  // Rails container oriented along run
  const railRun = new THREE.Group();
  railRun.position.set((x1 + x2) / 2, (baseY + yEnd) / 2, (z1 + z2) / 2);
  railRun.rotation.y = -yaw;
  railRun.rotation.z = pitch;

  const railGeo = new THREE.CylinderGeometry(pipeRadius, pipeRadius, slopeLen, 8);
  railGeo.rotateZ(Math.PI / 2);

  const topRail = new THREE.Mesh(railGeo, mats.railPipe);
  topRail.position.y = topH;
  topRail.castShadow = true;

  const midRail = new THREE.Mesh(railGeo, mats.railPipe);
  midRail.position.y = midH;
  midRail.castShadow = true;

  const toeGeo = new THREE.BoxGeometry(slopeLen, toeH, 0.025);
  const toeBoard = new THREE.Mesh(toeGeo, mats.toeBoard);
  toeBoard.position.y = toeH / 2 + 0.005;

  railRun.add(topRail, midRail, toeBoard);

  if (addSign && horizLen >= 1.2) {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.32), signMat);
    sign.position.set(0, 0.72, 0.04);
    railRun.add(sign);
    const signBack = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.32), signMat);
    signBack.position.set(0, 0.72, -0.04);
    signBack.rotation.y = Math.PI;
    railRun.add(signBack);
  }

  group.add(railRun);

  // Optional 2m no-stacking warning stripe indicator on floor
  if (showNoStack && Math.abs(dy) < 0.05 && horizLen >= 2.0) {
    const lineGeo = new THREE.PlaneGeometry(horizLen, 0.08);
    lineGeo.rotateX(-Math.PI / 2);
    const lineMesh = new THREE.Mesh(lineGeo, mats.noStackLine);
    lineMesh.position.set((x1 + x2) / 2, baseY + 0.015, (z1 + z2) / 2);
    lineMesh.rotation.y = -yaw;
    // Offset slightly inward is handled contextually; draw centerline indicator under rail
    group.add(lineMesh);
  }

  return group;
}

// 建立電梯井 RC 實牆（三面封閉 + 北側出入口牆面與一般雙開不鏽鋼電梯門）
function buildElevatorShaftEnclosure(op, floor, mats) {
  const group = new THREE.Group();
  const baseY = floor.elevation + (op.yOffset || 0);
  const h = floor.height;
  const { x, z, w, d } = op;
  const x1 = x - w / 2;
  const x2 = x + w / 2;
  const z1 = z - d / 2; // North face (elevator lobby entrance)
  const z2 = z + d / 2; // South face
  const thick = 0.22;

  // West, East, South solid RC shaft walls
  const westWall = new THREE.Mesh(new THREE.BoxGeometry(thick, h, d + thick), mats.shaftWall);
  westWall.position.set(x1, baseY + h / 2, z);
  westWall.castShadow = true;
  westWall.receiveShadow = true;

  const eastWall = new THREE.Mesh(new THREE.BoxGeometry(thick, h, d + thick), mats.shaftWall);
  eastWall.position.set(x2, baseY + h / 2, z);
  eastWall.castShadow = true;
  eastWall.receiveShadow = true;

  const southWall = new THREE.Mesh(new THREE.BoxGeometry(w + thick, h, thick), mats.shaftWall);
  southWall.position.set(x, baseY + h / 2, z2);
  southWall.castShadow = true;
  southWall.receiveShadow = true;

  group.add(westWall, eastWall, southWall);

  // North entrance wall with standard double-leaf stainless elevator door (1.30m W x 2.20m H)
  const doorW = Math.min(1.36, w - 0.8);
  const doorH = 2.2;
  const sideW = (w - doorW) / 2;

  const northLeft = new THREE.Mesh(new THREE.BoxGeometry(sideW, h, thick), mats.shaftWall);
  northLeft.position.set(x1 + sideW / 2, baseY + h / 2, z1);
  northLeft.castShadow = true;

  const northRight = new THREE.Mesh(new THREE.BoxGeometry(sideW, h, thick), mats.shaftWall);
  northRight.position.set(x2 - sideW / 2, baseY + h / 2, z1);
  northRight.castShadow = true;

  const topH = Math.max(0.2, h - doorH);
  const northTop = new THREE.Mesh(new THREE.BoxGeometry(doorW, topH, thick), mats.shaftWall);
  northTop.position.set(x, baseY + doorH + topH / 2, z1);
  northTop.castShadow = true;

  group.add(northLeft, northRight, northTop);

  // Elevator door stainless frame (jambs + transom)
  const frameThick = thick + 0.05;
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.1, doorH, frameThick), mats.elevDoorFrame);
  jambL.position.set(x - doorW / 2 + 0.05, baseY + doorH / 2, z1);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.1, doorH, frameThick), mats.elevDoorFrame);
  jambR.position.set(x + doorW / 2 - 0.05, baseY + doorH / 2, z1);
  const head = new THREE.Mesh(new THREE.BoxGeometry(doorW, 0.1, frameThick), mats.elevDoorFrame);
  head.position.set(x, baseY + doorH - 0.05, z1);

  // Two stainless steel sliding elevator door leaves with narrow center seam
  const leafW = (doorW - 0.22) / 2;
  const leafH = doorH - 0.1;
  const leafL = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.06), mats.elevDoorMetal);
  leafL.position.set(x - leafW / 2 - 0.01, baseY + leafH / 2, z1);
  const leafR = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.06), mats.elevDoorMetal);
  leafR.position.set(x + leafW / 2 + 0.01, baseY + leafH / 2, z1);

  // Dark center seam line between doors
  const seam = new THREE.Mesh(new THREE.BoxGeometry(0.02, leafH, 0.07), mats.elevPanelDark);
  seam.position.set(x, baseY + leafH / 2, z1);

  // Floor indicator panel above door + hall call button box on right jamb (facing north lobby -Z)
  const indicatorBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.04), mats.elevPanelDark);
  indicatorBox.position.set(x, baseY + doorH + 0.16, z1 - thick / 2 - 0.02);
  const indicatorLed = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.045), mats.elevLed);
  indicatorLed.position.set(x, baseY + doorH + 0.16, z1 - thick / 2 - 0.025);

  const callPanel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.04), mats.elevDoorFrame);
  callPanel.position.set(x + doorW / 2 + 0.16, baseY + 1.15, z1 - thick / 2 - 0.02);
  const btnUp = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.05), mats.elevLed);
  btnUp.position.set(x + doorW / 2 + 0.16, baseY + 1.2, z1 - thick / 2 - 0.025);
  const btnDn = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.05), mats.elevLed);
  btnDn.position.set(x + doorW / 2 + 0.16, baseY + 1.1, z1 - thick / 2 - 0.025);

  group.add(jambL, jambR, head, leafL, leafR, seam, indicatorBox, indicatorLed, callPanel, btnUp, btnDn);

  group.traverse((ch) => {
    if (ch.isMesh) ch.userData.openingId = op.id;
  });
  return group;
}

// 建立樓梯井三面貼合 RC 實牆（甲梯出入口在南、三面實牆在西/東/北；乙梯出入口在北、三面實牆在西/東/南）
function buildStairShaftEnclosure(x, z, w, d, baseY, height, mats, openingId, entranceSide = 'south') {
  const group = new THREE.Group();
  const thick = 0.2;
  const x1 = x - w / 2 - thick / 2;
  const x2 = x + w / 2 + thick / 2;
  const backZ = entranceSide === 'north' ? z + d / 2 + thick / 2 : z - d / 2 - thick / 2;
  const sideShiftZ = entranceSide === 'north' ? thick / 2 : -thick / 2;

  // West wall flush against west flight outer edge
  const westWall = new THREE.Mesh(new THREE.BoxGeometry(thick, height, d + thick), mats.shaftWall);
  westWall.position.set(x1, baseY + height / 2, z + sideShiftZ);
  westWall.castShadow = true;
  westWall.receiveShadow = true;

  // East wall flush against east flight outer edge
  const eastWall = new THREE.Mesh(new THREE.BoxGeometry(thick, height, d + thick), mats.shaftWall);
  eastWall.position.set(x2, baseY + height / 2, z + sideShiftZ);
  eastWall.castShadow = true;
  eastWall.receiveShadow = true;

  // Back wall flush against mid landing back edge (north for 甲梯, south for 乙梯)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(w + thick * 2, height, thick), mats.shaftWall);
  backWall.position.set(x, baseY + height / 2, backZ);
  backWall.castShadow = true;
  backWall.receiveShadow = true;

  group.add(westWall, eastWall, backWall);
  if (openingId) {
    group.traverse((ch) => {
      if (ch.isMesh) ch.userData.openingId = openingId;
    });
  }
  return group;
}

// 自動取得開口所在樓板的實際 yOffset，確保護蓋、護欄與紅框 100% 貼齊該處地面
function resolveOpeningYOffset(op, floor) {
  if (typeof op.yOffset === 'number') return op.yOffset;
  let px = op.x;
  let pz = op.z;
  if (op.kind === 'edge' && op.segments?.length) {
    px = (op.segments[0].x1 + op.segments[0].x2) / 2;
    pz = (op.segments[0].z1 + op.segments[0].z2) / 2;
  }
  if (typeof px === 'number' && typeof pz === 'number') {
    const hitSlab = floor.slabs.find(
      (s) => px >= s.x1 - 0.35 && px <= s.x2 + 0.35 && pz >= s.z1 - 0.35 && pz <= s.z2 + 0.35
    );
    if (hitSlab && typeof hitSlab.yOffset === 'number') return hitSlab.yOffset;
  }
  return 0;
}

// 建立單一開口的「防護前」與「防護後」兩組 3D 物件
function buildOpeningObjects(op, floor, mats) {
  const baseY = floor.elevation + resolveOpeningYOffset(op, floor);
  const root = new THREE.Group();
  root.userData = { openingId: op.id, floorId: floor.id, spaceId: op.spaceId };

  const unprotectedGroup = new THREE.Group();
  const protectedGroup = new THREE.Group();
  let shaftEnclosure = null;
  let railSubGroup = null;
  let netSubGroup = null;
  const hitMeshes = [];

  if (op.kind === 'edge' && op.segments) {
    // Special handling for B1F stair edges (B1F-OP-02 乙梯 entrance north, B1F-OP-03 甲梯 entrance south):
    if (op.id === 'B1F-OP-02' || op.id === 'B1F-OP-03') {
      const isStairA = op.id === 'B1F-OP-03';
      const sx = isStairA ? 19.0 : 46.2;
      const sz = isStairA ? 9.8 : 14.4;
      const sw = isStairA ? 2.8 : 3.4;
      const sd = isStairA ? 3.4 : 3.6;
      const entranceSide = isStairA ? 'south' : 'north';
      shaftEnclosure = buildStairShaftEnclosure(sx, sz, sw, sd, baseY, floor.height, mats, op.id, entranceSide);
      shaftEnclosure.traverse((ch) => {
        if (ch.isMesh) hitMeshes.push(ch);
      });
      root.add(shaftEnclosure);
      railSubGroup = new THREE.Group();
    }

    // 1. Unprotected edge: pulsing red danger strips + floating posts
    op.segments.forEach((seg, idx) => {
      const dx = seg.x2 - seg.x1;
      const dz = seg.z2 - seg.z1;
      const len = Math.hypot(dx, dz);
      const yaw = Math.atan2(dz, dx);

      const stripGeo = new THREE.BoxGeometry(len, 0.08, 0.24);
      const strip = new THREE.Mesh(stripGeo, mats.dangerGlow.clone());
      strip.position.set((seg.x1 + seg.x2) / 2, baseY + 0.04, (seg.z1 + seg.z2) / 2);
      strip.rotation.y = -yaw;
      strip.userData = { openingId: op.id, pulse: true };
      unprotectedGroup.add(strip);
      hitMeshes.push(strip);

      // Vertical translucent red danger curtain to make edge unmistakable
      const curtainGeo = new THREE.PlaneGeometry(len, 0.85);
      const curtain = new THREE.Mesh(curtainGeo, mats.dangerFill.clone());
      curtain.position.set((seg.x1 + seg.x2) / 2, baseY + 0.45, (seg.z1 + seg.z2) / 2);
      curtain.rotation.y = -yaw;
      curtain.userData = { openingId: op.id };
      unprotectedGroup.add(curtain);

      // 2. Protected edge: full Art. 20 guardrail
      const rail = createGuardrailRun(seg.x1, seg.z1, seg.x2, seg.z2, baseY, mats, {
        showNoStack: true,
        addSign: idx === 0
      });
      rail.traverse((ch) => {
        if (ch.isMesh) {
          ch.userData.openingId = op.id;
          hitMeshes.push(ch);
        }
      });
      if (railSubGroup) {
        railSubGroup.add(rail);
      } else {
        protectedGroup.add(rail);
      }
    });
    if (railSubGroup) {
      protectedGroup.add(railSubGroup);
    }
  } else {
    // Rectangular floor opening: hole, stair, or elevator
    const { x, z, w, d } = op;
    const x1 = x - w / 2;
    const x2 = x + w / 2;
    const z1 = z - d / 2;
    const z2 = z + d / 2;

    // --- UNPROTECTED VISUAL ---
    const frameThick = 0.09;
    const sides = [
      [x, z1, w + frameThick, frameThick],
      [x, z2, w + frameThick, frameThick],
      [x1, z, frameThick, d],
      [x2, z, frameThick, d]
    ];
    sides.forEach(([sx, sz, sw, sd]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.07, sd), mats.dangerGlow.clone());
      m.position.set(sx, baseY + 0.035, sz);
      m.userData = { openingId: op.id, pulse: true };
      unprotectedGroup.add(m);
      hitMeshes.push(m);
    });

    // Translucent danger plane inside hole (for clickable hit area + visual alert)
    const fillPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mats.dangerFill.clone());
    fillPlane.rotation.x = -Math.PI / 2;
    fillPlane.position.set(x, baseY + 0.015, z);
    fillPlane.userData = { openingId: op.id, pulse: true };
    unprotectedGroup.add(fillPlane);
    hitMeshes.push(fillPlane);

    // --- PROTECTED VISUAL ---
    if (op.protection === 'cover') {
      // 《營造安全衛生設施標準》第 21 條：黃色警告覆蓋板＋四角防位移固定壓片（底面密接貼齊樓板地面）
      const plateW = w + 0.16;
      const plateD = d + 0.16;
      const plateH = 0.026;
      const plateGeo = new THREE.BoxGeometry(plateW, plateH, plateD);
      const plate = new THREE.Mesh(plateGeo, mats.coverPlate);
      plate.position.set(x, baseY + plateH / 2, z);
      plate.castShadow = true;
      plate.receiveShadow = true;
      plate.userData = { openingId: op.id };
      protectedGroup.add(plate);
      hitMeshes.push(plate);

      // 4 anti-displacement anchor corner brackets seated flush on floor surface
      const clampH = 0.034;
      const clampGeo = new THREE.BoxGeometry(0.14, clampH, 0.14);
      [
        [x - plateW / 2 + 0.05, z - plateD / 2 + 0.05],
        [x + plateW / 2 - 0.05, z - plateD / 2 + 0.05],
        [x - plateW / 2 + 0.05, z + plateD / 2 - 0.05],
        [x + plateW / 2 - 0.05, z + plateD / 2 - 0.05]
      ].forEach(([cx, cz]) => {
        const c = new THREE.Mesh(clampGeo, mats.coverClamp);
        c.position.set(cx, baseY + clampH / 2, cz);
        protectedGroup.add(c);
      });
    } else if (op.protection === 'safety_net') {
      // 電梯井：實牆存在時顯示 RC 實牆＋一般雙開電梯門；取消實牆後改設四面臨時護欄＋井內防墜安全網
      shaftEnclosure = buildElevatorShaftEnclosure(op, floor, mats);
      shaftEnclosure.traverse((ch) => {
        if (ch.isMesh) hitMeshes.push(ch);
      });
      root.add(shaftEnclosure);

      railSubGroup = new THREE.Group();
      netSubGroup = new THREE.Group();

      // 《營造安全衛生設施標準》第 20 條：取消實牆後之電梯井四周臨時施工護欄
      const pad = 0.06;
      const edges = [
        [x1 - pad, z1 - pad, x2 + pad, z1 - pad, true],
        [x2 + pad, z1 - pad, x2 + pad, z2 + pad, false],
        [x2 + pad, z2 + pad, x1 - pad, z2 + pad, false],
        [x1 - pad, z2 + pad, x1 - pad, z1 - pad, false]
      ];
      edges.forEach(([ex1, ez1, ex2, ez2, sign]) => {
        const r = createGuardrailRun(ex1, ez1, ex2, ez2, baseY, mats, {
          addSign: sign,
          signMat: mats.elevSign
        });
        r.traverse((ch) => {
          if (ch.isMesh) {
            ch.userData.openingId = op.id;
            hitMeshes.push(ch);
          }
        });
        railSubGroup.add(r);
      });

      // 《營造安全衛生設施標準》第 22 條：電梯井內張掛防墜安全網
      const netGeo = new THREE.PlaneGeometry(w - 0.12, d - 0.12, 8, 8);
      netGeo.rotateX(-Math.PI / 2);
      const posAttr = netGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const nx = posAttr.getX(i) / (w / 2);
        const nz = posAttr.getZ(i) / (d / 2);
        const sag = -0.22 * (1 - nx * nx) * (1 - nz * nz);
        posAttr.setY(i, sag);
      }
      netGeo.computeVertexNormals();
      const netMesh = new THREE.Mesh(netGeo, mats.safetyNet);
      netMesh.position.set(x, baseY - 0.55, z);
      netMesh.userData = { openingId: op.id };
      netSubGroup.add(netMesh);
      hitMeshes.push(netMesh);

      const barH = 0.05;
      const rBars = [
        [x, z1 + 0.06, w - 0.1, barH],
        [x, z2 - 0.06, w - 0.1, barH],
        [x1 + 0.06, z, barH, d - 0.1],
        [x2 - 0.06, z, barH, d - 0.1]
      ];
      rBars.forEach(([bx, bz, bw, bd]) => {
        const bm = new THREE.Mesh(new THREE.BoxGeometry(bw, barH, bd), mats.netRope);
        bm.position.set(bx, baseY - 0.55, bz);
        netSubGroup.add(bm);
      });

      protectedGroup.add(railSubGroup, netSubGroup);
    } else {
      // Standard guardrail around big hole or stair well
      // For B1F elevator pit B06 -> solid elevator shaft enclosure
      // For all stair wells (1F~RF 甲梯/乙梯) -> solid 3-side RC walls flush with stair flights;
      // 甲梯 entrance on south (walls W/E/N), 乙梯 entrance on north (walls W/E/S)
      const isStairB = op.kind === 'stair' && op.x > 30;
      const stairEntrance = isStairB ? 'north' : 'south';
      if (op.id === 'B1F-OP-01') {
        shaftEnclosure = buildElevatorShaftEnclosure(op, floor, mats);
        shaftEnclosure.traverse((ch) => {
          if (ch.isMesh) hitMeshes.push(ch);
        });
        root.add(shaftEnclosure);
        railSubGroup = new THREE.Group();
      } else if (op.kind === 'stair') {
        shaftEnclosure = buildStairShaftEnclosure(x, z, w, d, baseY, floor.height, mats, op.id, stairEntrance);
        shaftEnclosure.traverse((ch) => {
          if (ch.isMesh) hitMeshes.push(ch);
        });
        root.add(shaftEnclosure);
        railSubGroup = new THREE.Group();
      }
      const pad = 0.06;
      const edges =
        op.kind === 'stair'
          ? isStairB
            ? [
                // 乙梯: leave north entrance open toward elevator lobby; guardrails on W, S, E when walls cancelled
                [x1 - pad, z2 + pad, x2 + pad, z2 + pad, true],
                [x2 + pad, z1 - pad, x2 + pad, z2 + pad, false],
                [x1 - pad, z2 + pad, x1 - pad, z1 - pad, false]
              ]
            : [
                // 甲梯: leave south entrance open toward lobby; guardrails on W, N, E when walls cancelled
                [x1 - pad, z1 - pad, x2 + pad, z1 - pad, true],
                [x2 + pad, z1 - pad, x2 + pad, z2 + pad, false],
                [x1 - pad, z2 + pad, x1 - pad, z1 - pad, false]
              ]
          : [
              [x1 - pad, z1 - pad, x2 + pad, z1 - pad, true],
              [x2 + pad, z1 - pad, x2 + pad, z2 + pad, false],
              [x2 + pad, z2 + pad, x1 - pad, z2 + pad, false],
              [x1 - pad, z2 + pad, x1 - pad, z1 - pad, false]
            ];

      edges.forEach(([ex1, ez1, ex2, ez2, sign]) => {
        const r = createGuardrailRun(ex1, ez1, ex2, ez2, baseY, mats, {
          addSign: sign,
          signMat: mats.railSign
        });
        r.traverse((ch) => {
          if (ch.isMesh) {
            ch.userData.openingId = op.id;
            hitMeshes.push(ch);
          }
        });
        if (railSubGroup) {
          railSubGroup.add(r);
        } else {
          protectedGroup.add(r);
        }
      });
      if (railSubGroup) {
        protectedGroup.add(railSubGroup);
      }
    }
  }

  // Highlight ring (shown when selected)
  let highlightMesh;
  if (op.kind === 'edge' && op.segments) {
    const seg = op.segments[0];
    const cx = (seg.x1 + seg.x2) / 2;
    const cz = (seg.z1 + seg.z2) / 2;
    highlightMesh = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.75, 24), mats.highlight);
    highlightMesh.rotation.x = -Math.PI / 2;
    highlightMesh.position.set(cx, baseY + 1.15, cz);
  } else {
    highlightMesh = new THREE.Mesh(
      new THREE.BoxGeometry((op.w || 1) + 0.28, 0.14, (op.d || 1) + 0.28),
      mats.highlight
    );
    highlightMesh.position.set(op.x, baseY + 0.09, op.z);
  }
  highlightMesh.visible = false;

  root.add(unprotectedGroup, protectedGroup, highlightMesh);

  return {
    root,
    unprotectedGroup,
    protectedGroup,
    shaftEnclosure,
    railSubGroup,
    netSubGroup,
    highlightMesh,
    hitMeshes
  };
}

// 建立實心 RC 結構體雙折跑樓梯（甲梯、乙梯）與斜向臨時護欄，完全對照建築平面圖方向與上下跑順序：
// - 甲梯 (entranceSide='south'): 出入口在南、休息平台在北；東跑上行 (1→10 往北)，西跑續上 (11→21 往南接上層)
// - 乙梯 (entranceSide='north'): 出入口在北(面電梯廳)、休息平台在南；西跑上行 (1→10 往南)，東跑續上 (11→21 往北接上層)
function buildStairFlight(x, z, w, d, fromY, toY, slabThickness, mats, entranceSide = 'south') {
  const stairGroup = new THREE.Group();
  const railGroup = new THREE.Group();
  const totalH = toY - fromY;
  const halfH = totalH / 2;
  const stepsPerFlight = 10;

  const overlap = 0.06;
  const wellW = w + overlap * 2;
  const landingD = Math.max(0.95, d * 0.30);
  const flightLen = d - landingD + overlap;
  const centerGap = 0.12;
  const runW = (wellW - centerGap) / 2;
  const stepD = flightLen / stepsPerFlight;
  const stepH = halfH / stepsPerFlight;

  const isNorthEntrance = entranceSide === 'north';
  // Direction vector along Z from entrance toward mid-landing: +1 for 乙梯 (N→S), -1 for 甲梯 (S→N)
  const dirZ = isNorthEntrance ? 1 : -1;
  const entranceZ = isNorthEntrance ? z - d / 2 - overlap : z + d / 2 + overlap;
  const backZ = isNorthEntrance ? z + d / 2 + overlap : z - d / 2 - overlap;
  const landingFrontZ = backZ - dirZ * (landingD + overlap);

  // Per architectural plans A2-3~A2-6:
  // 甲梯 (south entrance): lower flight (上) is on EAST (+X), upper flight (下 from above) is on WEST (-X)
  // 乙梯 (north entrance): lower flight (上) is on WEST (-X), upper flight (下 from above) is on EAST (+X)
  const lowerX = isNorthEntrance ? x - (centerGap / 2 + runW / 2) : x + (centerGap / 2 + runW / 2);
  const upperX = isNorthEntrance ? x + (centerGap / 2 + runW / 2) : x - (centerGap / 2 + runW / 2);
  const lowerRailX = isNorthEntrance ? x - centerGap / 2 : x + centerGap / 2;
  const upperRailX = isNorthEntrance ? x + centerGap / 2 : x - centerGap / 2;

  // 1. Lower flight: starts flush at entranceZ (fromY) -> climbs toward landingFrontZ (fromY + halfH)
  for (let i = 0; i < stepsPerFlight; i++) {
    const riserTop = fromY + stepH * (i + 1);
    const stepBase = Math.max(fromY - slabThickness, riserTop - stepH - 0.32);
    const blockH = riserTop - stepBase;
    const step = new THREE.Mesh(new THREE.BoxGeometry(runW, blockH, stepD + 0.02), mats.stairStep);
    step.position.set(lowerX, stepBase + blockH / 2, entranceZ + dirZ * stepD * (i + 0.5));
    step.castShadow = true;
    step.receiveShadow = true;
    stairGroup.add(step);
  }

  // Structural sloped RC waist slab beneath lower flight
  const lowerDiag = Math.hypot(flightLen, halfH);
  const slopeAngle = Math.atan2(halfH, flightLen);
  const waistThick = 0.24;
  const lowerWaist = new THREE.Mesh(
    new THREE.BoxGeometry(runW, waistThick, lowerDiag + 0.25),
    mats.slabDark
  );
  lowerWaist.position.set(
    lowerX,
    fromY + halfH / 2 - waistThick * 0.45,
    (entranceZ + landingFrontZ) / 2
  );
  lowerWaist.rotation.x = -dirZ * slopeAngle;
  lowerWaist.castShadow = true;
  lowerWaist.receiveShadow = true;
  stairGroup.add(lowerWaist);

  // Lower start structural junction beam tying flush into lower floor slab
  const lowerStartBeam = new THREE.Mesh(
    new THREE.BoxGeometry(runW, slabThickness + 0.06, 0.28),
    mats.stairStep
  );
  lowerStartBeam.position.set(lowerX, fromY - (slabThickness + 0.06) / 2 + 0.02, entranceZ - dirZ * 0.06);
  stairGroup.add(lowerStartBeam);

  // 2. Mid landing structural RC slab (at backZ)
  const landingThick = 0.26;
  const fullLandingD = Math.abs(backZ - landingFrontZ) + 0.06;
  const landing = new THREE.Mesh(
    new THREE.BoxGeometry(wellW, landingThick, fullLandingD),
    mats.stairStep
  );
  landing.position.set(x, fromY + halfH - landingThick / 2, (backZ + landingFrontZ) / 2);
  landing.castShadow = true;
  landing.receiveShadow = true;
  stairGroup.add(landing);

  // Structural RC support beam under mid landing front edge
  const landingBeam = new THREE.Mesh(
    new THREE.BoxGeometry(wellW, 0.34, 0.24),
    mats.slabDark
  );
  landingBeam.position.set(x, fromY + halfH - 0.17, landingFrontZ);
  stairGroup.add(landingBeam);

  // 3. Upper flight: starts at landingFrontZ (fromY + halfH) -> climbs back to entranceZ (toY)
  for (let i = 0; i < stepsPerFlight; i++) {
    const riserTop = fromY + halfH + stepH * (i + 1);
    const stepBase = riserTop - stepH - 0.30;
    const blockH = riserTop - stepBase;
    const step = new THREE.Mesh(new THREE.BoxGeometry(runW, blockH, stepD + 0.02), mats.stairStep);
    step.position.set(upperX, stepBase + blockH / 2, landingFrontZ - dirZ * stepD * (i + 0.5));
    step.castShadow = true;
    step.receiveShadow = true;
    stairGroup.add(step);
  }

  // Structural sloped RC waist slab beneath upper flight
  const upperWaist = new THREE.Mesh(
    new THREE.BoxGeometry(runW, waistThick, lowerDiag + 0.28),
    mats.slabDark
  );
  upperWaist.position.set(
    upperX,
    fromY + halfH * 1.5 - waistThick * 0.45,
    (landingFrontZ + entranceZ) / 2
  );
  upperWaist.rotation.x = dirZ * slopeAngle;
  upperWaist.castShadow = true;
  upperWaist.receiveShadow = true;
  stairGroup.add(upperWaist);

  // Upper top landing structural header beam (flush at toY into upper floor slab)
  const upperHeader = new THREE.Mesh(
    new THREE.BoxGeometry(runW + 0.08, slabThickness + 0.08, 0.36),
    mats.stairStep
  );
  upperHeader.position.set(upperX, toY - (slabThickness + 0.08) / 2, entranceZ - dirZ * 0.08);
  upperHeader.castShadow = true;
  upperHeader.receiveShadow = true;
  stairGroup.add(upperHeader);

  // Solid structural curb along center spine between the two flights
  const spineCurb = new THREE.Mesh(
    new THREE.BoxGeometry(centerGap + 0.04, 0.22, flightLen + 0.1),
    mats.slabDark
  );
  spineCurb.position.set(x, fromY + halfH - 0.11, (landingFrontZ + entranceZ) / 2);
  stairGroup.add(spineCurb);

  // 4. Sloped temporary safety guardrails along inner open stair edges
  const lowerRail = createGuardrailRun(
    lowerRailX, entranceZ + dirZ * 0.08,
    lowerRailX, landingFrontZ,
    fromY, mats,
    { yEnd: fromY + halfH }
  );
  const upperRail = createGuardrailRun(
    upperRailX, landingFrontZ,
    upperRailX, entranceZ + dirZ * 0.08,
    fromY + halfH, mats,
    { yEnd: toY }
  );
  railGroup.add(lowerRail, upperRail);

  return { stairGroup, railGroup };
}

// 輔助函式：沿水平線建立具閩南折線山牆與出挑瓦簷的斜屋頂段
// points: [[localX, topY_above_base], ...] 依序由起點到終點，沿法線方向(depthSign)往屋頂內側延伸屋坡
function createFoldedPitchedRoofSegment({
  originX,
  originZ,
  rotY = 0,
  baseY,
  points,
  wallThick = 0.28,
  roofDepth = 2.6,
  overhangFront = 0.75,
  overhangSide = 0.35,
  mats
}) {
  const segGroup = new THREE.Group();
  segGroup.position.set(originX, baseY, originZ);
  segGroup.rotation.y = rotY;

  // 1. Extruded gable parapet wall matching elevation polyline
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], 0);
  for (let i = 0; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.lineTo(points[points.length - 1][0], 0);
  shape.closePath();

  const gableGeo = new THREE.ExtrudeGeometry(shape, { depth: wallThick, bevelEnabled: false });
  const gableMesh = new THREE.Mesh(gableGeo, mats.lightGrey);
  gableMesh.position.z = -wallThick / 2;
  gableMesh.castShadow = true;
  gableMesh.receiveShadow = true;
  segGroup.add(gableMesh);

  // Subtle horizontal white cornice band near top of 4F parapet base
  const spanLen = points[points.length - 1][0] - points[0][0];
  const baseBand = new THREE.Mesh(
    new THREE.BoxGeometry(spanLen + 0.12, 0.18, wallThick + 0.12),
    mats.trimWhite
  );
  baseBand.position.set(points[0][0] + spanLen / 2, 0.12, 0);
  segGroup.add(baseBand);

  // 2. Sloped roof planes along each folded ridge segment
  // Roof extends backward (-Z local into roof edge) by roofDepth and forward (+Z local exterior overhang) by overhangFront
  const totalDepth = roofDepth + overhangFront;
  const centerZ = (overhangFront - roofDepth) / 2;
  const tileThick = 0.18;

  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const segLen = Math.hypot(dx, dy);
    if (segLen < 0.2) continue;
    const angle = Math.atan2(dy, dx);
    const extraL = i === 0 ? overhangSide : 0.12;
    const extraR = i === points.length - 2 ? overhangSide : 0.12;
    const plateLen = segLen + extraL + extraR;
    const shiftAlong = (extraR - extraL) / 2;

    const roofPiece = new THREE.Group();
    roofPiece.position.set((x1 + x2) / 2, (y1 + y2) / 2, centerZ);
    roofPiece.rotation.z = angle;

    // Slight downward drainage pitch toward exterior (+Z local) for realistic pitched eaves!
    const pitchTilt = 0.16; // ~9 deg outward slope
    const slopePivot = new THREE.Group();
    slopePivot.rotation.x = pitchTilt;

    // Main slate/tile roof plane
    const tileMesh = new THREE.Mesh(
      new THREE.BoxGeometry(plateLen, tileThick, totalDepth),
      mats.roofTile
    );
    tileMesh.position.set(shiftAlong, tileThick / 2 + 0.04, 0);
    tileMesh.castShadow = true;
    tileMesh.receiveShadow = true;
    slopePivot.add(tileMesh);

    // Underside bright soffit ceiling
    const soffit = new THREE.Mesh(
      new THREE.BoxGeometry(plateLen - 0.08, 0.06, totalDepth - 0.08),
      mats.roofSoffit
    );
    soffit.position.set(shiftAlong, -0.02, 0);
    slopePivot.add(soffit);

    // Signature Lukang terracotta fascia trim along front & back eaves
    const frontFascia = new THREE.Mesh(
      new THREE.BoxGeometry(plateLen + 0.08, 0.22, 0.14),
      mats.terracotta
    );
    frontFascia.position.set(shiftAlong, 0.06, totalDepth / 2 + 0.02);
    slopePivot.add(frontFascia);

    const ridgeCap = new THREE.Mesh(
      new THREE.BoxGeometry(plateLen + 0.06, 0.14, 0.22),
      mats.terracotta
    );
    ridgeCap.position.set(shiftAlong, tileThick + 0.08, -totalDepth / 2 + 0.12);
    slopePivot.add(ridgeCap);

    roofPiece.add(slopePivot);
    segGroup.add(roofPiece);
  }

  return segGroup;
}

// 輔助函式：屋突單坡斜屋頂（依 A2-8 屋突頂板平面圖實際斜率建置）
function createPenthouseSlopedRoof(cx, cz, w, d, baseY, highY, lowY, slopeAxis, mats) {
  const group = new THREE.Group();
  const overhang = 0.52;
  const roofW = w + overhang * 2;
  const roofD = d + overhang * 2;
  const avgY = (highY + lowY) / 2;
  const rise = highY - lowY;

  // Wedge/trapezoid side walls closing the gap between flat penthouse top (baseY) and sloped roof
  const midH = Math.max(0.2, avgY - baseY);
  const filler = new THREE.Mesh(new THREE.BoxGeometry(w, midH, d), mats.midGrey);
  filler.position.set(cx, baseY + midH / 2, cz);
  group.add(filler);

  const roofPivot = new THREE.Group();
  roofPivot.position.set(cx, avgY, cz);
  if (slopeAxis === 'northToSouth') {
    // High at north (-Z), slopes down to south (+Z) — matches R06 (+2050 -> +1900)
    roofPivot.rotation.x = Math.atan2(rise, d);
  } else {
    // High at east (+X), slopes down to west (-X) — matches R07 (+2110 -> +2040)
    roofPivot.rotation.z = Math.atan2(rise, w);
  }

  const slab = new THREE.Mesh(new THREE.BoxGeometry(roofW, 0.22, roofD), mats.roofTile);
  slab.position.y = 0.11;
  slab.castShadow = true;
  slab.receiveShadow = true;

  const fasciaN = new THREE.Mesh(new THREE.BoxGeometry(roofW + 0.08, 0.24, 0.12), mats.terracotta);
  fasciaN.position.set(0, 0.08, -roofD / 2);
  const fasciaS = new THREE.Mesh(new THREE.BoxGeometry(roofW + 0.08, 0.24, 0.12), mats.terracotta);
  fasciaS.position.set(0, 0.08, roofD / 2);
  const fasciaW = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, roofD + 0.08), mats.terracotta);
  fasciaW.position.set(-roofW / 2, 0.08, 0);
  const fasciaE = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, roofD + 0.08), mats.terracotta);
  fasciaE.position.set(roofW / 2, 0.08, 0);

  roofPivot.add(slab, fasciaN, fasciaS, fasciaW, fasciaE);
  group.add(roofPivot);
  return group;
}

// 建立鹿港變電所屋頂折線斜屋頂飛簷造型（依 A3-1 西/南立面、A3-2 北/東立面、A2-8 屋突頂板圖建置）
function buildRoofParapetAccent(mats) {
  const group = new THREE.Group();
  const rfY = 17.0;

  // Low concrete curb 0.35m around main roof perimeter
  const curbSegs = [
    [10.9, 25.8, 58.45, 25.8],
    [58.45, 25.8, 58.45, 16.8],
    [58.45, 16.8, 49.45, 16.8],
    [49.45, 16.8, 49.45, 9.8],
    [36.8, 9.8, 36.8, 0.0],
    [36.8, 0.0, 20.95, 0.0],
    [20.95, 0.0, 20.95, 5.8],
    [10.9, 13.8, 10.9, 25.8]
  ];
  curbSegs.forEach(([x1, z1, x2, z2]) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const yaw = Math.atan2(z2 - z1, x2 - x1);
    const curb = new THREE.Mesh(new THREE.BoxGeometry(len, 0.35, 0.24), mats.lightGrey);
    curb.position.set((x1 + x2) / 2, rfY + 0.18, (z1 + z2) / 2);
    curb.rotation.y = -yaw;
    group.add(curb);
  });

  // 1. 南向立面（館前街側，Z = 25.8，面對 +Z）：A3-1 經典三段高低錯落折線斜屋頂
  // 西段（軸線 2→3）單坡上揚飛簷
  group.add(
    createFoldedPitchedRoofSegment({
      originX: 10.9,
      originZ: 25.8,
      rotY: 0,
      baseY: rfY,
      points: [
        [0.0, 1.95],
        [6.6, 1.35]
      ],
      roofDepth: 2.4,
      overhangFront: 0.75,
      mats
    })
  );

  // 中主段（軸線 3→7）不對稱雙坡大屋脊折線斜屋頂（最高點於軸線 4~5 間）
  group.add(
    createFoldedPitchedRoofSegment({
      originX: 17.5,
      originZ: 25.8,
      rotY: 0,
      baseY: rfY,
      points: [
        [0.0, 1.45],
        [7.6, 3.05],
        [22.3, 1.45]
      ],
      roofDepth: 2.8,
      overhangFront: 0.85,
      mats
    })
  );

  // 東段（軸線 7→9）呼應式雙坡折線斜屋頂
  group.add(
    createFoldedPitchedRoofSegment({
      originX: 39.8,
      originZ: 25.8,
      rotY: 0,
      baseY: rfY,
      points: [
        [0.0, 1.55],
        [11.8, 2.75],
        [18.65, 1.65]
      ],
      roofDepth: 2.6,
      overhangFront: 0.8,
      mats
    })
  );

  // 2. 北向立面（復興路171巷側，面對 -Z，rotY = Math.PI）：對應 A3-2 北向立面折線斜屋頂
  // 北翼 SC 室上方（軸線 4→6，X: 36.8 → 20.95, Z = 0.0）
  group.add(
    createFoldedPitchedRoofSegment({
      originX: 36.8,
      originZ: 0.0,
      rotY: Math.PI,
      baseY: rfY,
      points: [
        [0.0, 1.45],
        [9.8, 2.75],
        [15.85, 1.55]
      ],
      roofDepth: 2.5,
      overhangFront: 0.75,
      mats
    })
  );

  // 東段北緣（23kV GIS 室上方，X: 58.45 → 49.45, Z = 16.8）
  group.add(
    createFoldedPitchedRoofSegment({
      originX: 58.45,
      originZ: 16.8,
      rotY: Math.PI,
      baseY: rfY,
      points: [
        [0.0, 1.65],
        [9.0, 2.45]
      ],
      roofDepth: 2.1,
      overhangFront: 0.65,
      mats
    })
  );

  // 3. 西向立面（萬壽路側，X = 10.9, Z: 13.8 → 25.8，面對 -X，rotY = -Math.PI/2）
  group.add(
    createFoldedPitchedRoofSegment({
      originX: 10.9,
      originZ: 13.8,
      rotY: -Math.PI / 2,
      baseY: rfY,
      points: [
        [0.0, 1.45],
        [12.0, 1.95]
      ],
      roofDepth: 2.2,
      overhangFront: 0.7,
      mats
    })
  );

  // 4. 東向立面（復興路側，X = 58.45, Z: 25.8 → 16.8，面對 +X，rotY = Math.PI/2）
  group.add(
    createFoldedPitchedRoofSegment({
      originX: 58.45,
      originZ: 25.8,
      rotY: Math.PI / 2,
      baseY: rfY,
      points: [
        [0.0, 1.65],
        [9.0, 1.65]
      ],
      roofDepth: 2.2,
      overhangFront: 0.7,
      mats
    })
  );

  // 5. 兩座屋突單坡斜屋頂（依 A2-8 屋突頂板實際標高）
  // 甲梯屋突 R06: 北高 +20.50m → 南低 +19.55m
  group.add(
    createPenthouseSlopedRoof(18.95, 9.8, 4.0, 8.0, 20.5, 21.15, 20.45, 'northToSouth', mats)
  );
  // 電梯/太陽能/乙梯屋突 R07: 東高 +21.35m → 西低 +20.60m
  group.add(
    createPenthouseSlopedRoof(45.12, 13.85, 8.65, 7.3, 20.5, 21.35, 20.6, 'eastToWest', mats)
  );

  // 6. 1F 西側文康室單層屋頂收邊飾帶（對應入口照片紅磚牆上方橘紅陶瓦線條）
  const westTrimSegs = [
    [0, 13.8, 10.9, 13.8],
    [0, 13.8, 0, 25.8],
    [0, 25.8, 10.9, 25.8]
  ];
  westTrimSegs.forEach(([x1, z1, x2, z2]) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const yaw = Math.atan2(z2 - z1, x2 - x1);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(len + 0.2, 0.26, 0.36), mats.terracotta);
    trim.position.set((x1 + x2) / 2, 4.38, (z1 + z2) / 2);
    trim.rotation.y = -yaw;
    group.add(trim);
  });

  return group;
}

// 將外牆線段裁切至該樓層實際有樓板支撐的區段（避免 2F 挑空無樓板處出現懸空護欄）
function clipWallToSlabs(w, slabs) {
  const tol = 0.35;
  const isHoriz = Math.abs(w.z2 - w.z1) < 0.05;
  const intervals = [];

  if (isHoriz) {
    const z = (w.z1 + w.z2) / 2;
    const minX = Math.min(w.x1, w.x2);
    const maxX = Math.max(w.x1, w.x2);
    for (const s of slabs) {
      if (z >= s.z1 - tol && z <= s.z2 + tol) {
        const a = Math.max(minX, s.x1);
        const b = Math.min(maxX, s.x2);
        if (b - a > 0.3) intervals.push([a, b]);
      }
    }
    intervals.sort((p, q) => p[0] - q[0]);
    const merged = [];
    for (const iv of intervals) {
      if (!merged.length || iv[0] > merged[merged.length - 1][1] + 0.1) {
        merged.push([...iv]);
      } else {
        merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], iv[1]);
      }
    }
    return merged.map(([a, b]) => ({ x1: a, z1: z, x2: b, z2: z }));
  } else {
    const x = (w.x1 + w.x2) / 2;
    const minZ = Math.min(w.z1, w.z2);
    const maxZ = Math.max(w.z1, w.z2);
    for (const s of slabs) {
      if (x >= s.x1 - tol && x <= s.x2 + tol) {
        const a = Math.max(minZ, s.z1);
        const b = Math.min(maxZ, s.z2);
        if (b - a > 0.3) intervals.push([a, b]);
      }
    }
    intervals.sort((p, q) => p[0] - q[0]);
    const merged = [];
    for (const iv of intervals) {
      if (!merged.length || iv[0] > merged[merged.length - 1][1] + 0.1) {
        merged.push([...iv]);
      } else {
        merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], iv[1]);
      }
    }
    return merged.map(([a, b]) => ({ x1: x, z1: a, x2: x, z2: b }));
  }
}

export function buildLukangBuildingScene(scene) {
  const mats = makeMaterials();
  const buildingRoot = new THREE.Group();
  const floorGroups = {};
  const exteriorWallGroups = {};
  const exteriorEdgeGroups = {};
  const openingMap = {};
  const stairRailGroups = [];
  const labelSprites = [];
  const allHitMeshes = [];

  // 1. Ground plane & B1F basement floor (gives real 5.0m drop depth beneath 1F openings!)
  const siteGroup = new THREE.Group();

  // Surroundings ground at GL = 0.00 (outside building footprint)
  // Matches site plan: West 萬壽路(8m), South 館前街(6m), East 復興路(11m), NE 復興路171巷
  const roadMat = new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.9 });
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.88 });
  const lawnMat = new THREE.MeshStandardMaterial({ color: '#6d915c', roughness: 0.95 });
  const neighborMat = new THREE.MeshStandardMaterial({ color: '#e7e0c9', roughness: 0.92 });
  const laneLineMat = new THREE.MeshBasicMaterial({ color: '#f8fafc', transparent: true, opacity: 0.7 });

  // Base outer ground strips around building footprint (leave building interior open for B1F drop!)
  const groundPieces = [
    [-40, -40, 145, 40, neighborMat],     // North outer
    [-40, 25.8, 145, 42, neighborMat],    // South outer
    [-40, 0, 40, 25.8, neighborMat],      // West outer
    [58.45, 0, 46.55, 25.8, neighborMat]  // East outer
  ];
  groundPieces.forEach(([gx, gz, gw, gd, gm]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(gw, gd), gm);
    m.rotation.x = -Math.PI / 2;
    m.position.set(gx + gw / 2, -0.04, gz + gd / 2);
    m.receiveShadow = true;
    siteGroup.add(m);
  });

  // Site courtyard / sidewalk apron around building
  const apronPieces = [
    [-6.0, 12.0, 6.0, 18.0, sidewalkMat],      // West entrance plaza
    [-6.0, 25.8, 74.0, 5.2, sidewalkMat],      // South sidewalk along 館前街
    [58.45, 8.0, 9.5, 17.8, sidewalkMat],      // East driveway toward 復興路
    [10.0, -14.0, 32.0, 14.0, sidewalkMat]     // North courtyard
  ];
  apronPieces.forEach(([ax, az, aw, ad, am]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(aw, ad), am);
    m.rotation.x = -Math.PI / 2;
    m.position.set(ax + aw / 2, -0.02, az + ad / 2);
    m.receiveShadow = true;
    siteGroup.add(m);
  });

  // Helper to place a road strip + center dashed line + ground road-name marking + upright label
  const addRoad = (x1, z1, x2, z2, width, label, subText, labelT = 0.5) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const yaw = Math.atan2(dz, dx);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;

    const road = new THREE.Mesh(new THREE.PlaneGeometry(len, width), roadMat);
    road.rotation.x = -Math.PI / 2;
    road.rotation.z = -yaw;
    road.position.set(cx, 0.0, cz);
    road.receiveShadow = true;
    siteGroup.add(road);

    // Road edge lines
    [-width / 2 + 0.25, width / 2 - 0.25].forEach((off) => {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.14), laneLineMat);
      line.rotation.x = -Math.PI / 2;
      line.rotation.z = -yaw;
      line.position.set(cx - Math.sin(yaw) * off, 0.015, cz + Math.cos(yaw) * off);
      siteGroup.add(line);
    });

    // Ground painted road name plate (large, high-visibility lettering sized to fit road width)
    const lx = x1 + dx * labelT;
    const lz = z1 + dz * labelT;
    const signTex = createRoadSignTexture(label, subText);
    const plateH = Math.max(4.4, Math.min(width * 0.92, 6.2));
    const plateW = plateH * 4.0;
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(plateW, plateH),
      new THREE.MeshBasicMaterial({ map: signTex, transparent: true })
    );
    plate.rotation.x = -Math.PI / 2;
    // Keep text upright when viewing from south/west
    let textRot = -yaw;
    if (textRot > Math.PI / 2) textRot -= Math.PI;
    if (textRot < -Math.PI / 2) textRot += Math.PI;
    plate.rotation.z = textRot;
    plate.position.set(lx, 0.03, lz);
    siteGroup.add(plate);
  };

  // 1. 西側：萬壽路 (8m) — runs N-S at X = -10.5
  addRoad(-10.5, -36, -10.5, 44, 8.0, '萬壽路', '(8m・西側大門)', 0.62);

  // 2. 南側：館前街 (6m) — runs E-W at Z = 34.0
  addRoad(-32, 34.0, 92, 34.0, 6.0, '館前街', '(6m・南側)', 0.48);

  // 3. 東側：復興路 (11m) — runs N-S at X = 73.5
  addRoad(73.5, -24, 73.5, 46, 11.0, '復興路', '(11m・東側)', 0.62);

  // 4. 東北側：復興路171巷 — diagonal lane along NE boundary (from NW toward East 復興路)
  addRoad(2.0, -28.0, 72.0, 12.5, 5.2, '復興路171巷', '(東北側)', 0.45);

  // Green landscape border strips along south & north site edges
  const greenStrip = new THREE.Mesh(new THREE.PlaneGeometry(60, 1.8), lawnMat);
  greenStrip.rotation.x = -Math.PI / 2;
  greenStrip.position.set(29.0, 0.005, 27.6);
  siteGroup.add(greenStrip);

  // North compass marker on ground
  const northSprite = createLabelSprite('⬆ N 北方', 'rgba(14, 116, 144, 0.9)', '#7dd3fc');
  northSprite.scale.set(3.6, 0.82, 1);
  northSprite.position.set(-2.5, 2.2, -16.0);
  siteGroup.add(northSprite);

  // Raft foundation bottom slab at Y = -6.40m (matches A4-1 section -640cm)
  // Gives real depth beneath B1F elevator pit (-5.45m), sump pits, and water-level monitoring manholes!
  const raftFloor = new THREE.Mesh(new THREE.BoxGeometry(58.6, 0.35, 26.0), mats.slabDark);
  raftFloor.position.set(29.22, -6.58, 12.9);
  raftFloor.receiveShadow = true;
  siteGroup.add(raftFloor);

  // Subtle raft foundation grid lines so looking down through B1F pits conveys real 2.0m depth
  const raftGrid = new THREE.GridHelper(60, 30, 0x94a3b8, 0x334155);
  raftGrid.position.set(29.2, -6.38, 12.9);
  siteGroup.add(raftGrid);

  // Axis grid labels on ground
  BUILDING_META.gridX.forEach((g) => {
    const sp = createLabelSprite(`軸線 ${g.label}`, 'rgba(15,23,42,0.75)', '#94a3b8');
    sp.scale.set(2.0, 0.45, 1);
    sp.position.set(g.pos, 0.35, -1.6);
    siteGroup.add(sp);
  });

  buildingRoot.add(siteGroup);

  // 2. Build each floor (1F, 2F, 3F, 4F, RF)
  FLOORS.forEach((floor, fIdx) => {
    const fGroup = new THREE.Group();
    fGroup.name = floor.id;
    const extGroup = new THREE.Group();

    // Collect floor hole openings for slab perforation
    const floorHoles = floor.openings.filter((o) => o.kind !== 'edge');

    // Slabs with real holes!
    floor.slabs.forEach((slab) => {
      const slabMesh = createSlabWithHoles(slab, floorHoles, floor.elevation, floor.slabThickness, mats.slab);
      fGroup.add(slabMesh);
    });

    // Structural RC columns along main grid intersections inside slabs (skip open 2F terrace roof where there is no 3F above)
    const colGeo = new THREE.BoxGeometry(0.65, floor.height, 0.65);
    BUILDING_META.gridX.forEach((gx) => {
      BUILDING_META.gridZ.forEach((gz) => {
        if (floor.id === '2F' && gx.pos < 10.5) return;
        const inside = floor.slabs.some(
          (s) => gx.pos >= s.x1 - 0.1 && gx.pos <= s.x2 + 0.1 && gz.pos >= s.z1 - 0.1 && gz.pos <= s.z2 + 0.1
        );
        if (inside && floor.id !== 'RF') {
          const col = new THREE.Mesh(colGeo, mats.interiorWall);
          col.position.set(gx.pos, floor.elevation + floor.height / 2, gz.pos);
          col.castShadow = true;
          fGroup.add(col);
        }
      });
    });

    // Exterior walls + corresponding temporary edge guardrails (shown only when exterior walls are cancelled/hidden)
    const extEdgeRoot = new THREE.Group();
    const extEdgeProtected = new THREE.Group();
    const extEdgeUnprotected = new THREE.Group();

    floor.exteriorWalls.forEach((w, wIdx) => {
      const mat =
        w.style === 'red_brick'
          ? mats.redBrick
          : w.style === 'mid_grey'
          ? mats.midGrey
          : mats.lightGrey;
      const wallY = floor.elevation + (w.yOffset || 0);
      const wallObj = createWallSegment(w, wallY, floor.height, 0.24, mat, mats, true);
      extGroup.add(wallObj);

      // Build slab-edge temporary guardrail along every exterior wall supported by a floor slab
      // (1F–4F; RF already has full perimeter RF-OP-01)
      if (floor.id !== 'RF') {
        const clippedSegs = clipWallToSlabs(w, floor.slabs);
        clippedSegs.forEach((seg, sIdx) => {
          const dx = seg.x2 - seg.x1;
          const dz = seg.z2 - seg.z1;
          const len = Math.hypot(dx, dz);
          if (len < 0.3) return;
          const yaw = Math.atan2(dz, dx);

          // Protected: Art. 20 temporary guardrail (95cm top, 50cm mid, 12cm toe board)
          const rail = createGuardrailRun(seg.x1, seg.z1, seg.x2, seg.z2, wallY, mats, {
            showNoStack: false,
            addSign: (wIdx === 0 && sIdx === 0) || len > 16
          });
          extEdgeProtected.add(rail);

          // Unprotected: pulsing red fall-risk border + danger curtain
          const strip = new THREE.Mesh(
            new THREE.BoxGeometry(len, 0.08, 0.24),
            mats.dangerGlow.clone()
          );
          strip.position.set((seg.x1 + seg.x2) / 2, wallY + 0.04, (seg.z1 + seg.z2) / 2);
          strip.rotation.y = -yaw;
          strip.userData = { pulse: true };
          extEdgeUnprotected.add(strip);

          const curtain = new THREE.Mesh(
            new THREE.PlaneGeometry(len, 0.85),
            mats.dangerFill.clone()
          );
          curtain.position.set((seg.x1 + seg.x2) / 2, wallY + 0.45, (seg.z1 + seg.z2) / 2);
          curtain.rotation.y = -yaw;
          extEdgeUnprotected.add(curtain);
        });
      }
    });

    extEdgeRoot.add(extEdgeProtected, extEdgeUnprotected);
    extEdgeRoot.visible = false;
    fGroup.add(extEdgeRoot);
    exteriorEdgeGroups[floor.id] = {
      root: extEdgeRoot,
      protectedGroup: extEdgeProtected,
      unprotectedGroup: extEdgeUnprotected
    };

    // Interior partition walls (semi-height or full with wide doorways for easy walk-through)
    floor.interiorWalls.forEach((w) => {
      const wallObj = createWallSegment(w, floor.elevation, floor.height - 0.25, 0.16, mats.interiorWall, mats, false);
      fGroup.add(wallObj);
    });

    // Stairs connecting down to previous floor (B1F is bottom habitable level, so stairs start from 1F→B1F up to RF→4F)
    // 甲梯: entrance on SOUTH (walls W/E/N, east flight UP, west flight DOWN)
    // 乙梯: entrance on NORTH toward elevator lobby (walls W/E/S, west flight UP, east flight DOWN)
    if (fIdx > 0) {
      const prevElev = FLOORS[fIdx - 1].elevation;
      const stairA = buildStairFlight(19.0, 9.8, 2.8, 3.4, prevElev, floor.elevation, floor.slabThickness, mats, 'south');
      const stairB = buildStairFlight(46.2, 14.4, 3.4, 3.6, prevElev, floor.elevation, floor.slabThickness, mats, 'north');
      fGroup.add(stairA.stairGroup, stairB.stairGroup, stairA.railGroup, stairB.railGroup);
      stairRailGroups.push({ floorId: floor.id, group: stairA.railGroup });
      stairRailGroups.push({ floorId: floor.id, group: stairB.railGroup });
    }

    // Space floating name labels
    floor.spaces.forEach((sp) => {
      const cx = (sp.bounds.x1 + sp.bounds.x2) / 2;
      const cz = (sp.bounds.z1 + sp.bounds.z2) / 2;
      const lbl = createLabelSprite(`${floor.id} ${sp.name}`, 'rgba(15, 23, 42, 0.82)', '#38bdf8');
      lbl.position.set(cx, floor.elevation + 2.75, cz);
      fGroup.add(lbl);
      labelSprites.push({ floorId: floor.id, sprite: lbl });
    });

    // Openings (unprotected + protected groups)
    floor.openings.forEach((op) => {
      const built = buildOpeningObjects(op, floor, mats);
      fGroup.add(built.root);
      openingMap[op.id] = { ...built, data: op, floor };
      allHitMeshes.push(...built.hitMeshes);
    });

    // Roof decorative terracotta parapet accent on RF
    if (floor.id === 'RF') {
      const accent = buildRoofParapetAccent(mats);
      extGroup.add(accent);
    }

    fGroup.add(extGroup);
    floorGroups[floor.id] = fGroup;
    exteriorWallGroups[floor.id] = extGroup;
    buildingRoot.add(fGroup);
  });

  // B1F Water tank B07, 2F Water tank 207 & RF Water tank R08 schematic boxes
  const tankMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.4, metalness: 0.5 });
  const tankB1F = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.0, 2.2), tankMat);
  tankB1F.position.set(24.2, -4.4 + 1.0, 2.8);
  floorGroups['B1F'].add(tankB1F);

  const tank2F = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 2.2), tankMat);
  tank2F.position.set(7.6, 4.4 + 0.9, 21.8);
  floorGroups['2F'].add(tank2F);

  const tankRF = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.0, 2.4), tankMat);
  tankRF.position.set(24.5, 17.0 + 1.0, 9.0);
  floorGroups['RF'].add(tankRF);

  scene.add(buildingRoot);

  return {
    buildingRoot,
    floorGroups,
    exteriorWallGroups,
    exteriorEdgeGroups,
    openingMap,
    stairRailGroups,
    labelSprites,
    allHitMeshes,
    mats
  };
}
