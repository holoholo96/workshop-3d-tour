import * as THREE from 'three';

export interface MaterialTextureSet {
  map: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
  bumpMap?: THREE.CanvasTexture;
}

export interface WorkshopTextures {
  epoxyFloor: MaterialTextureSet;
  concreteFloor: MaterialTextureSet;
  ceramicTileFloor: MaterialTextureSet;
  ceramicTileWall: MaterialTextureSet;
  asphaltCourtyard: MaterialTextureSet;
  apronConcrete: MaterialTextureSet;
  sandwichPanel: MaterialTextureSet;
  blackSandwichPanel: MaterialTextureSet;
  interiorWall: MaterialTextureSet;
  concreteWall: MaterialTextureSet;
  acousticFoam: MaterialTextureSet;
  hazardStripe: THREE.CanvasTexture;
  brushedSteel: MaterialTextureSet;
  woodDoor: MaterialTextureSet;
  galvanizedMetal: MaterialTextureSet;
  skylightPanel: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to create 2D canvas context for procedural texture');
  }
  return [canvas, ctx];
}

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildEpoxyFloor(): MaterialTextureSet {
  const size = 512;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const rand = seededRandom(101);

  ctxMap.fillStyle = '#c9d4e0';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#484848'; // Smooth industrial satin resin (~0.28 roughness)
  ctxRough.fillRect(0, 0, size, size);

  // Subtle resin clouding
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 75;
    const grad = ctxMap.createRadialGradient(x, y, 2, x, y, r);
    const tone = rand() > 0.5 ? 'rgba(220, 232, 245, 0.08)' : 'rgba(155, 172, 192, 0.08)';
    grad.addColorStop(0, tone);
    grad.addColorStop(1, 'rgba(200, 212, 224, 0)');
    ctxMap.fillStyle = grad;
    ctxMap.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine anti-slip quartz speckle
  for (let i = 0; i < 1800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const s = 1 + rand() * 1.6;
    const v = rand();
    ctxMap.fillStyle =
      v > 0.65
        ? 'rgba(244, 248, 252, 0.28)'
        : v > 0.3
          ? 'rgba(130, 145, 165, 0.22)'
          : 'rgba(90, 105, 125, 0.16)';
    ctxMap.fillRect(x, y, s, s);
    ctxRough.fillStyle = v > 0.5 ? 'rgba(95, 95, 95, 0.25)' : 'rgba(55, 55, 55, 0.25)';
    ctxRough.fillRect(x, y, s, s);
  }

  // Expansion joint lines (2x2m tile feel)
  ctxMap.strokeStyle = 'rgba(108, 122, 140, 0.52)';
  ctxMap.lineWidth = 2;
  ctxMap.strokeRect(1, 1, size - 2, size - 2);
  ctxMap.beginPath();
  ctxMap.moveTo(size / 2, 0);
  ctxMap.lineTo(size / 2, size);
  ctxMap.moveTo(0, size / 2);
  ctxMap.lineTo(size, size / 2);
  ctxMap.stroke();

  ctxRough.strokeStyle = '#a0a0a0';
  ctxRough.lineWidth = 2;
  ctxRough.strokeRect(1, 1, size - 2, size - 2);

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
  };
}

function buildConcreteFloor(): MaterialTextureSet {
  const size = 512;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const [cBump, ctxBump] = makeCanvas(size, size);
  const rand = seededRandom(202);

  ctxMap.fillStyle = '#8b9199';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#c8c8c8'; // Matte (~0.78)
  ctxRough.fillRect(0, 0, size, size);
  ctxBump.fillStyle = '#808080';
  ctxBump.fillRect(0, 0, size, size);

  // Trowel mottling
  for (let i = 0; i < 120; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 20 + rand() * 65;
    const g = ctxMap.createRadialGradient(x, y, 4, x, y, r);
    const shade = Math.floor(118 + rand() * 38);
    g.addColorStop(0, `rgba(${shade}, ${shade + 2}, ${shade + 5}, 0.14)`);
    g.addColorStop(1, 'rgba(139, 145, 153, 0)');
    ctxMap.fillStyle = g;
    ctxMap.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine mineral grain
  for (let i = 0; i < 4500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const sz = 1 + rand() * 2;
    const dark = rand() > 0.5;
    ctxMap.fillStyle = dark ? 'rgba(65, 70, 76, 0.16)' : 'rgba(195, 200, 206, 0.14)';
    ctxMap.fillRect(x, y, sz, sz);
    ctxBump.fillStyle = dark ? 'rgba(95, 95, 95, 0.35)' : 'rgba(160, 160, 160, 0.35)';
    ctxBump.fillRect(x, y, sz, sz);
  }

  // Saw-cut control joints
  ctxMap.strokeStyle = 'rgba(55, 60, 68, 0.65)';
  ctxMap.lineWidth = 3;
  ctxMap.beginPath();
  ctxMap.moveTo(0, 1);
  ctxMap.lineTo(size, 1);
  ctxMap.moveTo(1, 0);
  ctxMap.lineTo(1, size);
  ctxMap.moveTo(0, size / 2);
  ctxMap.lineTo(size, size / 2);
  ctxMap.moveTo(size / 2, 0);
  ctxMap.lineTo(size / 2, size);
  ctxMap.stroke();

  ctxBump.strokeStyle = '#383838';
  ctxBump.lineWidth = 3;
  ctxBump.beginPath();
  ctxBump.moveTo(0, size / 2);
  ctxBump.lineTo(size, size / 2);
  ctxBump.moveTo(size / 2, 0);
  ctxBump.lineTo(size / 2, size);
  ctxBump.stroke();

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
    bumpMap: configureTexture(cBump, false),
  };
}

function buildCeramicTile(isWall: boolean): MaterialTextureSet {
  const size = 512;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const [cBump, ctxBump] = makeCanvas(size, size);
  const rand = seededRandom(isWall ? 303 : 304);

  const cols = isWall ? 4 : 4;
  const rows = isWall ? 8 : 4;
  const tileW = size / cols;
  const tileH = size / rows;
  const grout = 3;

  // Grout background
  ctxMap.fillStyle = isWall ? '#cbd5e1' : '#64748b';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#e0e0e0';
  ctxRough.fillRect(0, 0, size, size);
  ctxBump.fillStyle = '#404040';
  ctxBump.fillRect(0, 0, size, size);

  for (let r = 0; r < rows; r++) {
    const offsetX = isWall && r % 2 === 1 ? tileW * 0.5 : 0;
    for (let c = -1; c <= cols; c++) {
      const x = c * tileW + offsetX + grout * 0.5;
      const y = r * tileH + grout * 0.5;
      const w = tileW - grout;
      const h = tileH - grout;

      const tint = Math.floor((rand() - 0.5) * 10);
      if (isWall) {
        ctxMap.fillStyle = `rgb(${238 + tint}, ${243 + tint}, ${248 + tint})`;
      } else {
        ctxMap.fillStyle = `rgb(${186 + tint}, ${196 + tint}, ${208 + tint})`;
      }
      ctxMap.fillRect(x, y, w, h);

      // Subtle ceramic sheen highlight
      ctxMap.strokeStyle = 'rgba(255,255,255,0.45)';
      ctxMap.lineWidth = 1;
      ctxMap.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

      ctxRough.fillStyle = isWall ? '#323232' : '#585858';
      ctxRough.fillRect(x, y, w, h);
      ctxBump.fillStyle = '#c8c8c8';
      ctxBump.fillRect(x, y, w, h);
    }
  }

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
    bumpMap: configureTexture(cBump, false),
  };
}

function buildAsphaltCourtyard(): MaterialTextureSet {
  const size = 512;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const [cBump, ctxBump] = makeCanvas(size, size);
  const rand = seededRandom(404);

  ctxMap.fillStyle = '#333942';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#dcdcdc';
  ctxRough.fillRect(0, 0, size, size);
  ctxBump.fillStyle = '#808080';
  ctxBump.fillRect(0, 0, size, size);

  for (let i = 0; i < 45; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 24 + rand() * 64;
    const g = ctxMap.createRadialGradient(x, y, 4, x, y, r);
    const v = Math.floor(42 + rand() * 24);
    g.addColorStop(0, `rgba(${v}, ${v + 4}, ${v + 9}, 0.25)`);
    g.addColorStop(1, 'rgba(51, 57, 66, 0)');
    ctxMap.fillStyle = g;
    ctxMap.fillRect(x - r, y - r, r * 2, r * 2);
  }

  for (let i = 0; i < 8000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const sz = 1 + rand() * 1.8;
    const b = rand();
    ctxMap.fillStyle =
      b > 0.72
        ? 'rgba(130, 138, 148, 0.28)'
        : b > 0.35
          ? 'rgba(72, 78, 88, 0.32)'
          : 'rgba(22, 26, 32, 0.38)';
    ctxMap.fillRect(x, y, sz, sz);
    ctxBump.fillStyle = b > 0.5 ? 'rgba(180,180,180,0.4)' : 'rgba(75,75,75,0.4)';
    ctxBump.fillRect(x, y, sz, sz);
  }

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
    bumpMap: configureTexture(cBump, false),
  };
}

function buildApronConcrete(): MaterialTextureSet {
  const size = 256;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cBump, ctxBump] = makeCanvas(size, size);
  const rand = seededRandom(409);

  ctxMap.fillStyle = '#9aa1aa';
  ctxMap.fillRect(0, 0, size, size);
  ctxBump.fillStyle = '#808080';
  ctxBump.fillRect(0, 0, size, size);

  // Brushed concrete striations
  for (let y = 0; y < size; y += 2) {
    const v = Math.floor(142 + rand() * 22);
    ctxMap.fillStyle = `rgba(${v}, ${v + 3}, ${v + 7}, 0.22)`;
    ctxMap.fillRect(0, y, size, 1);
  }
  for (let i = 0; i < 1400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctxMap.fillStyle = rand() > 0.5 ? 'rgba(220,224,230,0.16)' : 'rgba(85,90,98,0.18)';
    ctxMap.fillRect(x, y, 2, 1);
    ctxBump.fillStyle = rand() > 0.5 ? 'rgba(155,155,155,0.3)' : 'rgba(95,95,95,0.3)';
    ctxBump.fillRect(x, y, 2, 1);
  }

  ctxMap.strokeStyle = 'rgba(70, 76, 84, 0.5)';
  ctxMap.lineWidth = 2;
  ctxMap.strokeRect(1, 1, size - 2, size - 2);

  return {
    map: configureTexture(cMap, true),
    bumpMap: configureTexture(cBump, false),
  };
}

function buildSandwichPanel(): MaterialTextureSet {
  const size = 512;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const [cBump, ctxBump] = makeCanvas(size, size);

  ctxMap.fillStyle = '#dce2ea';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#7c7c7c';
  ctxRough.fillRect(0, 0, size, size);
  ctxBump.fillStyle = '#808080';
  ctxBump.fillRect(0, 0, size, size);

  // Micro-rib profile lines every 32px, major panel seam every 256px
  for (let y = 0; y < size; y += 32) {
    ctxMap.fillStyle = 'rgba(165, 178, 194, 0.32)';
    ctxMap.fillRect(0, y, size, 3);
    ctxMap.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctxMap.fillRect(0, y + 3, size, 2);

    ctxBump.fillStyle = '#555555';
    ctxBump.fillRect(0, y, size, 3);
    ctxBump.fillStyle = '#b8b8b8';
    ctxBump.fillRect(0, y + 3, size, 3);
  }

  for (let y = 0; y < size; y += 256) {
    ctxMap.fillStyle = 'rgba(98, 110, 126, 0.65)';
    ctxMap.fillRect(0, y, size, 4);
    ctxBump.fillStyle = '#303030';
    ctxBump.fillRect(0, y, size, 4);
  }

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
    bumpMap: configureTexture(cBump, false),
  };
}

function buildBlackSandwichPanel(): MaterialTextureSet {
  const size = 512;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const [cBump, ctxBump] = makeCanvas(size, size);
  const rand = seededRandom(518);

  // Deep matte charcoal-black base (#181b20)
  ctxMap.fillStyle = '#181b20';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#b8b8b8';
  ctxRough.fillRect(0, 0, size, size);
  ctxBump.fillStyle = '#808080';
  ctxBump.fillRect(0, 0, size, size);

  // Subtle matte powder-coat micro-grain
  for (let i = 0; i < 2400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const light = rand() > 0.5;
    ctxMap.fillStyle = light ? 'rgba(42, 47, 56, 0.22)' : 'rgba(14, 16, 20, 0.24)';
    ctxMap.fillRect(x, y, 2, 2);
    ctxRough.fillStyle = light ? 'rgba(170, 170, 170, 0.2)' : 'rgba(200, 200, 200, 0.2)';
    ctxRough.fillRect(x, y, 2, 2);
  }

  // Crisp horizontal micro-ribs every 24px
  for (let y = 0; y < size; y += 24) {
    ctxMap.fillStyle = '#101216';
    ctxMap.fillRect(0, y, size, 2);
    ctxMap.fillStyle = '#242932';
    ctxMap.fillRect(0, y + 2, size, 2);

    ctxRough.fillStyle = '#9c9c9c';
    ctxRough.fillRect(0, y + 2, size, 2);

    ctxBump.fillStyle = '#484848';
    ctxBump.fillRect(0, y, size, 2);
    ctxBump.fillStyle = '#bababa';
    ctxBump.fillRect(0, y + 2, size, 2);
  }

  // Crisp vertical panel seams every 256px (1.2m module at 2.4m tileU)
  for (let x = 0; x < size; x += 256) {
    ctxMap.fillStyle = '#0b0d10';
    ctxMap.fillRect(x, 0, 4, size);
    ctxMap.fillStyle = '#262b34';
    ctxMap.fillRect((x + 4) % size, 0, 2, size);

    ctxRough.fillStyle = '#d8d8d8';
    ctxRough.fillRect(x, 0, 4, size);

    ctxBump.fillStyle = '#222222';
    ctxBump.fillRect(x, 0, 4, size);
    ctxBump.fillStyle = '#a4a4a4';
    ctxBump.fillRect((x + 4) % size, 0, 2, size);
  }

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
    bumpMap: configureTexture(cBump, false),
  };
}

function buildInteriorWall(): MaterialTextureSet {
  const size = 256;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const rand = seededRandom(505);

  ctxMap.fillStyle = '#eef2f6';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#d4d4d4';
  ctxRough.fillRect(0, 0, size, size);

  for (let i = 0; i < 2000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctxMap.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(180,192,206,0.14)';
    ctxMap.fillRect(x, y, 2, 2);
  }

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
  };
}

function buildConcreteWall(): MaterialTextureSet {
  const size = 512;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cBump, ctxBump] = makeCanvas(size, size);
  const rand = seededRandom(606);

  ctxMap.fillStyle = '#a3aab3';
  ctxMap.fillRect(0, 0, size, size);
  ctxBump.fillStyle = '#808080';
  ctxBump.fillRect(0, 0, size, size);

  // Blockwork courses
  const rows = 8;
  const cols = 4;
  const rw = size / cols;
  const rh = size / rows;
  for (let r = 0; r < rows; r++) {
    const off = r % 2 === 1 ? rw * 0.5 : 0;
    for (let c = -1; c <= cols; c++) {
      const x = c * rw + off;
      const y = r * rh;
      const v = Math.floor(156 + rand() * 18);
      ctxMap.fillStyle = `rgb(${v}, ${v + 4}, ${v + 9})`;
      ctxMap.fillRect(x + 2, y + 2, rw - 4, rh - 4);
      ctxBump.fillStyle = '#9c9c9c';
      ctxBump.fillRect(x + 2, y + 2, rw - 4, rh - 4);
    }
  }

  for (let i = 0; i < 2600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctxMap.fillStyle = rand() > 0.5 ? 'rgba(70,76,84,0.15)' : 'rgba(220,224,228,0.12)';
    ctxMap.fillRect(x, y, 2, 2);
  }

  return {
    map: configureTexture(cMap, true),
    bumpMap: configureTexture(cBump, false),
  };
}

function buildAcousticFoam(): MaterialTextureSet {
  const size = 256;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cBump, ctxBump] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);

  ctxMap.fillStyle = '#181c24';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#f0f0f0';
  ctxRough.fillRect(0, 0, size, size);
  ctxBump.fillStyle = '#202020';
  ctxBump.fillRect(0, 0, size, size);

  // 4x4 acoustic pyramid/wedge grid
  const cells = 4;
  const cell = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const x0 = c * cell;
      const y0 = r * cell;
      const alternate = (r + c) % 2 === 0;
      const stripes = 6;
      for (let s = 0; s < stripes; s++) {
        const shade = s % 2 === 0 ? '#262d38' : '#13171e';
        const bump = s % 2 === 0 ? '#d8d8d8' : '#323232';
        if (alternate) {
          ctxMap.fillStyle = shade;
          ctxMap.fillRect(x0 + (s * cell) / stripes, y0 + 2, cell / stripes, cell - 4);
          ctxBump.fillStyle = bump;
          ctxBump.fillRect(x0 + (s * cell) / stripes, y0 + 2, cell / stripes, cell - 4);
        } else {
          ctxMap.fillStyle = shade;
          ctxMap.fillRect(x0 + 2, y0 + (s * cell) / stripes, cell - 4, cell / stripes);
          ctxBump.fillStyle = bump;
          ctxBump.fillRect(x0 + 2, y0 + (s * cell) / stripes, cell - 4, cell / stripes);
        }
      }
      ctxMap.strokeStyle = '#0d1016';
      ctxMap.lineWidth = 2;
      ctxMap.strokeRect(x0 + 1, y0 + 1, cell - 2, cell - 2);
    }
  }

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
    bumpMap: configureTexture(cBump, false),
  };
}

function buildHazardStripe(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);

  ctx.fillStyle = '#f5b700';
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = '#18181b';
  const step = 64;
  for (let offset = -size; offset < size * 2; offset += step) {
    ctx.beginPath();
    ctx.moveTo(offset, 0);
    ctx.lineTo(offset + step * 0.5, 0);
    ctx.lineTo(offset + step * 0.5 - size, size);
    ctx.lineTo(offset - size, size);
    ctx.closePath();
    ctx.fill();
  }

  return configureTexture(canvas, true);
}

function buildBrushedSteel(): MaterialTextureSet {
  const size = 256;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const rand = seededRandom(707);

  ctxMap.fillStyle = '#9aa3ad';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#5a5a5a';
  ctxRough.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const delta = Math.floor((rand() - 0.5) * 28);
    ctxMap.fillStyle = `rgb(${154 + delta}, ${163 + delta}, ${173 + delta})`;
    ctxMap.fillRect(0, y, size, 1);

    const r = Math.floor(86 + (rand() - 0.5) * 34);
    ctxRough.fillStyle = `rgb(${r}, ${r}, ${r})`;
    ctxRough.fillRect(0, y, size, 1);
  }

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
  };
}

function buildWoodDoor(): MaterialTextureSet {
  const size = 256;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const rand = seededRandom(808);

  ctxMap.fillStyle = '#b9895a';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#969696';
  ctxRough.fillRect(0, 0, size, size);

  for (let x = 0; x < size; x += 2) {
    const v = Math.floor((rand() - 0.5) * 26);
    ctxMap.fillStyle = `rgb(${182 + v}, ${135 + Math.floor(v * 0.8)}, ${88 + Math.floor(v * 0.6)})`;
    ctxMap.fillRect(x, 0, 2, size);
  }
  // Subtle wood grain waves
  ctxMap.strokeStyle = 'rgba(115, 76, 40, 0.22)';
  ctxMap.lineWidth = 1.2;
  for (let i = 0; i < 24; i++) {
    const x = rand() * size;
    ctxMap.beginPath();
    ctxMap.moveTo(x, 0);
    ctxMap.bezierCurveTo(x + 6, size * 0.33, x - 6, size * 0.66, x, size);
    ctxMap.stroke();
  }

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
  };
}

function buildGalvanizedMetal(): MaterialTextureSet {
  const size = 256;
  const [cMap, ctxMap] = makeCanvas(size, size);
  const [cRough, ctxRough] = makeCanvas(size, size);
  const rand = seededRandom(909);

  ctxMap.fillStyle = '#b4bcc4';
  ctxMap.fillRect(0, 0, size, size);
  ctxRough.fillStyle = '#6e6e6e';
  ctxRough.fillRect(0, 0, size, size);

  // Galvanized spangle patches
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 6 + rand() * 14;
    const h = 6 + rand() * 14;
    const v = Math.floor(165 + rand() * 35);
    ctxMap.fillStyle = `rgba(${v}, ${v + 4}, ${v + 8}, 0.35)`;
    ctxMap.fillRect(x, y, w, h);
    const r = Math.floor(85 + rand() * 55);
    ctxRough.fillStyle = `rgba(${r}, ${r}, ${r}, 0.4)`;
    ctxRough.fillRect(x, y, w, h);
  }

  // Seam ring every 128px
  ctxMap.strokeStyle = 'rgba(80, 88, 96, 0.5)';
  ctxMap.lineWidth = 2;
  ctxMap.beginPath();
  ctxMap.moveTo(0, 128);
  ctxMap.lineTo(size, 128);
  ctxMap.stroke();

  return {
    map: configureTexture(cMap, true),
    roughnessMap: configureTexture(cRough, false),
  };
}

function buildSkylightPanel(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  ctx.fillStyle = '#dff2ff';
  ctx.fillRect(0, 0, size, size);

  for (let x = 0; x < size; x += 16) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.fillRect(x, 0, 4, size);
    ctx.fillStyle = 'rgba(148, 197, 232, 0.32)';
    ctx.fillRect(x + 4, 0, 4, size);
  }

  return configureTexture(canvas, true);
}

export function createWorkshopTextures(): WorkshopTextures {
  const epoxyFloor = buildEpoxyFloor();
  const concreteFloor = buildConcreteFloor();
  const ceramicTileFloor = buildCeramicTile(false);
  const ceramicTileWall = buildCeramicTile(true);
  const asphaltCourtyard = buildAsphaltCourtyard();
  const apronConcrete = buildApronConcrete();
  const sandwichPanel = buildSandwichPanel();
  const blackSandwichPanel = buildBlackSandwichPanel();
  const interiorWall = buildInteriorWall();
  const concreteWall = buildConcreteWall();
  const acousticFoam = buildAcousticFoam();
  const hazardStripe = buildHazardStripe();
  const brushedSteel = buildBrushedSteel();
  const woodDoor = buildWoodDoor();
  const galvanizedMetal = buildGalvanizedMetal();
  const skylightPanel = buildSkylightPanel();

  const allSets: MaterialTextureSet[] = [
    epoxyFloor,
    concreteFloor,
    ceramicTileFloor,
    ceramicTileWall,
    asphaltCourtyard,
    apronConcrete,
    sandwichPanel,
    blackSandwichPanel,
    interiorWall,
    concreteWall,
    acousticFoam,
    brushedSteel,
    woodDoor,
    galvanizedMetal,
  ];

  return {
    epoxyFloor,
    concreteFloor,
    ceramicTileFloor,
    ceramicTileWall,
    asphaltCourtyard,
    apronConcrete,
    sandwichPanel,
    blackSandwichPanel,
    interiorWall,
    concreteWall,
    acousticFoam,
    hazardStripe,
    brushedSteel,
    woodDoor,
    galvanizedMetal,
    skylightPanel,
    dispose: () => {
      for (const set of allSets) {
        set.map.dispose();
        set.roughnessMap?.dispose();
        set.bumpMap?.dispose();
      }
      hazardStripe.dispose();
      skylightPanel.dispose();
    },
  };
}
