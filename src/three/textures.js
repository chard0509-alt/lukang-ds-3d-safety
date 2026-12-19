import * as THREE from 'three';

function createCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function createBrickTexture(baseColor, mortarColor, variation = 14) {
  const c = createCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = mortarColor;
  ctx.fillRect(0, 0, 256, 256);

  const rows = 8;
  const cols = 4;
  const rowH = 256 / rows;
  const colW = 256 / cols;

  // Parse base RGB
  const col = new THREE.Color(baseColor);
  const r0 = Math.round(col.r * 255);
  const g0 = Math.round(col.g * 255);
  const b0 = Math.round(col.b * 255);

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW / 2);
    for (let k = -1; k <= cols; k++) {
      const x = k * colW + offset;
      const y = r * rowH;
      const d = ((r * 31 + k * 17) % 11) - 5;
      const rr = Math.min(255, Math.max(0, r0 + d * (variation / 5)));
      const gg = Math.min(255, Math.max(0, g0 + d * (variation / 5)));
      const bb = Math.min(255, Math.max(0, b0 + d * (variation / 5)));
      ctx.fillStyle = `rgb(${rr|0},${gg|0},${bb|0})`;
      ctx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createConcreteTexture() {
  const c = createCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c9ccd1';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle concrete noise & grid
  for (let i = 0; i < 1600; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const v = 185 + ((i * 29) % 30);
    ctx.fillStyle = `rgba(${v},${v},${v + 2},0.35)`;
    ctx.fillRect(x, y, 3, 3);
  }
  ctx.strokeStyle = 'rgba(120, 128, 138, 0.28)';
  ctx.lineWidth = 1;
  for (let g = 0; g <= 256; g += 64) {
    ctx.beginPath();
    ctx.moveTo(g, 0);
    ctx.lineTo(g, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, g);
    ctx.lineTo(256, g);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHazardStripeTexture(colorA = '#facc15', colorB = '#18181b') {
  const c = createCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = colorA;
  ctx.fillRect(0, 0, 128, 128);

  ctx.fillStyle = colorB;
  const stripeW = 24;
  for (let i = -128; i < 256; i += stripeW * 2) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + stripeW, 0);
    ctx.lineTo(i + stripeW - 128, 128);
    ctx.lineTo(i - 128, 128);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCoverPlateTexture() {
  const c = createCanvas(512, 256);
  const ctx = c.getContext('2d');

  // 職安法第 21 條：表面漆以黃色並書以警告訊息
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 0, 512, 256);

  // Black border with hazard diagonal corners
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 16;
  ctx.strokeRect(12, 12, 488, 232);

  // Inner subtle anti-slip diamond pattern
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let y = 28; y < 228; y += 20) {
    for (let x = 28; x < 484; x += 28) {
      ctx.fillRect(x, y, 8, 3);
    }
  }

  // Warning text
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 54px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⚠ 開口危險 嚴禁掀開', 256, 108);

  ctx.font = 'bold 28px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
  ctx.fillStyle = '#991b1b';
  ctx.fillText('職安護蓋・禁止堆放重物（第21條）', 256, 174);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSafetyNetTexture() {
  const c = createCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  // Semi-transparent green mesh background
  ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
  ctx.fillRect(0, 0, 256, 256);

  // Diamond safety net cords (CNS 14252)
  ctx.strokeStyle = '#059669';
  ctx.lineWidth = 4;
  const step = 32;
  for (let i = -256; i <= 512; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i, 256);
    ctx.lineTo(i + 256, 0);
    ctx.stroke();
  }

  // Edge rope border
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 10;
  ctx.strokeRect(4, 4, 248, 248);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWarningSignTexture(title, subtitle, bgColor = '#ef4444', textColor = '#ffffff') {
  const c = createCanvas(384, 160);
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 384, 160);
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 368, 144);

  ctx.fillStyle = textColor;
  ctx.font = 'bold 42px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 192, 62);

  ctx.font = 'bold 26px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
  ctx.fillStyle = '#fef08a';
  ctx.fillText(subtitle, 192, 114);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRoofTileTexture(baseColor = '#4b525c', ribColor = '#333840') {
  const c = createCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 256);

  // Horizontal tile course seams
  ctx.strokeStyle = 'rgba(20, 24, 30, 0.45)';
  ctx.lineWidth = 3;
  for (let y = 0; y <= 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  // Vertical ribbed roof tile flutes (Min-Nan / modern slate tile feel)
  for (let x = 0; x < 256; x += 24) {
    ctx.fillStyle = ribColor;
    ctx.fillRect(x, 0, 7, 256);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(x + 7, 0, 4, 256);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRoadSignTexture(roadName, subText = '') {
  const c = createCanvas(1024, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 256);

  // Subtle dark road-marking pill for crisp readability on asphalt
  ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  ctx.beginPath();
  ctx.roundRect(14, 14, 996, 228, 30);
  ctx.fill();
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 124px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(roadName, 512, subText ? 96 : 128);

  if (subText) {
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 54px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
    ctx.fillText(subText, 512, 192);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLabelSprite(text, bgColor = 'rgba(15, 23, 42, 0.88)', borderColor = '#38bdf8') {
  const c = createCanvas(768, 160);
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.roundRect(10, 10, 748, 140, 28);
  ctx.fill();

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 7;
  ctx.stroke();

  // Larger crisp lettering (+2 sizes) with automatic fit for long space names
  let fontSize = 62;
  ctx.font = `bold ${fontSize}px "Microsoft JhengHei", "Noto Sans TC", sans-serif`;
  while (ctx.measureText(text).width > 700 && fontSize > 34) {
    fontSize -= 4;
    ctx.font = `bold ${fontSize}px "Microsoft JhengHei", "Noto Sans TC", sans-serif`;
  }

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 384, 82);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(5.4, 1.15, 1);
  sprite.renderOrder = 10;
  return sprite;
}
