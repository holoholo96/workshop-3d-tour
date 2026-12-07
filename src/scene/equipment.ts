import * as THREE from 'three';
import { EQUIPMENT } from '../data/floorplan';
import type { AABBCollider, EquipmentDef, EquipmentResult } from '../types';

interface AnimatedRotor {
  object: THREE.Object3D;
  axis: 'x' | 'y' | 'z';
  speed: number;
}

interface HighlightEntry {
  meshes: THREE.Mesh[];
  originalEmissives: Map<THREE.Mesh, { color: number; intensity: number }>;
}

interface BuildContext {
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
  textures: THREE.Texture[];
  rotors: AnimatedRotor[];
  colliders: AABBCollider[];
  trackGeo: <T extends THREE.BufferGeometry>(geo: T) => T;
  trackMat: <T extends THREE.Material>(mat: T) => T;
  trackTex: <T extends THREE.Texture>(tex: T) => T;
  makeMat: (params: THREE.MeshStandardMaterialParameters) => THREE.MeshStandardMaterial;
}

function createBuildContext(): BuildContext {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const rotors: AnimatedRotor[] = [];
  const colliders: AABBCollider[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };
  const trackTex = <T extends THREE.Texture>(tex: T): T => {
    textures.push(tex);
    return tex;
  };
  const makeMat = (params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial =>
    trackMat(new THREE.MeshStandardMaterial(params));

  return {
    geometries,
    materials,
    textures,
    rotors,
    colliders,
    trackGeo,
    trackMat,
    trackTex,
    makeMat,
  };
}

// ============================================================================
// Procedural Canvas Textures (gauges, LEDs, warning decals, screens, stripes)
// ============================================================================

function makeCanvasTexture(
  ctx: BuildContext,
  width: number,
  height: number,
  draw: (c: CanvasRenderingContext2D, w: number, h: number) => void,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext('2d');
  if (g) {
    draw(g, width, height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return ctx.trackTex(tex);
}

function createLedDisplayTexture(
  ctx: BuildContext,
  title: string,
  value: string,
  subValue: string,
  accent = '#22c55e',
): THREE.CanvasTexture {
  return makeCanvasTexture(ctx, 256, 128, (g, w, h) => {
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#334155';
    g.lineWidth = 6;
    g.strokeRect(4, 4, w - 8, h - 8);

    g.fillStyle = '#94a3b8';
    g.font = 'bold 18px sans-serif';
    g.fillText(title, 18, 30);

    g.fillStyle = accent;
    g.font = 'bold 46px monospace';
    g.fillText(value, 18, 82);

    g.fillStyle = '#f59e0b';
    g.font = 'bold 18px monospace';
    g.fillText(subValue, 18, 110);

    // Status LEDs on right
    g.fillStyle = '#22c55e';
    g.beginPath();
    g.arc(w - 28, 32, 7, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ef4444';
    g.beginPath();
    g.arc(w - 28, 56, 7, 0, Math.PI * 2);
    g.fill();
  });
}

function createGaugeTexture(
  ctx: BuildContext,
  label: string,
  needleFrac: number,
  maxText: string,
): THREE.CanvasTexture {
  return makeCanvasTexture(ctx, 192, 192, (g, w, h) => {
    const cx = w / 2;
    const cy = h / 2;
    const r = w * 0.44;
    g.fillStyle = '#1e293b';
    g.fillRect(0, 0, w, h);

    g.fillStyle = '#f8fafc';
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#334155';
    g.lineWidth = 6;
    g.stroke();

    // Green & red arc zones
    g.lineWidth = 8;
    g.strokeStyle = '#22c55e';
    g.beginPath();
    g.arc(cx, cy, r - 14, Math.PI * 0.75, Math.PI * 1.85);
    g.stroke();
    g.strokeStyle = '#ef4444';
    g.beginPath();
    g.arc(cx, cy, r - 14, Math.PI * 1.85, Math.PI * 2.25);
    g.stroke();

    // Ticks
    g.strokeStyle = '#0f172a';
    g.lineWidth = 2;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22));
      g.lineTo(cx + Math.cos(a) * (r - 8), cy + Math.sin(a) * (r - 8));
      g.stroke();
    }

    // Label
    g.fillStyle = '#0f172a';
    g.font = 'bold 20px sans-serif';
    g.textAlign = 'center';
    g.fillText(label, cx, cy + 36);
    g.font = '14px monospace';
    g.fillText(maxText, cx, cy - 24);

    // Needle
    const na = Math.PI * 0.75 + needleFrac * Math.PI * 1.5;
    g.strokeStyle = '#dc2626';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(na) * (r - 16), cy + Math.sin(na) * (r - 16));
    g.stroke();

    g.fillStyle = '#0f172a';
    g.beginPath();
    g.arc(cx, cy, 7, 0, Math.PI * 2);
    g.fill();
  });
}

function createWarningSignTexture(ctx: BuildContext, topText: string, bottomText: string): THREE.CanvasTexture {
  return makeCanvasTexture(ctx, 256, 256, (g, w, h) => {
    g.fillStyle = '#eab308';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#0f172a';
    g.lineWidth = 10;
    g.strokeRect(8, 8, w - 16, h - 16);

    // Black triangle
    g.beginPath();
    g.moveTo(w / 2, 28);
    g.lineTo(w - 36, 174);
    g.lineTo(36, 174);
    g.closePath();
    g.lineWidth = 12;
    g.stroke();

    // Lightning bolt
    g.fillStyle = '#0f172a';
    g.beginPath();
    g.moveTo(w / 2 + 6, 62);
    g.lineTo(w / 2 - 20, 114);
    g.lineTo(w / 2 + 2, 114);
    g.lineTo(w / 2 - 12, 158);
    g.lineTo(w / 2 + 22, 102);
    g.lineTo(w / 2, 102);
    g.closePath();
    g.fill();

    g.font = 'bold 24px sans-serif';
    g.textAlign = 'center';
    g.fillText(topText, w / 2, 206);
    g.font = 'bold 20px sans-serif';
    g.fillText(bottomText, w / 2, 234);
  });
}

function createHmiScreenTexture(ctx: BuildContext, title: string, lines: string[]): THREE.CanvasTexture {
  return makeCanvasTexture(ctx, 256, 192, (g, w, h) => {
    g.fillStyle = '#0b192c';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#0284c7';
    g.fillRect(0, 0, w, 34);
    g.fillStyle = '#ffffff';
    g.font = 'bold 17px sans-serif';
    g.fillText(title, 12, 23);

    g.font = '15px monospace';
    lines.forEach((line, i) => {
      g.fillStyle = i === 0 ? '#38bdf8' : '#e2e8f0';
      g.fillText(line, 12, 62 + i * 26);
    });

    // Bottom virtual buttons
    g.fillStyle = '#16a34a';
    g.fillRect(14, h - 38, 96, 26);
    g.fillStyle = '#dc2626';
    g.fillRect(126, h - 38, 96, 26);
    g.fillStyle = '#ffffff';
    g.font = 'bold 14px sans-serif';
    g.fillText('ПУСК', 42, h - 20);
    g.fillText('СТОП', 154, h - 20);
  });
}

function createMonitorScreenTexture(ctx: BuildContext, mode: 'cad' | 'otk'): THREE.CanvasTexture {
  return makeCanvasTexture(ctx, 256, 160, (g, w, h) => {
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#1e293b';
    g.fillRect(0, 0, w, 24);
    g.fillStyle = '#38bdf8';
    g.font = 'bold 13px sans-serif';
    g.fillText(mode === 'cad' ? 'CAD ПЛАН ЦЕХА · 191 кВт' : 'ОТК · ВЯЗКОСТЬ И ЦВЕТ', 10, 16);

    if (mode === 'cad') {
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 2;
      g.strokeRect(24, 38, 120, 96);
      g.strokeRect(144, 58, 70, 56);
      g.strokeStyle = '#f59e0b';
      g.strokeRect(40, 48, 34, 18);
      g.strokeRect(94, 48, 34, 18);
      g.fillStyle = '#22c55e';
      g.fillRect(160, 124, 72, 18);
    } else {
      // Bar chart + color swatches
      const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];
      colors.forEach((col, i) => {
        g.fillStyle = col;
        const bh = 40 + ((i * 23) % 55);
        g.fillRect(24 + i * 42, 130 - bh, 26, bh);
      });
      g.fillStyle = '#e2e8f0';
      g.font = '12px monospace';
      g.fillText('dE: 0.24   PASS', 24, 46);
    }
  });
}

function createWhiteboardTexture(ctx: BuildContext): THREE.CanvasTexture {
  return makeCanvasTexture(ctx, 512, 256, (g, w, h) => {
    g.fillStyle = '#f8fafc';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#cbd5e1';
    g.lineWidth = 8;
    g.strokeRect(4, 4, w - 8, h - 8);

    g.fillStyle = '#1e293b';
    g.font = 'bold 20px sans-serif';
    g.fillText('ПЛАН СМЕНЫ · ТЕХПРОЦЕСС', 24, 38);

    // Schematic boxes
    g.strokeStyle = '#2563eb';
    g.lineWidth = 3;
    g.strokeRect(26, 62, 110, 56);
    g.strokeRect(178, 62, 120, 56);
    g.strokeRect(342, 62, 130, 56);
    g.beginPath();
    g.moveTo(136, 90);
    g.lineTo(178, 90);
    g.moveTo(298, 90);
    g.lineTo(342, 90);
    g.stroke();

    g.fillStyle = '#0f172a';
    g.font = '15px sans-serif';
    g.fillText('Пескоструй', 38, 95);
    g.fillText('Фосфат 60°C', 192, 95);
    g.fillText('Печь 195°C', 362, 95);

    g.fillStyle = '#dc2626';
    g.font = 'bold 16px sans-serif';
    g.fillText('ОТК: Партия #48 -> OK', 26, 165);
    g.fillStyle = '#0f766e';
    g.fillText('Расход порошка: норма', 26, 198);
    g.fillText('Давление: 8.0 bar', 26, 228);
  });
}

function createHazardStripeTexture(ctx: BuildContext): THREE.CanvasTexture {
  return makeCanvasTexture(ctx, 256, 64, (g, w, h) => {
    g.fillStyle = '#eab308';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#111827';
    for (let x = -h; x < w + h; x += 32) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x + 16, 0);
      g.lineTo(x + 16 - h, h);
      g.lineTo(x - h, h);
      g.closePath();
      g.fill();
    }
  });
}

// ============================================================================
// Geometry Primitive Helpers
// ============================================================================

function addBox(
  ctx: BuildContext,
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  rotY = 0,
): THREE.Mesh {
  const geo = ctx.trackGeo(new THREE.BoxGeometry(w, h, d));
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  if (rotY !== 0) mesh.rotation.y = rotY;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addCyl(
  ctx: BuildContext,
  parent: THREE.Object3D,
  rTop: number,
  rBot: number,
  h: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  radialSegments = 20,
  rotX = 0,
  rotZ = 0,
): THREE.Mesh {
  const geo = ctx.trackGeo(new THREE.CylinderGeometry(rTop, rBot, h, radialSegments));
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  if (rotX !== 0) mesh.rotation.x = rotX;
  if (rotZ !== 0) mesh.rotation.z = rotZ;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addPipeBetween(
  ctx: BuildContext,
  parent: THREE.Object3D,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  radius: number,
  material: THREE.Material,
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const geo = ctx.trackGeo(new THREE.CylinderGeometry(radius, radius, len, 12));
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addBoxCollider(
  ctx: BuildContext,
  cx: number,
  cz: number,
  w: number,
  d: number,
  label: string,
): void {
  ctx.colliders.push({
    minX: cx - w * 0.5,
    maxX: cx + w * 0.5,
    minZ: cz - d * 0.5,
    maxZ: cz + d * 0.5,
    label,
  });
}

// ============================================================================
// Shared Material Palette (Factory for non-mutating clones per equipment)
// ============================================================================

interface Palette {
  steelLight: THREE.MeshStandardMaterial;
  steelDark: THREE.MeshStandardMaterial;
  stainless: THREE.MeshStandardMaterial;
  chrome: THREE.MeshStandardMaterial;
  galvanized: THREE.MeshStandardMaterial;
  blueIndustrial: THREE.MeshStandardMaterial;
  tealIndustrial: THREE.MeshStandardMaterial;
  orangeSafety: THREE.MeshStandardMaterial;
  yellowSafety: THREE.MeshStandardMaterial;
  redSafety: THREE.MeshStandardMaterial;
  rubberBlack: THREE.MeshStandardMaterial;
  wood: THREE.MeshStandardMaterial;
  cardboard: THREE.MeshStandardMaterial;
  concrete: THREE.MeshStandardMaterial;
  ceramic: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  whiteGloss: THREE.MeshStandardMaterial;
  copper: THREE.MeshStandardMaterial;
}

function createPalette(ctx: BuildContext): Palette {
  return {
    steelLight: ctx.makeMat({ color: 0xcbd5e1, roughness: 0.45, metalness: 0.45 }),
    steelDark: ctx.makeMat({ color: 0x334155, roughness: 0.55, metalness: 0.6 }),
    stainless: ctx.makeMat({ color: 0xdbe2ea, roughness: 0.25, metalness: 0.88 }),
    chrome: ctx.makeMat({ color: 0xf1f5f9, roughness: 0.14, metalness: 0.95 }),
    galvanized: ctx.makeMat({ color: 0x94a3b8, roughness: 0.38, metalness: 0.72 }),
    blueIndustrial: ctx.makeMat({ color: 0x1d4ed8, roughness: 0.42, metalness: 0.35 }),
    tealIndustrial: ctx.makeMat({ color: 0x0f766e, roughness: 0.42, metalness: 0.35 }),
    orangeSafety: ctx.makeMat({ color: 0xea580c, roughness: 0.45, metalness: 0.25 }),
    yellowSafety: ctx.makeMat({ color: 0xeab308, roughness: 0.45, metalness: 0.25 }),
    redSafety: ctx.makeMat({ color: 0xdc2626, roughness: 0.4, metalness: 0.25 }),
    rubberBlack: ctx.makeMat({ color: 0x111827, roughness: 0.85, metalness: 0.1 }),
    wood: ctx.makeMat({ color: 0xb48450, roughness: 0.8, metalness: 0.05 }),
    cardboard: ctx.makeMat({ color: 0xc29b61, roughness: 0.88, metalness: 0.02 }),
    concrete: ctx.makeMat({ color: 0x9ca3af, roughness: 0.92, metalness: 0.05 }),
    ceramic: ctx.makeMat({ color: 0xf8fafc, roughness: 0.18, metalness: 0.05 }),
    glass: ctx.makeMat({
      color: 0x93c5fd,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.36,
    }),
    brass: ctx.makeMat({ color: 0xd97706, roughness: 0.3, metalness: 0.85 }),
    whiteGloss: ctx.makeMat({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.1 }),
    copper: ctx.makeMat({ color: 0xb45309, roughness: 0.32, metalness: 0.85 }),
  };
}

// ============================================================================
// Equipment Builders (all 20 items from EQUIPMENT in floorplan.ts)
// ============================================================================

function buildCuringOven(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 3.2 x 2.4 x 1.6

  // Heavy base plinth
  addBox(ctx, g, w, 0.12, d, 0, 0.06, 0, pal.steelDark);
  // Insulated main oven body
  addBox(ctx, g, w - 0.04, h - 0.22, d - 0.06, 0, 0.12 + (h - 0.22) / 2, 0, pal.steelLight);
  // Top structural cornice
  addBox(ctx, g, w + 0.06, 0.1, d + 0.06, 0, h - 0.05, 0, pal.steelDark);

  // Double insulated doors on front (+Z)
  const doorW = (w - 0.55) / 2;
  const doorH = h - 0.36;
  const frontZ = d * 0.5 - 0.01;
  [-doorW * 0.5 - 0.12, doorW * 0.5 - 0.1].forEach((dx, idx) => {
    addBox(ctx, g, doorW - 0.04, doorH, 0.05, dx, 0.16 + doorH / 2, frontZ, pal.galvanized);
    // Vertical stainless lock bar handle
    const handleX = idx === 0 ? dx + doorW * 0.38 : dx - doorW * 0.38;
    addCyl(ctx, g, 0.018, 0.018, 0.85, handleX, 1.2, frontZ + 0.055, pal.chrome, 12);
    addBox(ctx, g, 0.04, 0.05, 0.06, handleX, 1.56, frontZ + 0.03, pal.steelDark);
    addBox(ctx, g, 0.04, 0.05, 0.06, handleX, 0.84, frontZ + 0.03, pal.steelDark);
  });

  // Side electrical control cabinet on right front
  const ctrlX = w * 0.5 - 0.22;
  addBox(ctx, g, 0.38, 1.35, 0.16, ctrlX, 1.35, frontZ + 0.05, pal.steelDark);
  const ledTex = createLedDisplayTexture(ctx, 'ПЕЧЬ 24 кВт', '195 °C', 'SET 200 °C', '#22c55e');
  const ledMat = ctx.makeMat({ map: ledTex, emissive: 0x0f172a, emissiveMap: ledTex, emissiveIntensity: 0.7 });
  addBox(ctx, g, 0.3, 0.16, 0.02, ctrlX, 1.78, frontZ + 0.135, ledMat);
  // Breaker rotary switch & indicator lamps
  addCyl(ctx, g, 0.028, 0.028, 0.04, ctrlX - 0.08, 1.48, frontZ + 0.14, pal.redSafety, 12, Math.PI / 2);
  addCyl(ctx, g, 0.025, 0.025, 0.04, ctrlX + 0.08, 1.48, frontZ + 0.14, pal.yellowSafety, 12, Math.PI / 2);

  // Exhaust flue stack on top-rear
  addCyl(ctx, g, 0.14, 0.16, 1.15, -0.8, h + 0.55, -0.35, pal.galvanized, 18);
  addCyl(ctx, g, 0.22, 0.22, 0.06, -0.8, h + 1.15, -0.35, pal.steelDark, 18);
  // Top heater fan housing
  addBox(ctx, g, 0.85, 0.34, 0.7, 0.45, h + 0.17, -0.2, pal.steelDark);

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildSprayBooth(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 3.7 x 2.8 x 2.0

  // Open-front powder-coating booth enclosure
  // Back wall
  addBox(ctx, g, w, h - 0.3, 0.16, 0, (h - 0.3) / 2, -d / 2 + 0.08, pal.steelLight);
  // Left & Right side walls
  addBox(ctx, g, 0.14, h - 0.3, d - 0.1, -w / 2 + 0.07, (h - 0.3) / 2, 0, pal.blueIndustrial);
  addBox(ctx, g, 0.14, h - 0.3, d - 0.1, w / 2 - 0.07, (h - 0.3) / 2, 0, pal.blueIndustrial);
  // Top canopy roof with LED fixture inside
  addBox(ctx, g, w, 0.18, d, 0, h - 0.39, 0, pal.steelDark);
  const ledStrip = ctx.makeMat({ color: 0xf8fafc, emissive: 0xe0f2fe, emissiveIntensity: 0.9 });
  addBox(ctx, g, w * 0.65, 0.04, 0.22, 0, h - 0.5, 0.15, ledStrip);

  // Back filter cartridge bank (3 cylindrical recovery filters)
  [-0.95, 0, 0.95].forEach((fx) => {
    addCyl(ctx, g, 0.22, 0.22, 1.4, fx, 1.15, -d / 2 + 0.35, pal.whiteGloss, 16);
    addBox(ctx, g, 0.52, 0.08, 0.5, fx, 1.88, -d / 2 + 0.35, pal.steelDark);
  });

  // Cyclone recovery collector cone on right side outside booth
  const cycX = w / 2 + 0.35;
  addCyl(ctx, g, 0.28, 0.28, 0.75, cycX, 1.85, -0.3, pal.blueIndustrial, 20);
  addCyl(ctx, g, 0.28, 0.08, 0.75, cycX, 1.1, -0.3, pal.blueIndustrial, 20);
  addCyl(ctx, g, 0.22, 0.2, 0.55, cycX, 0.28, -0.3, pal.stainless, 18); // powder bin
  addPipeBetween(
    ctx,
    g,
    new THREE.Vector3(w / 2 - 0.1, 2.0, -0.3),
    new THREE.Vector3(cycX, 2.05, -0.3),
    0.11,
    pal.galvanized,
  );

  // Overhead monorail conveyor I-beam spanning booth & extending toward ovens
  const railY = h - 0.12;
  addBox(ctx, g, 9.6, 0.12, 0.1, 0, railY, 0.15, pal.yellowSafety);
  addBox(ctx, g, 0.1, 0.25, 0.1, -3.5, railY + 0.16, 0.15, pal.steelDark);
  addBox(ctx, g, 0.1, 0.25, 0.1, 0, railY + 0.16, 0.15, pal.steelDark);
  addBox(ctx, g, 0.1, 0.25, 0.1, 3.5, railY + 0.16, 0.15, pal.steelDark);

  // Hanging metal brackets / parts on conveyor trolleys inside booth
  [-0.8, 0.35].forEach((hx, idx) => {
    addBox(ctx, g, 0.14, 0.1, 0.14, hx, railY - 0.08, 0.15, pal.steelDark);
    addCyl(ctx, g, 0.012, 0.012, 0.65, hx, railY - 0.42, 0.15, pal.chrome, 8);
    // Painted steel frame bracket hanging
    const partMat = idx === 0 ? pal.orangeSafety : pal.tealIndustrial;
    addBox(ctx, g, 0.46, 0.65, 0.05, hx, railY - 1.02, 0.15, partMat);
    addBox(ctx, g, 0.32, 0.05, 0.26, hx, railY - 0.72, 0.15, partMat);
  });

  // Powder feed cart / electrostatic gun unit at left front corner
  addBox(ctx, g, 0.42, 0.7, 0.42, -w / 2 - 0.32, 0.38, 0.55, pal.redSafety);
  addCyl(ctx, g, 0.16, 0.16, 0.5, -w / 2 - 0.32, 0.9, 0.55, pal.stainless, 16);

  // Collider covers back & side walls of booth so user can walk right up to front opening
  addBoxCollider(ctx, def.position.x, def.position.z - 0.1, w, d - 0.25, def.id);
  return g;
}

function buildHvacUnit(ctx: BuildContext, pal: Palette, def: EquipmentDef, isNorth: boolean): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size;
  // Exterior AHU housing sits just outside exterior wall (north: -Z, south: +Z)
  const dirZ = isNorth ? -1 : 1;
  const boxZ = dirZ * 0.55;

  // Concrete equipment pad
  addBox(ctx, g, w + 0.2, 0.12, d + 0.25, 0, 0.06, boxZ, pal.concrete);
  // Galvanized AHU body
  addBox(ctx, g, w, h - 0.25, d, 0, 0.12 + (h - 0.25) / 2, boxZ, pal.galvanized);
  // Top rain cap
  addBox(ctx, g, w + 0.08, 0.08, d + 0.08, 0, h - 0.09, boxZ, pal.steelDark);

  // Intake louver grille slats on outer face
  const outerZ = boxZ + dirZ * (d * 0.5 + 0.02);
  addBox(ctx, g, w * 0.42, h * 0.55, 0.05, -w * 0.22, 1.1, outerZ, pal.steelDark);
  for (let i = 0; i < 6; i++) {
    addBox(ctx, g, w * 0.38, 0.025, 0.07, -w * 0.22, 0.65 + i * 0.17, outerZ + dirZ * 0.015, pal.steelLight);
  }

  // Circular exhaust/fan collar + spinning fan rotor
  const fanX = w * 0.24;
  addCyl(ctx, g, 0.4, 0.4, 0.2, fanX, 1.2, outerZ + dirZ * 0.06, pal.steelDark, 24, Math.PI / 2);
  const fanHub = new THREE.Group();
  fanHub.position.set(fanX, 1.2, outerZ + dirZ * 0.08);
  addCyl(ctx, fanHub, 0.09, 0.09, 0.08, 0, 0, 0, pal.orangeSafety, 12, Math.PI / 2);
  for (let b = 0; b < 5; b++) {
    const blade = addBox(ctx, fanHub, 0.09, 0.32, 0.02, 0, 0, 0, pal.chrome);
    blade.rotation.z = (b / 5) * Math.PI * 2;
    blade.position.set(Math.cos(blade.rotation.z) * 0.18, Math.sin(blade.rotation.z) * 0.18, 0);
  }
  g.add(fanHub);
  ctx.rotors.push({ object: fanHub, axis: 'z', speed: 4.5 });

  // Twin rectangular/round duct collars penetrating the building wall
  addCyl(ctx, g, 0.28, 0.28, 0.65, -w * 0.2, 1.5, boxZ - dirZ * 0.48, pal.galvanized, 20, Math.PI / 2);
  addCyl(ctx, g, 0.28, 0.28, 0.65, w * 0.2, 1.5, boxZ - dirZ * 0.48, pal.galvanized, 20, Math.PI / 2);

  // Exterior motor/switch box
  addBox(ctx, g, 0.36, 0.48, 0.18, w * 0.5 + 0.16, 1.1, boxZ, pal.steelDark);

  addBoxCollider(ctx, def.position.x, def.position.z + boxZ, w, d, def.id);
  return g;
}

function buildReceivingBay(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, d } = def.size; // 4.4 x 3.6

  // Low walkable floor zone plate + hazard stripe perimeter
  const stripeTex = createHazardStripeTexture(ctx);
  stripeTex.wrapS = THREE.RepeatWrapping;
  stripeTex.repeat.set(8, 1);
  const stripeMat = ctx.makeMat({ map: stripeTex, roughness: 0.7 });
  addBox(ctx, g, w, 0.014, d, 0, 0.007, 0, pal.concrete);
  addBox(ctx, g, w, 0.018, 0.12, 0, 0.009, -d / 2 + 0.06, stripeMat);
  addBox(ctx, g, w, 0.018, 0.12, 0, 0.009, d / 2 - 0.06, stripeMat);
  addBox(ctx, g, 0.12, 0.018, d, -w / 2 + 0.06, 0.009, 0, stripeMat);
  addBox(ctx, g, 0.12, 0.018, d, w / 2 - 0.06, 0.009, 0, stripeMat);

  // Two Euro-pallets stacked with painted steel frames/parts
  [-1.05, 0.95].forEach((px, idx) => {
    const pz = -0.85;
    // Wooden pallet base
    addBox(ctx, g, 1.2, 0.04, 0.9, px, 0.12, pz, pal.wood);
    [-0.48, 0, 0.48].forEach((bx) => {
      addBox(ctx, g, 0.12, 0.1, 0.9, px + bx, 0.05, pz, pal.wood);
    });
    // Stacked steel frames & cardboard parts boxes
    addBox(ctx, g, 1.05, 0.42, 0.78, px, 0.35, pz, idx === 0 ? pal.steelDark : pal.blueIndustrial);
    addBox(ctx, g, 0.95, 0.36, 0.7, px, 0.74, pz, idx === 0 ? pal.cardboard : pal.steelLight);
  });

  // Hydraulic orange pallet jack parked inside receiving bay
  const pjX = -0.7;
  const pjZ = 0.85;
  addBox(ctx, g, 0.16, 0.06, 1.1, pjX - 0.18, 0.06, pjZ, pal.orangeSafety);
  addBox(ctx, g, 0.16, 0.06, 1.1, pjX + 0.18, 0.06, pjZ, pal.orangeSafety);
  addBox(ctx, g, 0.54, 0.25, 0.25, pjX, 0.18, pjZ + 0.58, pal.orangeSafety);
  addCyl(ctx, g, 0.025, 0.025, 0.95, pjX, 0.7, pjZ + 0.65, pal.steelDark, 10, -0.2);
  addBox(ctx, g, 0.28, 0.06, 0.06, pjX, 1.12, pjZ + 0.74, pal.rubberBlack);

  // Inspection workbench tucked cleanly against X=8.0 wall (local X=+4.25, Z=-0.6)
  const wbX = 4.25;
  const wbZ = -0.7;
  addBox(ctx, g, 0.85, 0.05, 1.6, wbX, 0.86, wbZ, pal.wood);
  [
    [-0.36, -0.7],
    [0.36, -0.7],
    [-0.36, 0.7],
    [0.36, 0.7],
  ].forEach(([lx, lz]) => {
    addBox(ctx, g, 0.05, 0.84, 0.05, wbX + lx, 0.42, wbZ + lz, pal.steelDark);
  });
  addBox(ctx, g, 0.4, 0.18, 0.45, wbX, 0.98, wbZ - 0.25, pal.steelLight);

  // Colliders ONLY for the stacked pallets and workbench (keep floor zone + gate wide open)
  addBoxCollider(ctx, def.position.x - 1.05, def.position.z - 0.85, 1.25, 0.95, `${def.id}:pallet1`);
  addBoxCollider(ctx, def.position.x + 0.95, def.position.z - 0.85, 1.25, 0.95, `${def.id}:pallet2`);
  addBoxCollider(ctx, def.position.x + wbX, def.position.z + wbZ, 0.9, 1.65, `${def.id}:bench`);
  return g;
}

function buildSandblastBooth(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 3.4 x 2.6 x 2.4

  // Main enclosed steel blast cabin (left 2.3m of footprint)
  const cabW = 2.3;
  const cabX = -0.45;
  addBox(ctx, g, cabW, 0.1, d, cabX, 0.05, 0, pal.steelDark); // Base
  addBox(ctx, g, cabW, h - 0.1, 0.14, cabX, h / 2, -d / 2 + 0.07, pal.steelDark); // Back
  addBox(ctx, g, 0.14, h - 0.1, d, cabX - cabW / 2 + 0.07, h / 2, 0, pal.steelDark); // Left
  addBox(ctx, g, 0.14, h - 0.1, d, cabX + cabW / 2 - 0.07, h / 2, 0, pal.steelDark); // Right
  addBox(ctx, g, cabW, 0.14, d, cabX, h - 0.07, 0, pal.steelDark); // Roof

  // Front double doors with orange trim & safety glass viewport
  const frontZ = d / 2 - 0.06;
  addBox(ctx, g, cabW - 0.16, h - 0.24, 0.08, cabX, h / 2, frontZ, pal.steelLight);
  addBox(ctx, g, cabW - 0.22, 0.1, 0.1, cabX, h - 0.24, frontZ, pal.orangeSafety);
  // Safety glass viewport frame + pane
  addBox(ctx, g, 0.84, 0.54, 0.11, cabX, 1.55, frontZ, pal.rubberBlack);
  addBox(ctx, g, 0.74, 0.44, 0.13, cabX, 1.55, frontZ, pal.glass);
  // Door handle & rubber glove ports
  addCyl(ctx, g, 0.1, 0.1, 0.08, cabX - 0.42, 1.1, frontZ + 0.04, pal.rubberBlack, 16, Math.PI / 2);
  addCyl(ctx, g, 0.1, 0.1, 0.08, cabX + 0.42, 1.1, frontZ + 0.04, pal.rubberBlack, 16, Math.PI / 2);

  // Cyclone dust collector cone on right side
  const cycX = 1.18;
  const cycZ = -0.35;
  addCyl(ctx, g, 0.42, 0.42, 0.95, cycX, 1.9, cycZ, pal.orangeSafety, 20);
  addCyl(ctx, g, 0.42, 0.1, 0.85, cycX, 1.0, cycZ, pal.orangeSafety, 20);
  addBox(ctx, g, 0.72, 0.55, 0.72, cycX, 0.28, cycZ, pal.steelDark);
  // Top fan motor on cyclone
  addCyl(ctx, g, 0.22, 0.22, 0.36, cycX, h - 0.02, cycZ, pal.blueIndustrial, 16);
  // Duct connecting cabin to cyclone
  addPipeBetween(
    ctx,
    g,
    new THREE.Vector3(cabX + cabW / 2, 2.0, cycZ),
    new THREE.Vector3(cycX, 2.05, cycZ),
    0.13,
    pal.galvanized,
  );

  // Pressurized abrasive blast pot + pressure gauge + flex hose
  const potX = 1.15;
  const potZ = 0.65;
  addCyl(ctx, g, 0.28, 0.28, 0.85, potX, 0.55, potZ, pal.yellowSafety, 18);
  const domeGeo = ctx.trackGeo(new THREE.SphereGeometry(0.28, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2));
  const dome = new THREE.Mesh(domeGeo, pal.yellowSafety);
  dome.position.set(potX, 0.97, potZ);
  dome.castShadow = true;
  g.add(dome);
  // Pressure gauge on pot
  const gaugeTex = createGaugeTexture(ctx, 'bar', 0.62, '10 bar');
  const gaugeMat = ctx.makeMat({ map: gaugeTex });
  addCyl(ctx, g, 0.08, 0.08, 0.04, potX, 1.25, potZ + 0.14, gaugeMat, 16, Math.PI / 2);

  // Curved flex hose from pot into blast cabin
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(potX, 0.25, potZ + 0.1),
    new THREE.Vector3(potX - 0.35, 0.14, potZ + 0.45),
    new THREE.Vector3(cabX + cabW / 2 - 0.05, 0.65, potZ + 0.2),
  ]);
  const hoseGeo = ctx.trackGeo(new THREE.TubeGeometry(hoseCurve, 16, 0.032, 8, false));
  const hoseMesh = new THREE.Mesh(hoseGeo, pal.rubberBlack);
  hoseMesh.castShadow = true;
  g.add(hoseMesh);

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildPhosphatingLine(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 3.6 x 2.0 x 2.4

  // 4 stainless immersion baths in a row along X
  const tankColors = [0x0ea5e9, 0x38bdf8, 0x10b981, 0xf59e0b];
  const tankW = 0.72;
  const tankD = 1.35;
  const tankH = 1.02;
  const tankZ = 0.1;

  // Frame rail under tanks
  addBox(ctx, g, w - 0.2, 0.12, tankD + 0.2, 0, 0.06, tankZ, pal.steelDark);

  tankColors.forEach((col, i) => {
    const tx = -1.24 + i * 0.82;
    // Stainless outer tank shell
    addBox(ctx, g, tankW, tankH, tankD, tx, 0.12 + tankH / 2, tankZ, pal.stainless);
    // Top flanged rim
    addBox(ctx, g, tankW + 0.06, 0.06, tankD + 0.06, tx, 0.12 + tankH, tankZ, pal.steelDark);
    // Colored chemical bath surface
    const liqMat = ctx.makeMat({
      color: col,
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    addBox(ctx, g, tankW - 0.08, 0.04, tankD - 0.08, tx, 0.12 + tankH + 0.02, tankZ, liqMat);
  });

  // Rear stainless manifold piping
  addPipeBetween(
    ctx,
    g,
    new THREE.Vector3(-1.6, 0.85, -0.72),
    new THREE.Vector3(1.6, 0.85, -0.72),
    0.045,
    pal.stainless,
  );

  // Overhead fume extraction canopy hood & exhaust risers
  addBox(ctx, g, w - 0.15, 0.28, tankD + 0.15, 0, 1.82, tankZ, pal.galvanized);
  [-0.9, 0.9].forEach((rx) => {
    addCyl(ctx, g, 0.15, 0.15, 0.9, rx, 2.35, tankZ - 0.2, pal.galvanized, 16);
  });

  // Overhead I-beam hoist trolley + hanging basket above tanks
  addBox(ctx, g, w + 0.2, 0.12, 0.1, 0, h + 0.25, tankZ, pal.yellowSafety);
  addBox(ctx, g, 0.1, 2.25, 0.1, -w / 2 + 0.06, 1.12, tankZ, pal.steelDark);
  addBox(ctx, g, 0.1, 2.25, 0.1, w / 2 - 0.06, 1.12, tankZ, pal.steelDark);
  // Hoist trolley
  addBox(ctx, g, 0.34, 0.2, 0.28, -0.4, h + 0.15, tankZ, pal.orangeSafety);
  addCyl(ctx, g, 0.014, 0.014, 0.65, -0.4, h - 0.22, tankZ, pal.chrome, 8);
  addBox(ctx, g, 0.5, 0.28, 0.5, -0.4, 1.38, tankZ, pal.steelLight);

  // Side control cabinet with HMI (6 кВт)
  addBox(ctx, g, 0.42, 1.45, 0.5, w / 2 - 0.22, 0.72, 0.85, pal.steelLight);
  const hmiTex = createHmiScreenTexture(ctx, 'ФОСФАТ 6 кВт', ['T1: 55°C  T3: 62°C', 'ТАЙМЕР: 04:20', 'НАГРЕВ: ВКЛ']);
  const hmiMat = ctx.makeMat({ map: hmiTex, emissive: 0x0b192c, emissiveMap: hmiTex, emissiveIntensity: 0.65 });
  addBox(ctx, g, 0.28, 0.2, 0.02, w / 2 - 0.22, 1.2, 1.11, hmiMat);

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildElectricalPanel(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 0.65 x 1.6 x 0.4

  // Grey steel switchgear cabinet centered at local origin so rotationY = Math.PI / 2
  // places its back flush against West wall (X = 0.13) and front facing East (+X).
  addBox(ctx, g, w, h, d, 0, h / 2, 0, pal.steelLight);
  addBox(ctx, g, w - 0.06, h - 0.1, 0.04, 0, h / 2, d / 2 + 0.01, pal.galvanized);

  // High-voltage warning decal
  const warnTex = createWarningSignTexture(ctx, 'ЭЩ · 380В', 'ОПАСНО');
  const warnMat = ctx.makeMat({ map: warnTex });
  addBox(ctx, g, 0.26, 0.26, 0.015, 0, h * 0.78, d / 2 + 0.03, warnMat);

  // Breaker window & switches
  addBox(ctx, g, 0.45, 0.36, 0.02, 0, h * 0.46, d / 2 + 0.025, pal.steelDark);
  for (let i = 0; i < 6; i++) {
    addBox(ctx, g, 0.045, 0.08, 0.03, -0.15 + i * 0.06, h * 0.46, d / 2 + 0.04, pal.rubberBlack);
  }

  // Main rotary disconnect & indicator LEDs
  addBox(ctx, g, 0.1, 0.1, 0.03, -0.22, h * 0.24, d / 2 + 0.03, pal.redSafety);
  const greenLed = ctx.makeMat({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.2 });
  const redLed = ctx.makeMat({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.1 });
  addCyl(ctx, g, 0.018, 0.018, 0.03, 0.14, h * 0.25, d / 2 + 0.03, greenLed, 10, Math.PI / 2);
  addCyl(ctx, g, 0.018, 0.018, 0.03, 0.21, h * 0.25, d / 2 + 0.03, redLed, 10, Math.PI / 2);

  // Top cable conduits entering wall
  [-0.2, 0, 0.2].forEach((cx) => {
    addCyl(ctx, g, 0.024, 0.024, 0.85, cx, h + 0.42, -0.06, pal.galvanized, 10);
  });

  // Swap w/d for quarter-turn rotationY = Math.PI / 2
  const isQuarterTurn = Math.abs(Math.sin(def.rotationY ?? 0)) > 0.7;
  addBoxCollider(
    ctx,
    def.position.x,
    def.position.z,
    (isQuarterTurn ? d : w) + 0.04,
    (isQuarterTurn ? w : d) + 0.04,
    def.id,
  );
  return g;
}

function buildIndustrialSink(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const r = def.size.w * 0.5; // e.g. 0.55m for eq-sink, 0.39m for eq-phosphating-sink

  // Cylindrical pedestal
  addCyl(ctx, g, r * 0.58, r * 0.65, 0.62, 0, 0.31, 0, pal.steelDark, 24);

  // Deep round stainless basin via LatheGeometry
  const pts = [
    new THREE.Vector2(0.0, 0.62),
    new THREE.Vector2(r * 0.86, 0.62),
    new THREE.Vector2(r, 0.72),
    new THREE.Vector2(r, 0.9),
    new THREE.Vector2(r - 0.05, 0.9),
    new THREE.Vector2(r - 0.06, 0.68),
    new THREE.Vector2(0.0, 0.66),
  ];
  const latheGeo = ctx.trackGeo(new THREE.LatheGeometry(pts, 28));
  const basin = new THREE.Mesh(latheGeo, pal.stainless);
  basin.castShadow = true;
  basin.receiveShadow = true;
  g.add(basin);

  // Drain strainer
  addCyl(ctx, g, 0.07, 0.07, 0.015, 0, 0.668, 0, pal.steelDark, 14);

  // Gooseneck chrome faucet at back (-Z)
  const faucetCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.9, -r + 0.08),
    new THREE.Vector3(0, 1.24, -r + 0.08),
    new THREE.Vector3(0, 1.32, -r + 0.22),
    new THREE.Vector3(0, 1.18, -r + 0.32),
  ]);
  const faucetGeo = ctx.trackGeo(new THREE.TubeGeometry(faucetCurve, 16, 0.018, 10, false));
  const faucet = new THREE.Mesh(faucetGeo, pal.chrome);
  faucet.castShadow = true;
  g.add(faucet);
  // Valve handles
  addBox(ctx, g, 0.16, 0.03, 0.04, 0, 0.96, -r + 0.08, pal.chrome);

  addBoxCollider(ctx, def.position.x, def.position.z, def.size.w, def.size.d, def.id);
  return g;
}

function buildPlanetaryMixer(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 2.2 x 2.6 x 1.8

  // Heavy base plate + rear hydraulic lift column
  addBox(ctx, g, 1.5, 0.12, 1.55, -0.15, 0.06, 0, pal.steelDark);
  addBox(ctx, g, 0.52, h - 0.45, 0.55, -0.15, (h - 0.45) / 2 + 0.1, -0.45, pal.tealIndustrial);
  // Hydraulic chrome lift piston
  addCyl(ctx, g, 0.11, 0.11, 1.1, -0.15, 1.75, -0.45, pal.chrome, 16);

  // Top heavy C-frame cantilever gearbox head
  addBox(ctx, g, 0.95, 0.38, 1.25, -0.15, h - 0.45, -0.05, pal.tealIndustrial);
  // 20 kW main electric motor on rear of head
  addCyl(ctx, g, 0.24, 0.24, 0.58, -0.15, h - 0.05, -0.35, pal.blueIndustrial, 20);
  addBox(ctx, g, 0.44, 0.14, 0.44, -0.15, h + 0.25, -0.35, pal.steelDark);

  // Stainless mixing bowl / vat on caster wheels in front
  const vatZ = 0.25;
  addCyl(ctx, g, 0.58, 0.55, 0.88, -0.15, 0.56, vatZ, pal.stainless, 28);
  addCyl(ctx, g, 0.62, 0.62, 0.06, -0.15, 1.0, vatZ, pal.steelDark, 28); // Bowl rim
  // Dark viscous paste batch inside vat
  const pasteMat = ctx.makeMat({ color: 0x475569, roughness: 0.35, metalness: 0.15 });
  addCyl(ctx, g, 0.53, 0.53, 0.04, -0.15, 0.92, vatZ, pasteMat, 24);

  // Animated rotating planetary agitator head
  const turret = new THREE.Group();
  turret.position.set(-0.15, h - 0.65, vatZ);
  addCyl(ctx, turret, 0.36, 0.36, 0.12, 0, 0, 0, pal.steelDark, 20);

  // Twin counter-rotating agitator blades
  [-0.2, 0.2].forEach((bx, i) => {
    const bladeGroup = new THREE.Group();
    bladeGroup.position.set(bx, -0.5, 0);
    addCyl(ctx, bladeGroup, 0.028, 0.028, 0.9, 0, 0, 0, pal.chrome, 12);
    addBox(ctx, bladeGroup, 0.22, 0.05, 0.04, 0, -0.32, 0, pal.stainless);
    addBox(ctx, bladeGroup, 0.18, 0.05, 0.04, 0, -0.12, 0, pal.stainless, Math.PI / 3);
    turret.add(bladeGroup);
    ctx.rotors.push({ object: bladeGroup, axis: 'y', speed: i === 0 ? -4.2 : 4.2 });
  });

  g.add(turret);
  ctx.rotors.push({ object: turret, axis: 'y', speed: 1.4 });

  // Side control pedestal + HMI & Emergency Stop button box
  const ctrlX = w * 0.5 - 0.25;
  addBox(ctx, g, 0.42, 1.38, 0.42, ctrlX, 0.69, 0.25, pal.steelLight);
  const hmiTex = createHmiScreenTexture(ctx, 'МИКСЕР 20 кВт', ['ОБОРОТЫ: 42 RPM', 'ТОК: 28.4 A', 'ДАВЛЕНИЕ: OK']);
  const hmiMat = ctx.makeMat({ map: hmiTex, emissive: 0x0b192c, emissiveMap: hmiTex, emissiveIntensity: 0.65 });
  addBox(ctx, g, 0.3, 0.22, 0.02, ctrlX, 1.18, 0.47, hmiMat);
  // Emergency stop box
  addBox(ctx, g, 0.16, 0.16, 0.08, ctrlX, 0.9, 0.49, pal.yellowSafety);
  addCyl(ctx, g, 0.036, 0.036, 0.05, ctrlX, 0.9, 0.54, pal.redSafety, 14, Math.PI / 2);

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildJacketedDissolver(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 1.2 x 2.6 x 2.0

  // Heavy base & hydraulic column at back (-Z)
  addBox(ctx, g, w - 0.1, 0.12, d - 0.1, 0, 0.06, 0, pal.steelDark);
  addCyl(ctx, g, 0.16, 0.18, 1.85, 0, 1.0, -0.62, pal.steelDark, 18);
  addBox(ctx, g, 0.56, 0.32, 1.1, 0, h - 0.42, -0.15, pal.blueIndustrial);
  // Top 15 kW vertical motor
  addCyl(ctx, g, 0.2, 0.2, 0.52, 0, h - 0.05, -0.45, pal.blueIndustrial, 18);

  // Tall jacketed stainless vessel in front (+Z)
  const vZ = 0.25;
  addCyl(ctx, g, 0.48, 0.48, 1.35, 0, 0.85, vZ, pal.stainless, 28);
  // Cooling/heating jacket rings
  [0.45, 0.85, 1.25].forEach((ry) => {
    addCyl(ctx, g, 0.505, 0.505, 0.05, 0, ry, vZ, pal.steelDark, 28);
  });
  // Sight glass on upper rim
  addCyl(ctx, g, 0.11, 0.11, 0.08, 0, 1.32, vZ + 0.47, pal.brass, 16, Math.PI / 2);
  addCyl(ctx, g, 0.08, 0.08, 0.09, 0, 1.32, vZ + 0.47, pal.glass, 16, Math.PI / 2);

  // Flanged thermal pipes (hot red / cold blue valves)
  addPipeBetween(ctx, g, new THREE.Vector3(-0.46, 0.45, vZ), new THREE.Vector3(-0.56, 0.45, -0.55), 0.032, pal.copper);
  addPipeBetween(ctx, g, new THREE.Vector3(0.46, 1.22, vZ), new THREE.Vector3(0.56, 1.22, -0.55), 0.032, pal.blueIndustrial);
  addCyl(ctx, g, 0.05, 0.05, 0.04, -0.52, 0.45, 0.05, pal.redSafety, 12, 0, Math.PI / 2);

  // Spinning high-speed disperser shaft & sawtooth Cowles blade
  const shaftGroup = new THREE.Group();
  shaftGroup.position.set(0, 1.55, vZ);
  addCyl(ctx, shaftGroup, 0.03, 0.03, 1.2, 0, 0.1, 0, pal.chrome, 12);
  addCyl(ctx, shaftGroup, 0.18, 0.18, 0.025, 0, -0.42, 0, pal.orangeSafety, 16);
  for (let t = 0; t < 8; t++) {
    const a = (t / 8) * Math.PI * 2;
    addBox(ctx, shaftGroup, 0.04, 0.04, 0.02, Math.cos(a) * 0.18, -0.42, Math.sin(a) * 0.18, pal.chrome, a);
  }
  g.add(shaftGroup);
  ctx.rotors.push({ object: shaftGroup, axis: 'y', speed: 10.0 });

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildOpenDissolver(
  ctx: BuildContext,
  pal: Palette,
  def: EquipmentDef,
  vatRadius: number,
  vatHeight: number,
  spinSpeed: number,
  batchColor: number,
): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size;

  // Base plate + hydraulic stand column at back (-Z)
  addBox(ctx, g, w - 0.15, 0.1, d - 0.15, 0, 0.05, 0, pal.steelDark);
  addCyl(ctx, g, 0.13, 0.15, h * 0.72, 0, h * 0.38, -d * 0.28, pal.steelLight, 16);
  // Cantilever V-belt head
  addBox(ctx, g, 0.46, 0.24, d * 0.62, 0, h - 0.34, -0.05, pal.blueIndustrial);
  // Electric motor at rear
  addCyl(ctx, g, 0.16, 0.16, 0.42, 0, h - 0.04, -d * 0.26, pal.steelDark, 16);

  // Open stainless tub in front (+Z)
  const vZ = 0.22;
  addCyl(ctx, g, vatRadius, vatRadius * 0.96, vatHeight, 0, 0.12 + vatHeight / 2, vZ, pal.stainless, 24);
  const batchMat = ctx.makeMat({ color: batchColor, roughness: 0.3, metalness: 0.1 });
  addCyl(ctx, g, vatRadius - 0.04, vatRadius - 0.04, 0.04, 0, 0.12 + vatHeight - 0.06, vZ, batchMat, 20);

  // Side clamping arms
  addBox(ctx, g, 0.06, 0.06, 0.35, -vatRadius - 0.04, 0.45, 0.05, pal.orangeSafety);
  addBox(ctx, g, 0.06, 0.06, 0.35, vatRadius + 0.04, 0.45, 0.05, pal.orangeSafety);

  // Spinning disperser shaft + Cowles disc impeller
  const shaft = new THREE.Group();
  shaft.position.set(0, h - 0.45, vZ);
  addCyl(ctx, shaft, 0.025, 0.025, h - 0.65, 0, -(h - 0.65) / 2, 0, pal.chrome, 12);
  const discY = -(h - 0.45) + 0.12 + vatHeight - 0.03;
  addCyl(ctx, shaft, vatRadius * 0.42, vatRadius * 0.42, 0.02, 0, discY, 0, pal.chrome, 14);
  for (let t = 0; t < 6; t++) {
    const a = (t / 6) * Math.PI * 2;
    addBox(
      ctx,
      shaft,
      0.035,
      0.03,
      0.015,
      Math.cos(a) * vatRadius * 0.42,
      discY,
      Math.sin(a) * vatRadius * 0.42,
      pal.orangeSafety,
      a,
    );
  }
  g.add(shaft);
  ctx.rotors.push({ object: shaft, axis: 'y', speed: spinSpeed });

  // Side VFD control box
  addBox(ctx, g, 0.26, 0.45, 0.22, w * 0.36, 1.15, -d * 0.18, pal.steelDark);

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildDryer(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 1.4 x 1.4 x 0.8

  addBox(ctx, g, w, 0.08, d, 0, 0.04, 0, pal.steelDark);
  addBox(ctx, g, w - 0.04, h - 0.08, d - 0.04, 0, 0.08 + (h - 0.08) / 2, 0, pal.steelLight);
  addBox(ctx, g, w * 0.45, h - 0.1, d - 0.02, -w * 0.26, h / 2, 0, pal.blueIndustrial);

  // Louver condenser grille on front (-X faces west door, +Z faces receiver)
  for (let i = 0; i < 6; i++) {
    addBox(ctx, g, 0.04, 0.03, d * 0.65, -w / 2 - 0.01, 0.35 + i * 0.14, 0, pal.steelDark);
  }
  const ledTex = createLedDisplayTexture(ctx, 'ОСУШИТЕЛЬ', '+3.0 °C', '1 кВт  OK', '#38bdf8');
  const ledMat = ctx.makeMat({ map: ledTex, emissive: 0x0f172a, emissiveMap: ledTex, emissiveIntensity: 0.7 });
  addBox(ctx, g, 0.02, 0.14, 0.26, -w / 2 - 0.01, 1.15, 0, ledMat);

  // Top pipe flanges
  addCyl(ctx, g, 0.05, 0.05, 0.18, 0.25, h + 0.08, -0.15, pal.blueIndustrial, 12);
  addCyl(ctx, g, 0.05, 0.05, 0.18, 0.25, h + 0.08, 0.15, pal.blueIndustrial, 12);

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildAirReceiver(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const r = def.size.w * 0.5; // 0.42m
  const h = def.size.h; // 2.2m

  // 3 steel support legs
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    addBox(ctx, g, 0.07, 0.34, 0.07, Math.cos(a) * (r - 0.08), 0.17, Math.sin(a) * (r - 0.08), pal.steelDark);
  }

  // Domed vertical pressure vessel via LatheGeometry
  const pts = [
    new THREE.Vector2(0.0, 0.26),
    new THREE.Vector2(r * 0.75, 0.3),
    new THREE.Vector2(r, 0.42),
    new THREE.Vector2(r, h - 0.32),
    new THREE.Vector2(r * 0.75, h - 0.12),
    new THREE.Vector2(0.0, h - 0.04),
  ];
  const vesselGeo = ctx.trackGeo(new THREE.LatheGeometry(pts, 28));
  const vessel = new THREE.Mesh(vesselGeo, pal.blueIndustrial);
  vessel.castShadow = true;
  vessel.receiveShadow = true;
  g.add(vessel);

  // Brass safety relief valve on top
  addCyl(ctx, g, 0.035, 0.04, 0.18, 0, h + 0.04, 0, pal.brass, 12);
  // Circular pressure gauge facing West (-X)
  const gaugeTex = createGaugeTexture(ctx, 'bar', 0.72, '12 bar');
  const gaugeMat = ctx.makeMat({ map: gaugeTex });
  addCyl(ctx, g, 0.09, 0.09, 0.04, -r - 0.04, 1.45, 0, gaugeMat, 16, 0, Math.PI / 2);

  addBoxCollider(ctx, def.position.x, def.position.z, def.size.w, def.size.d, def.id);
  return g;
}

function buildCompressor(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 1.8 x 1.7 x 0.9

  // Acoustic enclosure
  addBox(ctx, g, w, 0.1, d, 0, 0.05, 0, pal.steelDark);
  addBox(ctx, g, w, h - 0.1, d, 0, 0.1 + (h - 0.1) / 2, 0, pal.blueIndustrial);
  addBox(ctx, g, w * 0.38, h - 0.12, d + 0.02, -w * 0.3, h / 2 + 0.04, 0, pal.steelDark);

  // Vent grilles on West (-X) & North (-Z)
  for (let i = 0; i < 5; i++) {
    addBox(ctx, g, 0.03, 0.04, d * 0.65, -w / 2 - 0.01, 0.45 + i * 0.16, 0, pal.steelLight);
  }
  // Top cooling fan with spinning blades
  const fanGroup = new THREE.Group();
  fanGroup.position.set(0.25, h + 0.02, 0);
  addCyl(ctx, fanGroup, 0.24, 0.24, 0.04, 0, 0, 0, pal.steelDark, 20);
  for (let b = 0; b < 4; b++) {
    const blade = addBox(ctx, fanGroup, 0.36, 0.02, 0.06, 0, 0.02, 0, pal.chrome, (b / 4) * Math.PI);
    blade.castShadow = false;
  }
  g.add(fanGroup);
  ctx.rotors.push({ object: fanGroup, axis: 'y', speed: 6.0 });

  // Control HMI screen facing West (-X)
  const hmiTex = createHmiScreenTexture(ctx, 'КОМПРЕССОР 30кВт', ['ДАВЛЕНИЕ: 8.1 bar', 'МАСЛО: 82 °C', 'НАГРУЗКА: 86%']);
  const hmiMat = ctx.makeMat({ map: hmiTex, emissive: 0x0b192c, emissiveMap: hmiTex, emissiveIntensity: 0.65 });
  addBox(ctx, g, 0.02, 0.2, 0.3, -w / 2 - 0.015, 1.25, -0.15, hmiMat);
  addCyl(ctx, g, 0.035, 0.035, 0.04, -w / 2 - 0.02, 1.0, 0.12, pal.redSafety, 12, 0, Math.PI / 2);

  // Blue pneumatic header pipes connecting Compressor (Z=33.15) -> Air Receiver (Z=32.1) -> Dryer (Z=30.9) -> North wall
  const pCompOut = new THREE.Vector3(0.15, 1.85, 0);
  const pRecTop = new THREE.Vector3(0.15, 1.85, -1.05);
  const pDryerTop = new THREE.Vector3(0.15, 1.85, -2.25);
  const pMainExit = new THREE.Vector3(0.15, 2.35, -3.0);
  addPipeBetween(ctx, g, new THREE.Vector3(0.15, h, 0), pCompOut, 0.04, pal.blueIndustrial);
  addPipeBetween(ctx, g, pCompOut, pRecTop, 0.04, pal.blueIndustrial);
  addPipeBetween(ctx, g, pRecTop, new THREE.Vector3(0, 2.0, -1.05), 0.04, pal.blueIndustrial);
  addPipeBetween(ctx, g, pRecTop, pDryerTop, 0.04, pal.blueIndustrial);
  addPipeBetween(ctx, g, pDryerTop, new THREE.Vector3(0.25, 1.48, -2.1), 0.04, pal.blueIndustrial);
  addPipeBetween(ctx, g, pDryerTop, pMainExit, 0.04, pal.blueIndustrial);

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildPalletRackRow(
  ctx: BuildContext,
  pal: Palette,
  def: EquipmentDef,
  variant: 'finished' | 'raw',
): THREE.Group {
  const g = new THREE.Group();
  const { w, h, d } = def.size; // 7.8 x 3.2 x 1.3
  const bays = 3;
  const bayW = w / bays;

  // 4 upright royal-blue steel frames
  for (let i = 0; i <= bays; i++) {
    const ux = -w / 2 + i * bayW;
    addBox(ctx, g, 0.08, h, 0.08, ux, h / 2, -d / 2 + 0.05, pal.blueIndustrial);
    addBox(ctx, g, 0.08, h, 0.08, ux, h / 2, d / 2 - 0.05, pal.blueIndustrial);
    // Horizontal crossbars on frame
    [0.4, 1.4, 2.4].forEach((by) => {
      addBox(ctx, g, 0.05, 0.05, d - 0.1, ux, by, 0, pal.blueIndustrial);
    });
  }

  // Orange load beams + decking + stocked goods at 3 levels
  const beamLevels = [0.22, 1.25, 2.25];
  beamLevels.forEach((ly, lvlIdx) => {
    addBox(ctx, g, w, 0.1, 0.07, 0, ly, -d / 2 + 0.05, pal.orangeSafety);
    addBox(ctx, g, w, 0.1, 0.07, 0, ly, d / 2 - 0.05, pal.orangeSafety);
    // Wire deck panels per bay
    for (let b = 0; b < bays; b++) {
      const bx = -w / 2 + (b + 0.5) * bayW;
      addBox(ctx, g, bayW - 0.12, 0.03, d - 0.12, bx, ly + 0.04, 0, pal.galvanized);

      // Pallets & cargo on each bay
      [-0.65, 0.65].forEach((pxOff, pIdx) => {
        const px = bx + pxOff;
        addBox(ctx, g, 1.05, 0.09, 1.0, px, ly + 0.1, 0, pal.wood);
        if (variant === 'finished') {
          if ((lvlIdx + b + pIdx) % 2 === 0) {
            // Stacked white & blue 20L paint pails
            [-0.25, 0.25].forEach((ox) => {
              [-0.22, 0.22].forEach((oz) => {
                addCyl(ctx, g, 0.16, 0.14, 0.36, px + ox, ly + 0.33, oz, pal.whiteGloss, 14);
                addCyl(ctx, g, 0.165, 0.165, 0.04, px + ox, ly + 0.52, oz, pal.blueIndustrial, 14);
              });
            });
          } else {
            // Carton shipping boxes
            addBox(ctx, g, 0.92, 0.62, 0.88, px, ly + 0.45, 0, pal.cardboard);
          }
        } else {
          if ((lvlIdx + b + pIdx) % 2 === 0) {
            // 200L blue steel chemical drums
            addCyl(ctx, g, 0.26, 0.26, 0.78, px - 0.27, ly + 0.53, 0, pal.blueIndustrial, 16);
            addCyl(ctx, g, 0.26, 0.26, 0.78, px + 0.27, ly + 0.53, 0, pal.tealIndustrial, 16);
          } else {
            // IBC / bulk pigment bags
            addBox(ctx, g, 0.9, 0.68, 0.85, px, ly + 0.48, 0, pal.whiteGloss);
            addBox(ctx, g, 0.94, 0.05, 0.89, px, ly + 0.48, 0, pal.steelDark);
          }
        }
      });
    }
  });

  addBoxCollider(ctx, def.position.x, def.position.z, w, d, def.id);
  return g;
}

function buildSeptic(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const r = def.size.w * 0.5; // 1.3m

  // Main concrete collar base
  addCyl(ctx, g, r, r + 0.06, 0.26, 0, 0.13, 0, pal.concrete, 32);
  // Precast tapered concrete manhole neck
  addCyl(ctx, g, 0.52, 0.68, 0.22, 0, 0.37, 0, pal.concrete, 28);
  // Dark cast-iron hatch lid with rib & lifting lugs
  addCyl(ctx, g, 0.45, 0.46, 0.07, 0, 0.5, 0, pal.steelDark, 24);
  addBox(ctx, g, 0.72, 0.025, 0.04, 0, 0.54, 0, pal.rubberBlack);
  addBox(ctx, g, 0.04, 0.025, 0.72, 0, 0.54, 0, pal.rubberBlack);

  // Vertical vent pipe with mushroom cap
  addCyl(ctx, g, 0.055, 0.055, 0.88, 0.85, 0.55, -0.35, pal.galvanized, 14);
  addCyl(ctx, g, 0.13, 0.15, 0.08, 0.85, 1.0, -0.35, pal.galvanized, 16);

  addBoxCollider(ctx, def.position.x, def.position.z, def.size.w, def.size.d, def.id);
  return g;
}

function buildBrandingWallTrim(ctx: BuildContext, pal: Palette, def: EquipmentDef): THREE.Group {
  const g = new THREE.Group();
  const { w, h } = def.size; // 9.0 x 4.5 on exterior Z=27.14 south face

  // Brushed anodized aluminum architectural perimeter frame
  const anodizedMat = ctx.makeMat({ color: 0x64748b, roughness: 0.28, metalness: 0.82 });
  const trimD = 0.035;
  const trimT = 0.065;
  addBox(ctx, g, w, trimT, trimD, 0, h - trimT / 2, 0.005, anodizedMat); // Top rail
  addBox(ctx, g, w, trimT, trimD, 0, trimT / 2, 0.005, anodizedMat); // Bottom plinth
  addBox(ctx, g, trimT, h - trimT * 2, trimD, -w / 2 + trimT / 2, h / 2, 0.005, anodizedMat); // Left pilaster
  addBox(ctx, g, trimT, h - trimT * 2, trimD, w / 2 - trimT / 2, h / 2, 0.005, anodizedMat); // Right pilaster

  // Subtle architectural corner spec plaque
  const plaqueTex = makeCanvasTexture(ctx, 512, 128, (c, pw, ph) => {
    c.fillStyle = '#0f172a';
    c.fillRect(0, 0, pw, ph);
    c.strokeStyle = '#64748b';
    c.lineWidth = 4;
    c.strokeRect(4, 4, pw - 8, ph - 8);
    c.fillStyle = '#e2e8f0';
    c.font = 'bold 26px sans-serif';
    c.textAlign = 'center';
    c.fillText('ЧЁРНЫЕ ПАНЕЛИ · 9000 мм', pw / 2, 54);
    c.fillStyle = '#94a3b8';
    c.font = 'bold 22px sans-serif';
    c.fillText('ДЛЯ БРЕНДИРОВАНИЯ', pw / 2, 92);
  });
  const plaqueMat = ctx.makeMat({
    map: plaqueTex,
    roughness: 0.4,
    metalness: 0.2,
    emissive: 0x0f172a,
    emissiveMap: plaqueTex,
    emissiveIntensity: 0.35,
  });
  const plaqueX = w / 2 - 0.84;
  const plaqueY = 0.42;
  addBox(ctx, g, 1.32, 0.34, 0.018, plaqueX, plaqueY, 0.01, pal.steelDark);
  addBox(ctx, g, 1.26, 0.28, 0.012, plaqueX, plaqueY, 0.02, plaqueMat);

  // Near-invisible click-capture overlay across the 9.0 x 4.5 m black panel bay
  // so clicking anywhere on the facade selects eq-branding-wall without hiding sandwich ribs.
  const overlayMat = ctx.makeMat({
    color: 0x0f172a,
    roughness: 0.9,
    metalness: 0.1,
    transparent: true,
    opacity: 0.02,
    depthWrite: false,
  });
  const overlay = addBox(ctx, g, w - trimT * 2, h - trimT * 2, 0.012, 0, h / 2, 0, overlayMat);
  overlay.castShadow = false;
  overlay.receiveShadow = false;

  // No extra floor collider: exterior wall-z27-wing-south-branding already provides collision.
  return g;
}

// ============================================================================
// Room Furnishings & Props (non-Equipment interior detail, doorway-safe!)
// ============================================================================

function buildOfficeProps(ctx: BuildContext, pal: Palette, root: THREE.Group): void {
  // L-desk in North-East corner (X: 15.6..17.7, Z: 0.7..2.3), clear of door at Z=4.05..5.10
  const deskGroup = new THREE.Group();
  addBox(ctx, deskGroup, 1.8, 0.05, 0.75, 16.7, 0.74, 1.0, pal.wood);
  addBox(ctx, deskGroup, 0.65, 0.05, 1.35, 17.35, 0.74, 1.65, pal.wood);
  [
    [15.85, 0.7],
    [17.55, 0.7],
    [17.55, 2.25],
    [17.1, 2.25],
  ].forEach(([lx, lz]) => {
    addBox(ctx, deskGroup, 0.05, 0.72, 0.05, lx, 0.36, lz, pal.steelDark);
  });

  // Glowing LCD monitor + keyboard + mouse
  addBox(ctx, deskGroup, 0.58, 0.36, 0.03, 16.65, 1.04, 0.82, pal.rubberBlack);
  const monTex = createMonitorScreenTexture(ctx, 'cad');
  const monMat = ctx.makeMat({ map: monTex, emissive: 0x0f172a, emissiveMap: monTex, emissiveIntensity: 0.75 });
  addBox(ctx, deskGroup, 0.54, 0.32, 0.015, 16.65, 1.04, 0.838, monMat);
  addBox(ctx, deskGroup, 0.06, 0.14, 0.06, 16.65, 0.82, 0.82, pal.steelDark);
  addBox(ctx, deskGroup, 0.42, 0.02, 0.14, 16.65, 0.77, 1.05, pal.rubberBlack);

  // Ergonomic office chair
  addCyl(ctx, deskGroup, 0.28, 0.28, 0.04, 16.55, 0.06, 1.68, pal.steelDark, 5);
  addCyl(ctx, deskGroup, 0.03, 0.03, 0.38, 16.55, 0.26, 1.68, pal.chrome, 10);
  addBox(ctx, deskGroup, 0.46, 0.07, 0.46, 16.55, 0.46, 1.68, pal.rubberBlack);
  addBox(ctx, deskGroup, 0.42, 0.54, 0.07, 16.55, 0.76, 1.9, pal.rubberBlack);

  // Tall filing cabinet in SE corner (X: 17.45, Z: 5.8)
  addBox(ctx, deskGroup, 0.52, 1.45, 0.62, 17.52, 0.725, 5.8, pal.steelLight);
  for (let d = 0; d < 4; d++) {
    addBox(ctx, deskGroup, 0.03, 0.28, 0.54, 17.25, 0.24 + d * 0.34, 5.8, pal.galvanized);
  }

  // Wall whiteboard on East wall (X=17.85, Z=3.6..5.2)
  const wbTex = createWhiteboardTexture(ctx);
  const wbMat = ctx.makeMat({ map: wbTex });
  addBox(ctx, deskGroup, 0.04, 0.95, 1.7, 17.84, 1.62, 4.3, pal.steelDark);
  addBox(ctx, deskGroup, 0.02, 0.87, 1.62, 17.82, 1.62, 4.3, wbMat);

  root.add(deskGroup);
  addBoxCollider(ctx, 16.75, 1.35, 1.9, 1.5, 'prop:office-desk');
  addBoxCollider(ctx, 17.52, 5.8, 0.55, 0.65, 'prop:office-cabinet');
}

function buildSanitaryAndLockerProps(ctx: BuildContext, pal: Palette, root: THREE.Group): void {
  const g = new THREE.Group();

  const addToilet = (cx: number, cz: number) => {
    // Faces North (-Z), cistern against South wall (Z = 16.725)
    addBox(ctx, g, 0.34, 0.42, 0.44, cx, 0.21, cz + 0.04, pal.ceramic);
    addCyl(ctx, g, 0.18, 0.14, 0.12, cx, 0.4, cz - 0.14, pal.ceramic, 16);
    addBox(ctx, g, 0.38, 0.44, 0.18, cx, 0.64, cz + 0.24, pal.ceramic);
    addCyl(ctx, g, 0.022, 0.022, 0.02, cx, 0.87, cz + 0.24, pal.chrome, 12);
  };

  const addWallSinkAndMirror = (cx: number, cz: number, wallFaceX: number) => {
    // Compact basin & mirror mounted on East wall/divider, facing West (-X)
    addBox(ctx, g, 0.21, 0.14, 0.36, cx, 0.82, cz, pal.ceramic);
    addCyl(ctx, g, 0.015, 0.015, 0.12, wallFaceX - 0.05, 0.94, cz, pal.chrome, 10);
    addBox(ctx, g, 0.02, 0.52, 0.34, wallFaceX - 0.012, 1.35, cz, pal.chrome);
  };

  // Туалет Stall 1 (X: 0..1.30, Z: 15.0..16.80, door X: 0.15..1.05)
  addToilet(0.65, 16.38);
  addWallSinkAndMirror(1.12, 15.65, 1.225);

  // Туалет Stall 2 (X: 1.30..2.60, Z: 15.0..16.80, door X: 1.35..2.25)
  addToilet(1.95, 16.38);
  addWallSinkAndMirror(2.42, 15.65, 2.525);

  // Душ и раздевалка (X: 0..4.30, Z: 15.0..19.50 L-shape, doors X: 3.05..3.95 on Z=15 & Z=19.5)
  // Shower in West alcove (X: 0.15..1.05, Z: 16.95..17.90, clear of X=1.1..4.2 walkway)
  addBox(ctx, g, 0.84, 0.08, 0.84, 0.58, 0.04, 17.42, pal.ceramic); // Shower tray
  addBox(ctx, g, 0.84, 1.95, 0.03, 0.58, 1.0, 17.85, pal.glass); // Glass screen
  addCyl(ctx, g, 0.016, 0.016, 1.2, 0.19, 1.5, 17.42, pal.chrome, 10); // Chrome riser
  addCyl(ctx, g, 0.09, 0.04, 0.05, 0.3, 2.08, 17.42, pal.chrome, 14); // Showerhead

  // Row of 4 metal employee lockers along South wall (X: 0.35..2.65, Z: 19.12, facing North -Z)
  for (let i = 0; i < 4; i++) {
    const lx = 0.35 + (i + 0.5) * (2.3 / 4);
    addBox(ctx, g, 0.54, 1.82, 0.44, lx, 0.91, 19.12, pal.steelLight);
    addBox(ctx, g, 0.48, 1.72, 0.02, lx, 0.91, 18.89, pal.blueIndustrial);
    addBox(ctx, g, 0.03, 0.14, 0.03, lx + 0.17, 0.95, 18.875, pal.chrome);
  }

  // Wooden changing bench (X: 1.45..2.35, Z: 17.45)
  addBox(ctx, g, 0.9, 0.05, 0.34, 1.9, 0.45, 17.45, pal.wood);
  [1.55, 2.25].forEach((bx) => {
    addBox(ctx, g, 0.06, 0.42, 0.28, bx, 0.21, 17.45, pal.steelDark);
  });

  root.add(g);
  addBoxCollider(ctx, 1.5, 19.12, 2.32, 0.48, 'prop:lockers');
  addBoxCollider(ctx, 1.9, 17.45, 0.92, 0.36, 'prop:locker-bench');
}

function buildWarehouseProps(ctx: BuildContext, pal: Palette, root: THREE.Group): void {
  const g = new THREE.Group();

  // Helper for compact warehouse shelf unit
  const addShelfUnit = (cx: number, cz: number, w: number, d: number, seed: number) => {
    const levels = [0.22, 1.15, 2.05];
    const postXs = w >= 4.0 ? [-w / 2 + 0.05, 0, w / 2 - 0.05] : [-w / 2 + 0.05, w / 2 - 0.05];
    postXs.forEach((lx) => {
      [-d / 2 + 0.05, d / 2 - 0.05].forEach((lz) => {
        addBox(ctx, g, 0.06, 2.6, 0.06, cx + lx, 1.3, cz + lz, pal.blueIndustrial);
      });
    });
    levels.forEach((ly, li) => {
      addBox(ctx, g, w, 0.07, d, cx, ly, cz, pal.orangeSafety);
      const itemX = cx - w * 0.26;
      if ((li + seed) % 2 === 0) {
        addBox(ctx, g, 0.72, 0.48, 0.65, itemX, ly + 0.28, cz, pal.cardboard);
        addCyl(ctx, g, 0.2, 0.2, 0.62, cx + w * 0.24, ly + 0.35, cz, pal.blueIndustrial, 14);
      } else {
        addBox(ctx, g, 0.36, 0.44, 0.36, itemX, ly + 0.26, cz, pal.whiteGloss);
        addBox(ctx, g, 0.68, 0.45, 0.62, cx + w * 0.22, ly + 0.26, cz, pal.cardboard);
      }
    });
  };

  // Pass-through aisle X: 4.40..7.70 kept 100% open between North & South 2100 portals;
  // all shelves & pallets sit East of X = 7.80.
  addShelfUnit(10.1, 18.8, 4.4, 0.95, 0);
  addShelfUnit(10.1, 15.65, 4.4, 0.95, 1);

  // Pallet with steel drums near East wall
  addBox(ctx, g, 1.0, 0.1, 1.0, 12.25, 0.05, 17.25, pal.wood);
  addCyl(ctx, g, 0.24, 0.24, 0.8, 12.05, 0.5, 17.05, pal.redSafety, 14);
  addCyl(ctx, g, 0.24, 0.24, 0.8, 12.45, 0.5, 17.45, pal.tealIndustrial, 14);

  root.add(g);
  addBoxCollider(ctx, 10.1, 18.8, 4.5, 1.0, 'prop:warehouse-south-rack');
  addBoxCollider(ctx, 10.1, 15.65, 4.5, 1.0, 'prop:warehouse-ne-rack');
  addBoxCollider(ctx, 12.25, 17.25, 1.05, 1.05, 'prop:warehouse-pallet');
}

function buildVideoStudioProps(ctx: BuildContext, pal: Palette, root: THREE.Group): void {
  const g = new THREE.Group();

  // White curved cyclorama backdrop against East wall (X: 16.3..17.8, Z: 15.6..18.9)
  const cycShape = new THREE.Shape();
  cycShape.moveTo(0, 0);
  cycShape.lineTo(1.3, 0);
  cycShape.lineTo(1.3, 2.8);
  cycShape.lineTo(1.22, 2.8);
  cycShape.lineTo(1.22, 0.75);
  cycShape.quadraticCurveTo(1.22, 0.08, 0.55, 0.08);
  cycShape.lineTo(0, 0.08);
  cycShape.closePath();

  const cycGeo = ctx.trackGeo(
    new THREE.ExtrudeGeometry(cycShape, { depth: 3.1, bevelEnabled: false, curveSegments: 16 }),
  );
  const cycMesh = new THREE.Mesh(cycGeo, pal.whiteGloss);
  cycMesh.position.set(16.45, 0, 15.7);
  cycMesh.receiveShadow = true;
  cycMesh.castShadow = true;
  g.add(cycMesh);

  // Product shooting table in front of cyclorama
  addBox(ctx, g, 0.9, 0.04, 1.1, 16.2, 0.78, 17.25, pal.whiteGloss);
  [
    [-0.38, -0.48],
    [0.38, -0.48],
    [-0.38, 0.48],
    [0.38, 0.48],
  ].forEach(([lx, lz]) => {
    addCyl(ctx, g, 0.025, 0.025, 0.76, 16.2 + lx, 0.38, 17.25 + lz, pal.chrome, 10);
  });
  // Sample painted bucket & metal part on table
  addCyl(ctx, g, 0.14, 0.13, 0.28, 16.2, 0.94, 17.15, pal.orangeSafety, 16);
  addBox(ctx, g, 0.24, 0.2, 0.08, 16.2, 0.9, 17.45, pal.blueIndustrial);

  // Cinema camera on tripod at X=15.05, Z=17.25 pointing East (clear of spawnPoint X=14.5)
  const camX = 15.05;
  const camZ = 17.25;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    addPipeBetween(
      ctx,
      g,
      new THREE.Vector3(camX, 1.25, camZ),
      new THREE.Vector3(camX + Math.cos(a) * 0.35, 0, camZ + Math.sin(a) * 0.35),
      0.018,
      pal.rubberBlack,
    );
  }
  addBox(ctx, g, 0.24, 0.18, 0.18, camX, 1.35, camZ, pal.rubberBlack);
  addCyl(ctx, g, 0.06, 0.05, 0.18, camX + 0.18, 1.35, camZ, pal.steelDark, 14, 0, Math.PI / 2);

  // Two glowing studio softbox lights on stands
  const softLightMat = ctx.makeMat({ color: 0xffffff, emissive: 0xfef9c3, emissiveIntensity: 1.4 });
  [16.0, 18.5].forEach((lz) => {
    const lx = 15.35;
    addCyl(ctx, g, 0.02, 0.025, 1.75, lx, 0.88, lz, pal.steelDark, 10);
    addCyl(ctx, g, 0.32, 0.06, 0.04, lx, 0.02, lz, pal.rubberBlack, 6);
    const rotY = lz < 17.25 ? -0.45 : 0.45;
    addBox(ctx, g, 0.14, 0.56, 0.68, lx + 0.06, 1.82, lz, pal.rubberBlack, rotY);
    addBox(ctx, g, 0.02, 0.5, 0.62, lx + 0.13, 1.82, lz, softLightMat, rotY);
  });

  root.add(g);
  addBoxCollider(ctx, 16.2, 17.25, 0.95, 1.15, 'prop:video-table');
}

function buildPackagingProps(ctx: BuildContext, pal: Palette, root: THREE.Group): void {
  const g = new THREE.Group();

  // North side (Z=20.0..21.2, well clear of central aisle Z=22.25..24.35!)
  // Stainless packing worktable
  addBox(ctx, g, 2.4, 0.05, 0.9, -6.2, 0.86, 20.3, pal.stainless);
  [
    [-7.3, 19.9],
    [-5.1, 19.9],
    [-7.3, 20.7],
    [-5.1, 20.7],
  ].forEach(([lx, lz]) => {
    addBox(ctx, g, 0.05, 0.84, 0.05, lx, 0.42, lz, pal.steelDark);
  });
  // Stacks of white/blue paint pails on table
  [-6.8, -6.3, -5.8].forEach((px, idx) => {
    addCyl(ctx, g, 0.15, 0.13, 0.34, px, 1.05, 20.3, pal.whiteGloss, 14);
    addCyl(ctx, g, 0.155, 0.155, 0.04, px, 1.23, 20.3, idx === 1 ? pal.orangeSafety : pal.blueIndustrial, 14);
  });

  // Roller conveyor section linking table to filling machine
  addBox(ctx, g, 1.4, 0.08, 0.65, -4.3, 0.74, 20.3, pal.steelDark);
  for (let r = 0; r < 8; r++) {
    addCyl(ctx, g, 0.03, 0.03, 0.58, -4.92 + r * 0.175, 0.79, 20.3, pal.chrome, 10, Math.PI / 2);
  }
  addBox(ctx, g, 0.05, 0.72, 0.55, -4.9, 0.36, 20.3, pal.steelDark);
  addBox(ctx, g, 0.05, 0.72, 0.55, -3.7, 0.36, 20.3, pal.steelDark);

  // Semi-auto pail filling machine with nozzle & stainless hopper
  addBox(ctx, g, 1.0, 0.82, 0.85, -3.0, 0.41, 20.35, pal.stainless);
  addBox(ctx, g, 0.35, 1.15, 0.42, -3.0, 1.38, 20.1, pal.steelLight);
  addCyl(ctx, g, 0.32, 0.1, 0.52, -3.0, 1.85, 20.35, pal.stainless, 18); // Hopper
  addCyl(ctx, g, 0.025, 0.02, 0.25, -3.0, 1.18, 20.42, pal.chrome, 10); // Nozzle
  addCyl(ctx, g, 0.15, 0.13, 0.34, -3.0, 0.99, 20.42, pal.whiteGloss, 14); // Pail under nozzle

  // South side (Z=25.4..26.6)
  // Second packing & labeling table
  addBox(ctx, g, 2.6, 0.05, 0.9, -5.8, 0.86, 26.1, pal.stainless);
  [
    [-7.0, 25.7],
    [-4.6, 25.7],
    [-7.0, 26.5],
    [-4.6, 26.5],
  ].forEach(([lx, lz]) => {
    addBox(ctx, g, 0.05, 0.84, 0.05, lx, 0.42, lz, pal.steelDark);
  });
  addBox(ctx, g, 0.65, 0.42, 0.55, -6.4, 1.09, 26.1, pal.cardboard);

  // Digital floor scale (X=-2.8, Z=25.9)
  addBox(ctx, g, 0.85, 0.07, 0.85, -2.8, 0.035, 25.9, pal.steelDark);
  addCyl(ctx, g, 0.025, 0.025, 1.05, -2.8, 0.56, 26.32, pal.chrome, 10);
  const scaleTex = createLedDisplayTexture(ctx, 'ВЕСЫ', '25.0 кг', 'ТАРА: 1.2 кг', '#38bdf8');
  const scaleMat = ctx.makeMat({ map: scaleTex, emissive: 0x0f172a, emissiveMap: scaleTex, emissiveIntensity: 0.7 });
  addBox(ctx, g, 0.28, 0.16, 0.06, -2.8, 1.12, 26.32, scaleMat);

  // Pallet of filled paint pails (X=-1.4, Z=25.8)
  addBox(ctx, g, 1.1, 0.1, 1.0, -1.4, 0.05, 25.8, pal.wood);
  [-1.65, -1.15].forEach((px) => {
    [-0.22, 0.22].forEach((oz) => {
      addCyl(ctx, g, 0.15, 0.13, 0.34, px, 0.27, 25.8 + oz, pal.whiteGloss, 12);
      addCyl(ctx, g, 0.15, 0.13, 0.34, px, 0.62, 25.8 + oz, pal.blueIndustrial, 12);
    });
  });

  root.add(g);
  addBoxCollider(ctx, -5.0, 20.32, 4.9, 0.95, 'prop:packaging-north-line');
  addBoxCollider(ctx, -5.8, 26.1, 2.65, 0.95, 'prop:packaging-south-table');
  addBoxCollider(ctx, -1.4, 25.8, 1.15, 1.05, 'prop:packaging-pallet');
}

function buildConsumablesAndOtkProps(ctx: BuildContext, pal: Palette, root: THREE.Group): void {
  const g = new THREE.Group();

  // Хранение расходных материалов (X: 13..18, Z: 19.5..22.0, door at Z=22.0 X=13.5..14.55)
  // North wall steel rack (X: 14.3..17.7, Z: 19.85)
  addBox(ctx, g, 3.4, 0.04, 0.55, 16.0, 0.35, 19.85, pal.steelLight);
  addBox(ctx, g, 3.4, 0.04, 0.55, 16.0, 1.05, 19.85, pal.steelLight);
  addBox(ctx, g, 3.4, 0.04, 0.55, 16.0, 1.75, 19.85, pal.steelLight);
  [14.35, 16.0, 17.65].forEach((ux) => {
    addBox(ctx, g, 0.05, 2.1, 0.55, ux, 1.05, 19.85, pal.steelDark);
  });
  // Pigment buckets & PPE boxes
  const pigCols = [pal.redSafety, pal.yellowSafety, pal.blueIndustrial, pal.tealIndustrial, pal.orangeSafety];
  pigCols.forEach((pMat, idx) => {
    addCyl(ctx, g, 0.14, 0.12, 0.32, 14.7 + idx * 0.62, 0.53, 19.85, pMat, 12);
    addBox(ctx, g, 0.42, 0.34, 0.4, 14.7 + idx * 0.62, 1.24, 19.85, idx % 2 === 0 ? pal.cardboard : pal.whiteGloss);
  });

  // Оперативный ОТК (X: 13..18, Z: 27..30, door X=13.5..14.55, obs window X=15..17.4 sill=1.1)
  // Lab workbench under observation window (Z=27.45, height 0.88 < 1.1m sill)
  addBox(ctx, g, 2.5, 0.05, 0.72, 16.35, 0.86, 27.45, pal.whiteGloss);
  [15.15, 17.55].forEach((lx) => {
    addBox(ctx, g, 0.05, 0.84, 0.68, lx, 0.42, 27.45, pal.steelDark);
  });
  // Viscometer stand + precision digital scale + glass sample jars
  addBox(ctx, g, 0.24, 0.04, 0.24, 15.65, 0.9, 27.45, pal.steelDark);
  addCyl(ctx, g, 0.015, 0.015, 0.45, 15.65, 1.12, 27.45, pal.chrome, 10);
  addBox(ctx, g, 0.16, 0.14, 0.16, 15.65, 1.28, 27.4, pal.blueIndustrial);
  addBox(ctx, g, 0.28, 0.06, 0.26, 16.25, 0.91, 27.45, pal.stainless); // Precision scale
  // Sample jars
  [0, 1, 2].forEach((j) => {
    addCyl(ctx, g, 0.05, 0.05, 0.14, 16.72 + j * 0.15, 0.95, 27.45, pal.glass, 12);
  });
  // Color viewing booth on east end of lab bench
  addBox(ctx, g, 0.5, 0.42, 0.42, 17.28, 1.09, 27.45, pal.steelLight);

  // QC computer desk along South wall (Z=29.45)
  addBox(ctx, g, 1.4, 0.05, 0.65, 16.8, 0.74, 29.45, pal.wood);
  addBox(ctx, g, 0.05, 0.72, 0.6, 16.15, 0.36, 29.45, pal.steelDark);
  addBox(ctx, g, 0.05, 0.72, 0.6, 17.45, 0.36, 29.45, pal.steelDark);
  const otkTex = createMonitorScreenTexture(ctx, 'otk');
  const otkMat = ctx.makeMat({ map: otkTex, emissive: 0x0f172a, emissiveMap: otkTex, emissiveIntensity: 0.75 });
  addBox(ctx, g, 0.54, 0.34, 0.03, 16.8, 1.04, 29.58, pal.rubberBlack);
  addBox(ctx, g, 0.5, 0.3, 0.015, 16.8, 1.04, 29.56, otkMat);
  // Stool
  addCyl(ctx, g, 0.18, 0.18, 0.05, 16.8, 0.48, 28.88, pal.rubberBlack, 14);
  addCyl(ctx, g, 0.025, 0.025, 0.46, 16.8, 0.23, 28.88, pal.chrome, 10);

  // Extra staging drums tucked cleanly against East wall of Mixing bay (X=17.2, Z=24.5)
  addBox(ctx, g, 1.0, 0.1, 1.6, 17.25, 0.05, 24.5, pal.wood);
  addCyl(ctx, g, 0.26, 0.26, 0.82, 17.25, 0.51, 24.1, pal.blueIndustrial, 16);
  addCyl(ctx, g, 0.26, 0.26, 0.82, 17.25, 0.51, 24.9, pal.stainless, 16);

  root.add(g);
  addBoxCollider(ctx, 16.0, 19.85, 3.45, 0.6, 'prop:consumables-rack');
  addBoxCollider(ctx, 16.35, 27.45, 2.55, 0.75, 'prop:otk-bench');
  addBoxCollider(ctx, 16.8, 29.45, 1.45, 0.7, 'prop:otk-desk');
  addBoxCollider(ctx, 17.25, 24.5, 1.05, 1.65, 'prop:mixing-drums');
}

function buildRackingForkliftProp(ctx: BuildContext, pal: Palette, root: THREE.Group): void {
  // Compact yellow electric reach stacker / forklift parked cleanly near North rack (X=-10.6, Z=21.75)
  // Keeps central Z=22.25..24.35 aisle completely wide open!
  const g = new THREE.Group();
  g.position.set(-10.6, 0, 21.78);

  // Main counterweight chassis
  addBox(ctx, g, 1.1, 0.85, 0.78, 0.25, 0.52, 0, pal.yellowSafety);
  addBox(ctx, g, 0.45, 0.35, 0.76, 0.55, 1.05, 0, pal.steelDark); // Battery / counterweight
  // Operator canopy cage
  addBox(ctx, g, 0.9, 0.05, 0.72, 0.2, 1.95, 0, pal.steelDark);
  [
    [-0.2, -0.32],
    [0.6, -0.32],
    [-0.2, 0.32],
    [0.6, 0.32],
  ].forEach(([px, pz]) => {
    addBox(ctx, g, 0.04, 1.05, 0.04, px, 1.44, pz, pal.steelDark);
  });
  // Mast & forks pointing West (-X)
  addBox(ctx, g, 0.1, 2.35, 0.08, -0.35, 1.2, -0.26, pal.steelDark);
  addBox(ctx, g, 0.1, 2.35, 0.08, -0.35, 1.2, 0.26, pal.steelDark);
  addBox(ctx, g, 0.95, 0.04, 0.1, -0.82, 0.12, -0.22, pal.steelLight);
  addBox(ctx, g, 0.95, 0.04, 0.1, -0.82, 0.12, 0.22, pal.steelLight);
  // 4 solid rubber wheels
  [
    [-0.22, -0.36],
    [0.62, -0.36],
    [-0.22, 0.36],
    [0.62, 0.36],
  ].forEach(([wx, wz]) => {
    addCyl(ctx, g, 0.18, 0.18, 0.12, wx, 0.18, wz, pal.rubberBlack, 14, Math.PI / 2);
  });

  root.add(g);
  addBoxCollider(ctx, -10.75, 21.78, 1.9, 0.85, 'prop:electric-stacker');
}

// ============================================================================
// Main Entry Point
// ============================================================================

export function buildEquipment(): EquipmentResult {
  const ctx = createBuildContext();
  const pal = createPalette(ctx);

  const group = new THREE.Group();
  group.name = 'workshop-equipment';

  const interactiveMeshes: THREE.Object3D[] = [];
  const equipmentByMesh = new Map<THREE.Object3D, EquipmentDef>();
  const highlightMap = new Map<string, HighlightEntry>();

  const buildItemGroup = (def: EquipmentDef): THREE.Group => {
    switch (def.id) {
      case 'eq-paint-oven-left':
      case 'eq-paint-oven-right':
        return buildCuringOven(ctx, pal, def);
      case 'eq-paint-booth':
        return buildSprayBooth(ctx, pal, def);
      case 'eq-hvac-north':
        return buildHvacUnit(ctx, pal, def, true);
      case 'eq-hvac-south':
        return buildHvacUnit(ctx, pal, def, false);
      case 'eq-receiving-bay':
        return buildReceivingBay(ctx, pal, def);
      case 'eq-sandblast-booth':
        return buildSandblastBooth(ctx, pal, def);
      case 'eq-phosphating-line':
        return buildPhosphatingLine(ctx, pal, def);
      case 'eq-phosphating-sink':
        return buildIndustrialSink(ctx, pal, def);
      case 'eq-electrical-panel':
        return buildElectricalPanel(ctx, pal, def);
      case 'eq-sink':
        return buildIndustrialSink(ctx, pal, def);
      case 'eq-planetary-mixer':
        return buildPlanetaryMixer(ctx, pal, def);
      case 'eq-dissolver-jacketed':
        return buildJacketedDissolver(ctx, pal, def);
      case 'eq-dissolver-80l':
        return buildOpenDissolver(ctx, pal, def, 0.42, 0.72, 12.0, 0x38bdf8);
      case 'eq-dissolver-40l':
        return buildOpenDissolver(ctx, pal, def, 0.34, 0.58, 14.0, 0xf59e0b);
      case 'eq-dryer':
        return buildDryer(ctx, pal, def);
      case 'eq-air-receiver':
        return buildAirReceiver(ctx, pal, def);
      case 'eq-compressor':
        return buildCompressor(ctx, pal, def);
      case 'eq-rack-north':
        return buildPalletRackRow(ctx, pal, def, 'finished');
      case 'eq-rack-south':
        return buildPalletRackRow(ctx, pal, def, 'raw');
      case 'eq-septic':
        return buildSeptic(ctx, pal, def);
      case 'eq-branding-wall':
        return buildBrandingWallTrim(ctx, pal, def);
      default: {
        const fallback = new THREE.Group();
        addBox(ctx, fallback, def.size.w, def.size.h, def.size.d, 0, def.size.h / 2, 0, pal.steelLight);
        addBoxCollider(ctx, def.position.x, def.position.z, def.size.w, def.size.d, def.id);
        return fallback;
      }
    }
  };

  for (const def of EQUIPMENT) {
    const itemGroup = buildItemGroup(def);
    itemGroup.name = def.id;
    itemGroup.position.set(def.position.x, def.position.y, def.position.z);
    if (def.rotationY) {
      itemGroup.rotation.y = def.rotationY;
    }

    const meshes: THREE.Mesh[] = [];
    const originalEmissives = new Map<THREE.Mesh, { color: number; intensity: number }>();

    itemGroup.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.userData.equipmentId = def.id;
        interactiveMeshes.push(obj);
        equipmentByMesh.set(obj, def);
        meshes.push(obj);
        if (obj.material instanceof THREE.MeshStandardMaterial) {
          originalEmissives.set(obj, {
            color: obj.material.emissive.getHex(),
            intensity: obj.material.emissiveIntensity,
          });
        }
      }
    });

    highlightMap.set(def.id, { meshes, originalEmissives });
    group.add(itemGroup);
  }

  // Build non-interactive room furnishings & props
  const propsGroup = new THREE.Group();
  propsGroup.name = 'workshop-room-props';
  buildOfficeProps(ctx, pal, propsGroup);
  buildSanitaryAndLockerProps(ctx, pal, propsGroup);
  buildWarehouseProps(ctx, pal, propsGroup);
  buildVideoStudioProps(ctx, pal, propsGroup);
  buildPackagingProps(ctx, pal, propsGroup);
  buildConsumablesAndOtkProps(ctx, pal, propsGroup);
  buildRackingForkliftProp(ctx, pal, propsGroup);
  group.add(propsGroup);

  // Highlight state with lazy per-equipment material cloning so shared palette
  // materials never bleed highlight onto unrelated machines.
  let activeHighlightId: string | null = null;
  const clonedHighlightIds = new Set<string>();

  const ensureIsolatedMaterials = (id: string): void => {
    if (clonedHighlightIds.has(id)) return;
    const entry = highlightMap.get(id);
    if (!entry) return;
    for (const mesh of entry.meshes) {
      if (mesh.material instanceof THREE.MeshStandardMaterial) {
        const cloned = ctx.trackMat(mesh.material.clone());
        mesh.material = cloned;
      }
    }
    clonedHighlightIds.add(id);
  };

  const restoreHighlight = (id: string | null): void => {
    if (!id) return;
    const entry = highlightMap.get(id);
    if (!entry) return;
    for (const mesh of entry.meshes) {
      const orig = entry.originalEmissives.get(mesh);
      if (orig && mesh.material instanceof THREE.MeshStandardMaterial) {
        mesh.material.emissive.setHex(orig.color);
        mesh.material.emissiveIntensity = orig.intensity;
      }
    }
  };

  const applyHighlight = (id: string | null, pulseIntensity: number): void => {
    if (!id) return;
    const entry = highlightMap.get(id);
    if (!entry) return;
    ensureIsolatedMaterials(id);
    for (const mesh of entry.meshes) {
      if (mesh.material instanceof THREE.MeshStandardMaterial) {
        const orig = entry.originalEmissives.get(mesh);
        // Preserve already-emissive displays/LEDs while tinting everything else
        if (orig && orig.intensity > 0.5) {
          mesh.material.emissive.setHex(orig.color);
          mesh.material.emissiveIntensity = orig.intensity;
        } else {
          mesh.material.emissive.setHex(0x38bdf8);
          mesh.material.emissiveIntensity = pulseIntensity;
        }
      }
    }
  };

  const setHighlighted = (equipmentId: string | null): void => {
    if (activeHighlightId === equipmentId) return;
    restoreHighlight(activeHighlightId);
    activeHighlightId = equipmentId;
    applyHighlight(activeHighlightId, 0.35);
  };

  const update = (delta: number, elapsed: number): void => {
    for (const r of ctx.rotors) {
      r.object.rotation[r.axis] += delta * r.speed;
    }
    if (activeHighlightId) {
      const pulse = 0.25 + 0.16 * Math.sin(elapsed * 4.5);
      applyHighlight(activeHighlightId, pulse);
    }
  };

  const dispose = (): void => {
    for (const gItem of ctx.geometries) gItem.dispose();
    for (const mItem of ctx.materials) mItem.dispose();
    for (const tItem of ctx.textures) tItem.dispose();
  };

  return {
    group,
    colliders: ctx.colliders,
    interactiveMeshes,
    equipmentByMesh,
    setHighlighted,
    update,
    dispose,
  };
}
