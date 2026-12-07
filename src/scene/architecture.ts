import * as THREE from 'three';
import {
  EXTERIOR_WALL_THICKNESS,
  ROOMS,
  WALLS,
  WALL_HEIGHT_COMPRESSOR,
  WALL_HEIGHT_STANDARD,
  WORLD_BOUNDS,
  computeWallSegmentsAndColliders,
} from '../data/floorplan';
import type {
  AABBCollider,
  ArchitectureResult,
  OpeningDef,
  OpeningInstance,
  WallDef,
  WallSegment,
} from '../types';
import { createWorkshopTextures, type WorkshopTextures } from './textures';

export interface WorkshopArchitectureResult extends ArchitectureResult {
  dimensionsGroup: THREE.Group;
  setDimensionsVisible: (visible: boolean) => void;
}

const EPS = 1e-4;
const DOOR_OPEN_ANGLE = THREE.MathUtils.degToRad(102);

function scaleBoxUVs(
  geometry: THREE.BoxGeometry,
  sx: number,
  sy: number,
  sz: number,
  tileU: number,
  tileV: number,
  offsetX = 0,
  offsetY = 0,
  offsetZ = 0,
): THREE.BoxGeometry {
  const pos = geometry.attributes.position;
  const norm = geometry.attributes.normal;
  const uv = geometry.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i) + offsetX;
    const py = pos.getY(i) + offsetY;
    const pz = pos.getZ(i) + offsetZ;
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));

    if (nx > 0.5) {
      uv.setXY(i, (pz + sz * 0.5) / tileU, (py + sy * 0.5) / tileV);
    } else if (ny > 0.5) {
      uv.setXY(i, (px + sx * 0.5) / tileU, (pz + sz * 0.5) / tileV);
    } else {
      uv.setXY(i, (px + sx * 0.5) / tileU, (py + sy * 0.5) / tileV);
    }
  }
  uv.needsUpdate = true;
  return geometry;
}

function makeDimensionSprite(
  text: string,
  subtext?: string,
): { sprite: THREE.Sprite; texture: THREE.CanvasTexture; material: THREE.SpriteMaterial } {
  const canvas = document.createElement('canvas');
  canvas.width = subtext && subtext.length > 16 ? 340 : 256;
  canvas.height = subtext ? 96 : 72;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dark CAD pill background
  const r = 14;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(8, 8, canvas.width - 16, canvas.height - 16, r);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 32px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, subtext ? 38 : canvas.height / 2 + 1);

  if (subtext) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 18px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(subtext, canvas.width / 2, 68, canvas.width - 28);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: true,
    depthWrite: false,
  });

  const sprite = new THREE.Sprite(material);
  sprite.scale.set(1.65 * (canvas.width / 256), subtext ? 0.62 : 0.46, 1);
  return { sprite, texture, material };
}

export function buildArchitecture(): WorkshopArchitectureResult {
  const textures: WorkshopTextures = createWorkshopTextures();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const group = new THREE.Group();
  group.name = 'workshop-architecture';

  const floorsGroup = new THREE.Group();
  floorsGroup.name = 'workshop-floors';
  group.add(floorsGroup);

  const markingsGroup = new THREE.Group();
  markingsGroup.name = 'workshop-floor-markings';
  group.add(markingsGroup);

  const wallsGroup = new THREE.Group();
  wallsGroup.name = 'workshop-walls';
  group.add(wallsGroup);

  const openingsGroup = new THREE.Group();
  openingsGroup.name = 'workshop-openings';
  group.add(openingsGroup);

  const exteriorGroup = new THREE.Group();
  exteriorGroup.name = 'workshop-exterior';
  group.add(exteriorGroup);

  const roofGroup = new THREE.Group();
  roofGroup.name = 'workshop-roof';
  group.add(roofGroup);

  const dimensionsGroup = new THREE.Group();
  dimensionsGroup.name = 'dimensionsGroup';
  group.add(dimensionsGroup);

  // =========================================================
  // SHARED PBR MATERIALS
  // =========================================================
  const epoxyMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.epoxyFloor.map,
      roughnessMap: textures.epoxyFloor.roughnessMap,
      roughness: 0.42,
      metalness: 0.08,
    }),
  );

  const concreteFloorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.concreteFloor.map,
      roughnessMap: textures.concreteFloor.roughnessMap,
      bumpMap: textures.concreteFloor.bumpMap,
      bumpScale: 0.015,
      roughness: 0.88,
      metalness: 0.04,
    }),
  );

  const tileFloorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.ceramicTileFloor.map,
      roughnessMap: textures.ceramicTileFloor.roughnessMap,
      bumpMap: textures.ceramicTileFloor.bumpMap,
      bumpScale: 0.01,
      roughness: 0.45,
      metalness: 0.05,
    }),
  );

  const tileWallMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.ceramicTileWall.map,
      roughnessMap: textures.ceramicTileWall.roughnessMap,
      bumpMap: textures.ceramicTileWall.bumpMap,
      bumpScale: 0.008,
      roughness: 0.3,
      metalness: 0.04,
    }),
  );

  const asphaltMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.asphaltCourtyard.map,
      roughnessMap: textures.asphaltCourtyard.roughnessMap,
      bumpMap: textures.asphaltCourtyard.bumpMap,
      bumpScale: 0.025,
      roughness: 0.94,
      metalness: 0.02,
    }),
  );

  const apronMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.apronConcrete.map,
      bumpMap: textures.apronConcrete.bumpMap,
      bumpScale: 0.015,
      roughness: 0.85,
      metalness: 0.03,
    }),
  );

  const sandwichMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.sandwichPanel.map,
      roughnessMap: textures.sandwichPanel.roughnessMap,
      bumpMap: textures.sandwichPanel.bumpMap,
      bumpScale: 0.015,
      roughness: 0.55,
      metalness: 0.22,
    }),
  );

  const blackSandwichMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.blackSandwichPanel.map,
      roughnessMap: textures.blackSandwichPanel.roughnessMap,
      bumpMap: textures.blackSandwichPanel.bumpMap,
      bumpScale: 0.018,
      roughness: 0.72,
      metalness: 0.25,
    }),
  );

  const interiorWallMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.interiorWall.map,
      roughnessMap: textures.interiorWall.roughnessMap,
      roughness: 0.82,
      metalness: 0.02,
    }),
  );

  const concreteWallMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.concreteWall.map,
      bumpMap: textures.concreteWall.bumpMap,
      bumpScale: 0.02,
      roughness: 0.88,
      metalness: 0.04,
    }),
  );

  const acousticMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.acousticFoam.map,
      roughnessMap: textures.acousticFoam.roughnessMap,
      bumpMap: textures.acousticFoam.bumpMap,
      bumpScale: 0.03,
      roughness: 0.96,
      metalness: 0.02,
    }),
  );

  const hazardMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.hazardStripe,
      roughness: 0.55,
      metalness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );

  const steelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.brushedSteel.map,
      roughnessMap: textures.brushedSteel.roughnessMap,
      color: 0xb8c2cc,
      roughness: 0.38,
      metalness: 0.78,
    }),
  );

  const darkSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.brushedSteel.map,
      roughnessMap: textures.brushedSteel.roughnessMap,
      color: 0x334155,
      roughness: 0.45,
      metalness: 0.72,
    }),
  );

  const industrialDoorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.brushedSteel.map,
      color: 0x64748b,
      roughness: 0.48,
      metalness: 0.45,
    }),
  );

  const woodDoorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.woodDoor.map,
      roughnessMap: textures.woodDoor.roughnessMap,
      roughness: 0.65,
      metalness: 0.05,
    }),
  );

  const galvanizedMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.galvanizedMetal.map,
      roughnessMap: textures.galvanizedMetal.roughnessMap,
      roughness: 0.42,
      metalness: 0.78,
    }),
  );

  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xbbe6ff,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      metalness: 0.12,
      reflectivity: 0.85,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );

  const yellowPaintMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf5b700,
      roughness: 0.52,
      metalness: 0.05,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );

  const whitePaintMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.6,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );

  const safetyGreenMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.62,
      metalness: 0.05,
      transparent: true,
      opacity: 0.35,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );

  const trussSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.45,
      metalness: 0.72,
    }),
  );

  const roofDeckMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.sandwichPanel.map,
      color: 0xcbd5e1,
      roughness: 0.6,
      metalness: 0.3,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
    }),
  );

  const skylightMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.skylightPanel,
      color: 0xe0f2fe,
      roughness: 0.25,
      metalness: 0.05,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );

  const luminaireGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xdbeafe,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    }),
  );

  // =========================================================
  // 1. FLOORS (Rooms + Exterior Asphalt)
  // =========================================================
  const extW = WORLD_BOUNDS.x2 - WORLD_BOUNDS.x1;
  const extD = WORLD_BOUNDS.z2 - WORLD_BOUNDS.z1;
  const extCx = (WORLD_BOUNDS.x1 + WORLD_BOUNDS.x2) * 0.5;
  const extCz = (WORLD_BOUNDS.z1 + WORLD_BOUNDS.z2) * 0.5;
  const extGeo = scaleBoxUVs(
    trackGeo(new THREE.BoxGeometry(extW, 0.06, extD)),
    extW,
    0.06,
    extD,
    4.0,
    4.0,
    extCx,
    0,
    extCz,
  );
  const extMesh = new THREE.Mesh(extGeo, asphaltMat);
  extMesh.position.set(extCx, -0.05, extCz);
  extMesh.receiveShadow = true;
  extMesh.name = 'floor-exterior-asphalt';
  floorsGroup.add(extMesh);

  const floorMatByType = {
    epoxy: epoxyMat,
    concrete: concreteFloorMat,
    tile: tileFloorMat,
    asphalt: asphaltMat,
  } as const;

  const floorTileByType = {
    epoxy: 2.0,
    concrete: 2.5,
    tile: 1.2,
    asphalt: 4.0,
  } as const;

  for (const room of ROOMS) {
    if (room.id === 'exterior') continue;
    const rects = room.subRects && room.subRects.length > 0 ? room.subRects : [room.bounds];
    const mat = floorMatByType[room.floorType];
    const tileMeters = floorTileByType[room.floorType];

    rects.forEach((r, idx) => {
      const w = r.x2 - r.x1;
      const d = r.z2 - r.z1;
      const cx = (r.x1 + r.x2) * 0.5;
      const cz = (r.z1 + r.z2) * 0.5;
      const h = 0.025;
      const geo = scaleBoxUVs(
        trackGeo(new THREE.BoxGeometry(w, h, d)),
        w,
        h,
        d,
        tileMeters,
        tileMeters,
        cx,
        0,
        cz,
      );
      const slab = new THREE.Mesh(geo, mat);
      slab.position.set(cx, -h * 0.5, cz);
      slab.receiveShadow = true;
      slab.name = `floor-${room.id}-${idx}`;
      floorsGroup.add(slab);
    });
  }

  // =========================================================
  // 2. FLOOR ZONE MARKINGS
  // =========================================================
  const addFlatStripe = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    mat: THREE.Material,
    y = 0.004,
    tileScale = 1.0,
  ): void => {
    const w = Math.abs(x2 - x1);
    const d = Math.abs(z2 - z1);
    if (w < EPS || d < EPS) return;
    const cx = (x1 + x2) * 0.5;
    const cz = (z1 + z2) * 0.5;
    const geo = scaleBoxUVs(
      trackGeo(new THREE.BoxGeometry(w, 0.004, d)),
      w,
      0.004,
      d,
      tileScale,
      tileScale,
      cx,
      0,
      cz,
    );
    const m = new THREE.Mesh(geo, mat);
    m.position.set(cx, y, cz);
    m.receiveShadow = true;
    markingsGroup.add(m);
  };

  const addDashedLine = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    width: number,
    dashLen: number,
    gapLen: number,
    mat: THREE.Material,
    y = 0.005,
    tileScale = 0.8,
  ): void => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < EPS) return;
    const ux = dx / len;
    const uz = dz / len;
    const isHoriz = Math.abs(dz) < EPS;

    let pos = 0;
    while (pos < len) {
      const segEnd = Math.min(len, pos + dashLen);
      const sx = x1 + ux * pos;
      const sz = z1 + uz * pos;
      const ex = x1 + ux * segEnd;
      const ez = z1 + uz * segEnd;
      if (isHoriz) {
        addFlatStripe(sx, sz - width * 0.5, ex, ez + width * 0.5, mat, y, tileScale);
      } else {
        addFlatStripe(sx - width * 0.5, sz, ex + width * 0.5, ez, mat, y, tileScale);
      }
      pos += dashLen + gapLen;
    }
  };

  const addDashedRect = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    width: number,
    dashLen: number,
    gapLen: number,
    mat: THREE.Material,
    y = 0.005,
  ): void => {
    addDashedLine(x1, z1, x2, z1, width, dashLen, gapLen, mat, y);
    addDashedLine(x1, z2, x2, z2, width, dashLen, gapLen, mat, y);
    addDashedLine(x1, z1, x1, z2, width, dashLen, gapLen, mat, y);
    addDashedLine(x2, z1, x2, z2, width, dashLen, gapLen, mat, y);
  };

  // (a) Приемка деталей dashed yellow-black receiving bay (X: 0.8..5.2, Z: 8.0..11.6)
  addDashedRect(0.72, 7.92, 5.28, 11.68, 0.16, 0.42, 0.2, hazardMat, 0.006);
  // Gate threshold hazard strip at West 3600 gate (X=0, Z=8.2..11.8)
  addFlatStripe(-0.14, 8.2, 0.2, 11.8, hazardMat, 0.006, 0.7);
  // Arrow pads inside receiving entry
  addFlatStripe(0.25, 9.88, 0.68, 10.12, yellowPaintMat, 0.006);

  // (b) Зона приемки & стеллажное хранение (X: -18.0..-9.0, Z: 19.5..27.0)
  // Gate threshold hazard strip at West 3600 gate (X=-18, Z=21.45..25.05)
  addFlatStripe(-18.14, 21.45, -17.8, 25.05, hazardMat, 0.006, 0.7);
  // Center forklift lane lines (Z = 21.85 and Z = 24.65)
  addFlatStripe(-17.8, 21.8, -9.05, 21.9, yellowPaintMat, 0.005);
  addFlatStripe(-17.8, 24.6, -9.05, 24.7, yellowPaintMat, 0.005);
  // Forklift centerline dashes
  addDashedLine(-17.4, 23.25, -9.3, 23.25, 0.08, 0.45, 0.45, whitePaintMat, 0.005);
  // Dashed storage boundaries around North & South racking rows
  addDashedRect(-17.55, 19.72, -9.45, 21.2, 0.09, 0.4, 0.25, yellowPaintMat, 0.005);
  addDashedRect(-17.55, 25.3, -9.45, 26.78, 0.09, 0.4, 0.25, yellowPaintMat, 0.005);

  // (c) Powder-coating bay markings in Малярный участок (paint)
  addDashedRect(1.5, 0.65, 13.0, 3.15, 0.1, 0.45, 0.25, yellowPaintMat, 0.005);
  // Operator walkway lane from 2100 South portal (X=4.65..6.75) into paint hall
  addFlatStripe(4.65, 3.8, 4.74, 6.88, yellowPaintMat, 0.005);
  addFlatStripe(6.66, 3.8, 6.75, 6.88, yellowPaintMat, 0.005);
  addFlatStripe(4.74, 3.8, 6.66, 3.89, yellowPaintMat, 0.005);
  // Green safe pedestrian corridor highlight strip in Малярный участок
  addFlatStripe(4.74, 3.89, 6.66, 6.88, safetyGreenMat, 0.004);

  // (d) Mixing hall & 2100 portals safety thresholds
  addFlatStripe(-9.1, 22.25, -8.9, 24.35, hazardMat, 0.006, 0.65);
  addFlatStripe(-0.15, 22.25, 0.15, 24.35, hazardMat, 0.006, 0.65);
  addFlatStripe(4.65, 6.9, 6.75, 7.1, hazardMat, 0.006, 0.65);
  // Dissolver safety perimeter box
  addDashedRect(0.65, 26.5, 9.0, 29.1, 0.09, 0.45, 0.25, yellowPaintMat, 0.005);
  // Planetary mixer safety perimeter
  addDashedRect(8.9, 20.3, 11.7, 22.7, 0.09, 0.35, 0.2, yellowPaintMat, 0.005);

  // =========================================================
  // 3. WALL SEGMENTS + SPECIAL ROOM LININGS
  // =========================================================
  const { segments, colliders: wallColliders } = computeWallSegmentsAndColliders();

  const wallMatForSegment = (seg: WallSegment): THREE.Material => {
    switch (seg.materialType) {
      case 'panel':
        return sandwichMat;
      case 'black_panel':
        return blackSandwichMat;
      case 'concrete':
        return concreteWallMat;
      case 'glass_partition':
      case 'partition':
      default:
        return interiorWallMat;
    }
  };

  for (const seg of segments) {
    const dx = seg.x2 - seg.x1;
    const dz = seg.z2 - seg.z1;
    const isHoriz = Math.abs(dz) < EPS;
    const len = isHoriz ? dx : dz;
    const h = seg.yMax - seg.yMin;
    if (len < EPS || h < EPS) continue;

    const sx = isHoriz ? len : seg.thickness;
    const sz = isHoriz ? seg.thickness : len;
    const cx = (seg.x1 + seg.x2) * 0.5;
    const cy = (seg.yMin + seg.yMax) * 0.5;
    const cz = (seg.z1 + seg.z2) * 0.5;

    const tileU = seg.materialType === 'panel' || seg.materialType === 'black_panel' ? 2.4 : 2.0;
    const tileV = seg.materialType === 'panel' || seg.materialType === 'black_panel' ? 2.4 : 2.0;

    const geo = scaleBoxUVs(
      trackGeo(new THREE.BoxGeometry(sx, h, sz)),
      sx,
      h,
      sz,
      tileU,
      tileV,
      cx,
      cy,
      cz,
    );
    const mesh = new THREE.Mesh(geo, wallMatForSegment(seg));
    mesh.position.set(cx, cy, cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = `wall-${seg.wallId}`;
    wallsGroup.add(mesh);

    // Dark plinth kickplate on floor-standing exterior wall segments
    if (seg.isExterior && seg.yMin < EPS) {
      const pH = 0.14;
      const pGeo = trackGeo(new THREE.BoxGeometry(sx + 0.02, pH, sz + 0.02));
      const plinth = new THREE.Mesh(pGeo, darkSteelMat);
      plinth.position.set(cx, pH * 0.5, cz);
      plinth.receiveShadow = true;
      wallsGroup.add(plinth);
    }
  }

  // Special interior accent lining helper (thin non-colliding panel inside room bounds)
  const addWallLining = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    yMin: number,
    yMax: number,
    thickness: number,
    mat: THREE.Material,
    tileMeters: number,
  ): void => {
    const dx = Math.abs(x2 - x1);
    const dz = Math.abs(z2 - z1);
    const isHoriz = dz < EPS;
    const sx = isHoriz ? dx : thickness;
    const sz = isHoriz ? thickness : dz;
    const sy = yMax - yMin;
    const cx = (x1 + x2) * 0.5;
    const cy = (yMin + yMax) * 0.5;
    const cz = (z1 + z2) * 0.5;
    const geo = scaleBoxUVs(
      trackGeo(new THREE.BoxGeometry(sx, sy, sz)),
      sx,
      sy,
      sz,
      tileMeters,
      tileMeters,
      cx,
      cy,
      cz,
    );
    const m = new THREE.Mesh(geo, mat);
    m.position.set(cx, cy, cz);
    m.receiveShadow = true;
    wallsGroup.add(m);
  };

  // (a) Съемка Видео (X: 13..18, Z: 15..19.5): dark acoustic foam wall lining
  addWallLining(17.86, 15.12, 17.86, 19.38, 0.15, 3.6, 0.02, acousticMat, 1.0); // East
  addWallLining(13.12, 19.41, 17.85, 19.41, 0.15, 3.6, 0.02, acousticMat, 1.0); // South
  addWallLining(13.09, 15.12, 13.09, 19.38, 0.15, 3.6, 0.02, acousticMat, 1.0); // West
  addWallLining(14.7, 15.09, 17.85, 15.09, 0.15, 3.6, 0.02, acousticMat, 1.0); // North (east of 1050 door)

  // (b) Туалет (2 кабинки: X: 0..2.60, Z: 15.0..16.80) & Душ (X: 0..1.4, Z: 16.80..19.50): wet-room ceramic tile walls
  // Туалет West exterior wall interior face (X=0.14)
  addWallLining(0.14, 15.1, 0.14, 16.72, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  // Туалет divider wall (X=1.30) BOTH faces
  addWallLining(1.21, 15.1, 1.21, 16.72, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  addWallLining(1.39, 15.1, 1.39, 16.72, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  // Туалет East wall (X=2.60) West face
  addWallLining(2.51, 15.1, 2.51, 16.72, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  // Туалет South wall (Z=16.80) North face
  addWallLining(0.15, 16.71, 1.21, 16.71, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  addWallLining(1.39, 16.71, 2.51, 16.71, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  // Туалет North wall (Z=15.0) South face, avoiding the two North 900 doors (X: 0.15..1.05 & 1.35..2.25)
  addWallLining(1.06, 15.09, 1.21, 15.09, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  addWallLining(2.26, 15.09, 2.51, 15.09, 0.0, 2.5, 0.015, tileWallMat, 1.0);

  // Shower alcove inside Душ и раздевалка (X: 0..1.4, Z: 16.80..19.50)
  addWallLining(0.14, 16.89, 0.14, 19.41, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  addWallLining(0.15, 16.89, 1.45, 16.89, 0.0, 2.5, 0.015, tileWallMat, 1.0);
  addWallLining(0.15, 19.41, 1.45, 19.41, 0.0, 2.5, 0.015, tileWallMat, 1.0);

  // =========================================================
  // 4. OPENINGS (Doors swung ~102°, Raised Gates, Windows)
  // =========================================================
  const openings: OpeningInstance[] = [];

  const getDoorSwingSign = (wall: WallDef, op: OpeningDef, isHoriz: boolean): number => {
    const dir = op.swingDir ?? 'in';
    if (isHoriz) {
      // Negative = swing +Z (south), Positive = swing -Z (north)
      if (wall.id === 'wall-north-ext') return dir === 'out' ? 1 : -1;
      if (wall.id === 'wall-z30-main-south-west') return dir === 'out' ? -1 : 1;
      if (wall.id === 'wall-z195-main-mid') return 1; // into locker (-Z) away from sink
      if (wall.id === 'wall-z22-consumables-south') return 1; // into consumables (-Z)
      return dir === 'in' ? -1 : -1; // Z12 doors & Z15 & Z27 all open +Z cleanly
    } else {
      // Vertical wall: Positive = swing +X (east), Negative = swing -X (west)
      if (wall.id === 'wall-x0-west-north' || wall.id === 'wall-x125-comp-west') {
        return dir === 'out' ? -1 : 1;
      }
      if (wall.id === 'wall-x145-office-west') return 1; // into office (+X)
      return dir === 'in' ? 1 : -1;
    }
  };

  const buildDoorLeaf = (
    width: number,
    height: number,
    isWood: boolean,
    axis: 'x' | 'z',
    dirSign: number,
  ): THREE.Group => {
    const leafGroup = new THREE.Group();
    const thickness = 0.045;
    const w = width - 0.03;
    const h = height - 0.03;
    const mat = isWood ? woodDoorMat : industrialDoorMat;

    const sx = axis === 'x' ? w : thickness;
    const sz = axis === 'x' ? thickness : w;
    const geo = scaleBoxUVs(
      trackGeo(new THREE.BoxGeometry(sx, h, sz)),
      sx,
      h,
      sz,
      1.0,
      2.1,
    );
    const leaf = new THREE.Mesh(geo, mat);
    leaf.position.set(
      axis === 'x' ? dirSign * (w * 0.5) : 0,
      h * 0.5 + 0.015,
      axis === 'z' ? dirSign * (w * 0.5) : 0,
    );
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    leafGroup.add(leaf);

    // Stainless handle & kickplate
    const handleOffset = dirSign * (w - 0.12);
    const handleGeo = trackGeo(
      new THREE.BoxGeometry(axis === 'x' ? 0.13 : 0.1, 0.03, axis === 'z' ? 0.13 : 0.1),
    );
    const handle = new THREE.Mesh(handleGeo, steelMat);
    handle.position.set(
      axis === 'x' ? handleOffset : 0,
      1.02,
      axis === 'z' ? handleOffset : 0,
    );
    leafGroup.add(handle);

    const kickGeo = trackGeo(
      new THREE.BoxGeometry(axis === 'x' ? w - 0.04 : thickness + 0.008, 0.18, axis === 'z' ? w - 0.04 : thickness + 0.008),
    );
    const kick = new THREE.Mesh(kickGeo, steelMat);
    kick.position.set(
      axis === 'x' ? dirSign * (w * 0.5) : 0,
      0.11,
      axis === 'z' ? dirSign * (w * 0.5) : 0,
    );
    leafGroup.add(kick);

    return leafGroup;
  };

  const buildDoorFrame = (
    cx: number,
    cz: number,
    width: number,
    height: number,
    wallThickness: number,
    isHorizontal: boolean,
    frameMat: THREE.Material,
  ): void => {
    const jambT = 0.045;
    const depth = wallThickness + 0.04;
    const halfW = width * 0.5;

    if (isHorizontal) {
      const leftJamb = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(jambT, height, depth)),
        frameMat,
      );
      leftJamb.position.set(cx - halfW + jambT * 0.5, height * 0.5, cz);
      leftJamb.castShadow = true;
      openingsGroup.add(leftJamb);

      const rightJamb = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(jambT, height, depth)),
        frameMat,
      );
      rightJamb.position.set(cx + halfW - jambT * 0.5, height * 0.5, cz);
      rightJamb.castShadow = true;
      openingsGroup.add(rightJamb);

      const header = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(width, jambT, depth)),
        frameMat,
      );
      header.position.set(cx, height - jambT * 0.5, cz);
      openingsGroup.add(header);

      const sill = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(width, 0.008, depth)),
        steelMat,
      );
      sill.position.set(cx, 0.004, cz);
      openingsGroup.add(sill);
    } else {
      const northJamb = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(depth, height, jambT)),
        frameMat,
      );
      northJamb.position.set(cx, height * 0.5, cz - halfW + jambT * 0.5);
      northJamb.castShadow = true;
      openingsGroup.add(northJamb);

      const southJamb = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(depth, height, jambT)),
        frameMat,
      );
      southJamb.position.set(cx, height * 0.5, cz + halfW - jambT * 0.5);
      southJamb.castShadow = true;
      openingsGroup.add(southJamb);

      const header = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(depth, jambT, width)),
        frameMat,
      );
      header.position.set(cx, height - jambT * 0.5, cz);
      openingsGroup.add(header);

      const sill = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(depth, 0.008, width)),
        steelMat,
      );
      sill.position.set(cx, 0.004, cz);
      openingsGroup.add(sill);
    }
  };

  for (const wall of WALLS) {
    const dz = wall.z2 - wall.z1;
    const isHorizontal = Math.abs(dz) < EPS;

    for (const op of wall.openings) {
      const sCenter = op.offsetAlongWall + op.width * 0.5;
      const cx = isHorizontal ? wall.x1 + sCenter : wall.x1;
      const cz = isHorizontal ? wall.z1 : wall.z1 + sCenter;
      const cy = op.sillY + op.height * 0.5;

      openings.push({
        wallId: wall.id,
        opening: op,
        worldCenter: new THREE.Vector3(cx, cy, cz),
        isHorizontal,
      });

      if (op.type === 'door') {
        const isWood =
          wall.id === 'wall-x145-office-west' ||
          wall.id === 'wall-z15-corridor-south' ||
          wall.id === 'wall-z195-main-mid' ||
          wall.id === 'wall-z27-otk-north' ||
          op.id === 'toilet-stall1-door' ||
          op.id === 'toilet-stall2-door' ||
          op.id === 'locker-north-door' ||
          op.id === 'locker-south-door';
        buildDoorFrame(
          cx,
          cz,
          op.width,
          op.height,
          wall.thickness,
          isHorizontal,
          darkSteelMat,
        );

        const swingSign = getDoorSwingSign(wall, op, isHorizontal);
        const hingeAtEnd = op.id === 'paint-office-door';
        const leaf = buildDoorLeaf(
          op.width,
          op.height,
          isWood,
          isHorizontal ? 'x' : 'z',
          hingeAtEnd ? -1 : 1,
        );

        if (isHorizontal) {
          const hingeX = hingeAtEnd ? cx + op.width * 0.5 - 0.03 : cx - op.width * 0.5 + 0.03;
          leaf.position.set(hingeX, 0, cz);
          // When local leaf points +X, +rot swings -Z (North), -rot swings +Z (South)
          leaf.rotation.y = (hingeAtEnd ? -1 : 1) * swingSign * DOOR_OPEN_ANGLE;
        } else {
          const hingeZ = hingeAtEnd ? cz + op.width * 0.5 - 0.03 : cz - op.width * 0.5 + 0.03;
          leaf.position.set(cx, 0, hingeZ);
          // When local leaf points +Z, +rot swings +X (East), -rot swings -X (West)
          leaf.rotation.y = (hingeAtEnd ? -1 : 1) * swingSign * DOOR_OPEN_ANGLE;
        }
        openingsGroup.add(leaf);
      } else if (op.type === 'double_door') {
        const isOpenPortal = op.swingDir === 'none';
        buildDoorFrame(
          cx,
          cz,
          op.width,
          op.height,
          wall.thickness,
          isHorizontal,
          isOpenPortal ? hazardMat : darkSteelMat,
        );

        if (!isOpenPortal) {
          const swingSign = getDoorSwingSign(wall, op, isHorizontal);
          const halfLeafW = op.width * 0.5 - 0.02;

          const leafA = buildDoorLeaf(
            halfLeafW,
            op.height,
            false,
            isHorizontal ? 'x' : 'z',
            1,
          );
          const leafB = buildDoorLeaf(
            halfLeafW,
            op.height,
            false,
            isHorizontal ? 'x' : 'z',
            -1,
          );

          if (isHorizontal) {
            leafA.position.set(cx - op.width * 0.5 + 0.03, 0, cz);
            leafA.rotation.y = swingSign * DOOR_OPEN_ANGLE;
            leafB.position.set(cx + op.width * 0.5 - 0.03, 0, cz);
            leafB.rotation.y = -swingSign * DOOR_OPEN_ANGLE;
          } else {
            leafA.position.set(cx, 0, cz - op.width * 0.5 + 0.03);
            leafA.rotation.y = swingSign * DOOR_OPEN_ANGLE;
            leafB.position.set(cx, 0, cz + op.width * 0.5 - 0.03);
            leafB.rotation.y = -swingSign * DOOR_OPEN_ANGLE;
          }
          openingsGroup.add(leafA, leafB);
        }
      } else if (op.type === 'gate') {
        // 3600mm Industrial Loading Gate with yellow-black hazard trim & roller door raised to Y = 2.95 m
        const frameT = 0.1;
        const depth = wall.thickness + 0.08;
        const halfW = op.width * 0.5;

        // Heavy steel + hazard jambs (all gates in floorplan are on vertical West walls)
        const jambPositions = isHorizontal
          ? [
              [cx - halfW + frameT * 0.5, cz],
              [cx + halfW - frameT * 0.5, cz],
            ]
          : [
              [cx, cz - halfW + frameT * 0.5],
              [cx, cz + halfW - frameT * 0.5],
            ];

        for (const [jx, jz] of jambPositions) {
          const sx = isHorizontal ? frameT : depth;
          const sz = isHorizontal ? depth : frameT;
          const jambGeo = scaleBoxUVs(
            trackGeo(new THREE.BoxGeometry(sx, op.height, sz)),
            sx,
            op.height,
            sz,
            0.7,
            0.7,
          );
          const jamb = new THREE.Mesh(jambGeo, hazardMat);
          jamb.position.set(jx, op.height * 0.5, jz);
          jamb.castShadow = true;
          openingsGroup.add(jamb);
        }

        // Steel header lintel with hazard trim
        const hdrGeo = scaleBoxUVs(
          trackGeo(
            new THREE.BoxGeometry(
              isHorizontal ? op.width : depth,
              0.14,
              isHorizontal ? depth : op.width,
            ),
          ),
          isHorizontal ? op.width : depth,
          0.14,
          isHorizontal ? depth : op.width,
          0.7,
          0.7,
        );
        const hdr = new THREE.Mesh(hdrGeo, hazardMat);
        hdr.position.set(cx, op.height - 0.07, cz);
        openingsGroup.add(hdr);

        // Raised sectional roller door curtain (bottom edge at Y = 2.95 m)
        const raisedBottomY = 2.95;
        const curtainH = op.height - raisedBottomY;
        const curtainMesh = new THREE.Mesh(
          trackGeo(
            new THREE.BoxGeometry(
              isHorizontal ? op.width - 0.16 : 0.07,
              curtainH,
              isHorizontal ? 0.07 : op.width - 0.16,
            ),
          ),
          galvanizedMat,
        );
        curtainMesh.position.set(cx, raisedBottomY + curtainH * 0.5, cz);
        curtainMesh.castShadow = true;
        openingsGroup.add(curtainMesh);

        // Overhead horizontal sectional track & stacked door panels inside the bay (Y = 3.28 m)
        const trackInwardX = 1; // both gates at X=-18 and X=0 open inward (+X)
        const overheadSection = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(2.4, 0.06, op.width - 0.2)),
          galvanizedMat,
        );
        overheadSection.position.set(cx + trackInwardX * 1.25, 3.28, cz);
        openingsGroup.add(overheadSection);

        for (const offsetZ of [-halfW + 0.08, halfW - 0.08]) {
          const rail = new THREE.Mesh(
            trackGeo(new THREE.BoxGeometry(2.5, 0.06, 0.05)),
            darkSteelMat,
          );
          rail.position.set(cx + trackInwardX * 1.25, 3.26, cz + offsetZ);
          openingsGroup.add(rail);
        }
      } else if (op.type === 'window' || op.type === 'interior_window') {
        const frameT = 0.05;
        const depth = wall.thickness + 0.03;
        const sillOverhang = wall.thickness + 0.09;
        const winFrameMat = op.type === 'interior_window' ? darkSteelMat : steelMat;

        // Sill & head frames
        const sillMesh = new THREE.Mesh(
          trackGeo(
            new THREE.BoxGeometry(
              isHorizontal ? op.width : sillOverhang,
              0.04,
              isHorizontal ? sillOverhang : op.width,
            ),
          ),
          winFrameMat,
        );
        sillMesh.position.set(cx, op.sillY + 0.02, cz);
        openingsGroup.add(sillMesh);

        const headMesh = new THREE.Mesh(
          trackGeo(
            new THREE.BoxGeometry(
              isHorizontal ? op.width : depth,
              frameT,
              isHorizontal ? depth : op.width,
            ),
          ),
          winFrameMat,
        );
        headMesh.position.set(cx, op.sillY + op.height - frameT * 0.5, cz);
        openingsGroup.add(headMesh);

        // End mullions + intermediate mullions every ~1.2m
        const panelCount = Math.max(1, Math.round(op.width / 1.2));
        for (let m = 0; m <= panelCount; m++) {
          const frac = -0.5 + m / panelCount;
          const mx = isHorizontal ? cx + frac * (op.width - frameT) : cx;
          const mz = isHorizontal ? cz : cz + frac * (op.width - frameT);
          const mullion = new THREE.Mesh(
            trackGeo(
              new THREE.BoxGeometry(
                isHorizontal ? frameT : depth,
                op.height,
                isHorizontal ? depth : frameT,
              ),
            ),
            winFrameMat,
          );
          mullion.position.set(mx, cy, mz);
          openingsGroup.add(mullion);
        }

        // Translucent reflective glass pane
        const glassPane = new THREE.Mesh(
          trackGeo(
            new THREE.BoxGeometry(
              isHorizontal ? op.width - frameT : 0.02,
              op.height - frameT * 1.5,
              isHorizontal ? 0.02 : op.width - frameT,
            ),
          ),
          glassMat,
        );
        glassPane.position.set(cx, cy, cz);
        openingsGroup.add(glassPane);
      }
    }
  }

  // =========================================================
  // 5. EXTERIOR ENVIRONMENT (Curbs, Fence, Aprons, Septic Pad)
  // =========================================================
  const addApron = (x1: number, z1: number, x2: number, z2: number): void => {
    const w = x2 - x1;
    const d = z2 - z1;
    const cx = (x1 + x2) * 0.5;
    const cz = (z1 + z2) * 0.5;
    const geo = scaleBoxUVs(
      trackGeo(new THREE.BoxGeometry(w, 0.022, d)),
      w,
      0.022,
      d,
      2.5,
      2.5,
      cx,
      0,
      cz,
    );
    const mesh = new THREE.Mesh(geo, apronMat);
    mesh.position.set(cx, -0.011, cz);
    mesh.receiveShadow = true;
    exteriorGroup.add(mesh);
  };

  // Gate & door concrete aprons
  addApron(-5.8, 7.6, 0.0, 12.4); // Receiving 3600 gate apron
  addApron(-2.4, 12.4, 0.0, 14.6); // Receiving side 1400 door walkway
  addApron(-23.8, 20.8, -18.0, 25.8); // Racking 3600 gate apron
  addApron(10.0, 30.0, 12.5, 33.6); // South door & compressor gate courtyard
  addApron(12.4, -2.0, 14.6, 0.0); // Paint north door apron

  // Septic structural concrete pad/collar at X=-3.6, Z=16.5 (diameter ~2.9m, flush under @props eq-septic)
  const septicPad = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.45, 1.55, 0.05, 32)),
    apronMat,
  );
  septicPad.position.set(-3.6, 0.005, 16.5);
  septicPad.receiveShadow = true;
  septicPad.name = 'exterior-septic-pad';
  exteriorGroup.add(septicPad);

  // Subtle courtyard loading approach markings on asphalt
  addDashedLine(-5.8, 8.2, -0.2, 8.2, 0.1, 0.5, 0.35, yellowPaintMat, -0.014);
  addDashedLine(-5.8, 11.8, -0.2, 11.8, 0.1, 0.5, 0.35, yellowPaintMat, -0.014);
  addDashedLine(-23.8, 21.45, -18.2, 21.45, 0.1, 0.5, 0.35, yellowPaintMat, -0.014);
  addDashedLine(-23.8, 25.05, -18.2, 25.05, 0.1, 0.5, 0.35, yellowPaintMat, -0.014);

  // Perimeter concrete curbing & low industrial yard fence around WORLD_BOUNDS
  const addFenceRun = (x1: number, z1: number, x2: number, z2: number): void => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < EPS) return;
    const isHoriz = Math.abs(dz) < EPS;
    const cx = (x1 + x2) * 0.5;
    const cz = (z1 + z2) * 0.5;

    // Concrete curb
    const curb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(isHoriz ? len : 0.22, 0.18, isHoriz ? 0.22 : len)),
      concreteWallMat,
    );
    curb.position.set(cx, 0.07, cz);
    curb.receiveShadow = true;
    exteriorGroup.add(curb);

    // Top & mid steel rails
    for (const railY of [0.55, 1.05]) {
      const rail = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(isHoriz ? len : 0.04, 0.04, isHoriz ? 0.04 : len)),
        darkSteelMat,
      );
      rail.position.set(cx, railY, cz);
      exteriorGroup.add(rail);
    }

    // Steel posts every ~3.5m
    const postCount = Math.max(2, Math.ceil(len / 3.5) + 1);
    const postGeo = trackGeo(new THREE.BoxGeometry(0.07, 1.12, 0.07));
    for (let i = 0; i < postCount; i++) {
      const t = i / (postCount - 1);
      const post = new THREE.Mesh(postGeo, darkSteelMat);
      post.position.set(x1 + dx * t, 0.56, z1 + dz * t);
      exteriorGroup.add(post);
    }
  };

  // North, East, South perimeter runs + West run with driveway gaps at Z=7..13 & Z=20..26
  addFenceRun(WORLD_BOUNDS.x1, WORLD_BOUNDS.z1, WORLD_BOUNDS.x2, WORLD_BOUNDS.z1);
  addFenceRun(WORLD_BOUNDS.x2, WORLD_BOUNDS.z1, WORLD_BOUNDS.x2, WORLD_BOUNDS.z2);
  addFenceRun(WORLD_BOUNDS.x1, WORLD_BOUNDS.z2, WORLD_BOUNDS.x2, WORLD_BOUNDS.z2);
  addFenceRun(WORLD_BOUNDS.x1, WORLD_BOUNDS.z1, WORLD_BOUNDS.x1, 7.0);
  addFenceRun(WORLD_BOUNDS.x1, 13.0, WORLD_BOUNDS.x1, 20.0);
  addFenceRun(WORLD_BOUNDS.x1, 26.0, WORLD_BOUNDS.x1, WORLD_BOUNDS.z2);

  // =========================================================
  // 6. ROOF GROUP (Trusses, Purlins, Skylights, LED Bars, HVAC Ducts)
  // =========================================================
  const addBeamBetween = (
    p1: THREE.Vector3,
    p2: THREE.Vector3,
    thickness: number,
    mat: THREE.Material,
    parent: THREE.Object3D,
  ): void => {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    if (len < EPS) return;
    const mesh = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(thickness, thickness, len)),
      mat,
    );
    mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
    mesh.lookAt(p2);
    parent.add(mesh);
  };

  // (a) Main Block trusses spanning X: 0.15..17.85
  const mainTrussZs = [0.4, 4.5, 9.0, 13.5, 18.0, 22.5, 27.0, 29.6];
  const mainPeakY = WALL_HEIGHT_STANDARD + 0.85;
  for (const z of mainTrussZs) {
    const left = new THREE.Vector3(0.2, WALL_HEIGHT_STANDARD - 0.06, z);
    const right = new THREE.Vector3(17.8, WALL_HEIGHT_STANDARD - 0.06, z);
    const apex = new THREE.Vector3(9.0, mainPeakY, z);
    addBeamBetween(left, right, 0.09, trussSteelMat, roofGroup);
    addBeamBetween(left, apex, 0.09, trussSteelMat, roofGroup);
    addBeamBetween(apex, right, 0.09, trussSteelMat, roofGroup);

    // Web struts
    const steps = 6;
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      const bx = THREE.MathUtils.lerp(0.2, 17.8, t);
      const topY =
        t <= 0.5
          ? THREE.MathUtils.lerp(WALL_HEIGHT_STANDARD - 0.06, mainPeakY, t * 2)
          : THREE.MathUtils.lerp(mainPeakY, WALL_HEIGHT_STANDARD - 0.06, (t - 0.5) * 2);
      const botPt = new THREE.Vector3(bx, WALL_HEIGHT_STANDARD - 0.06, z);
      const topPt = new THREE.Vector3(bx, topY, z);
      addBeamBetween(botPt, topPt, 0.055, trussSteelMat, roofGroup);
      if (s < steps - 1) {
        const nextT = (s + 1) / steps;
        const nextBx = THREE.MathUtils.lerp(0.2, 17.8, nextT);
        const nextTopY =
          nextT <= 0.5
            ? THREE.MathUtils.lerp(WALL_HEIGHT_STANDARD - 0.06, mainPeakY, nextT * 2)
            : THREE.MathUtils.lerp(mainPeakY, WALL_HEIGHT_STANDARD - 0.06, (nextT - 0.5) * 2);
        const diagEnd =
          s % 2 === 0
            ? new THREE.Vector3(nextBx, nextTopY, z)
            : new THREE.Vector3(nextBx, WALL_HEIGHT_STANDARD - 0.06, z);
        const diagStart = s % 2 === 0 ? botPt : topPt;
        addBeamBetween(diagStart, diagEnd, 0.045, trussSteelMat, roofGroup);
      }
    }
  }

  // Main Block purlins & translucent skylight + roof panels (castShadow = false so sunlight illuminates inside!)
  const mainPurlinXs = [1.5, 4.5, 7.5, 9.0, 10.5, 13.5, 16.5];
  for (const px of mainPurlinXs) {
    const distFromCenter = Math.abs(px - 9.0) / 8.8;
    const py = THREE.MathUtils.lerp(mainPeakY, WALL_HEIGHT_STANDARD - 0.02, distFromCenter) + 0.06;
    const purlin = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.07, 0.07, 30.0)),
      galvanizedMat,
    );
    purlin.position.set(px, py, 15.0);
    roofGroup.add(purlin);
  }

  const slopeAngleMain = Math.atan2(mainPeakY - WALL_HEIGHT_STANDARD, 9.0);
  const halfRoofWMain = Math.hypot(9.1, mainPeakY - WALL_HEIGHT_STANDARD);
  const addMainRoofSlope = (side: -1 | 1): void => {
    // Opaque outer strips + wide central skylight band so interior stays bright
    const skylightStrip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.4, 0.03, 29.8)),
      skylightMat,
    );
    const midX = 9.0 + side * 4.5;
    const midY = (mainPeakY + WALL_HEIGHT_STANDARD) * 0.5 + 0.09;
    skylightStrip.position.set(midX, midY, 15.0);
    skylightStrip.rotation.z = -side * slopeAngleMain;
    roofGroup.add(skylightStrip);

    for (const bandOffset of [-2.8, 2.8]) {
      const bandX = midX + bandOffset;
      const t = Math.abs(bandX - 9.0) / 9.0;
      const bandY = THREE.MathUtils.lerp(mainPeakY, WALL_HEIGHT_STANDARD, t) + 0.09;
      const bandW = (halfRoofWMain - 3.4) * 0.5;
      const deck = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(bandW, 0.035, 30.0)),
        roofDeckMat,
      );
      deck.position.set(bandX, bandY, 15.0);
      deck.rotation.z = -side * slopeAngleMain;
      roofGroup.add(deck);
    }
  };
  addMainRoofSlope(-1);
  addMainRoofSlope(1);

  // (b) Left Wing trusses (X: -18..0, Z: 19.5..27.0)
  const wingTrussXs = [-17.6, -13.5, -9.0, -4.5, -0.4];
  const wingPeakY = WALL_HEIGHT_STANDARD + 0.55;
  for (const x of wingTrussXs) {
    const north = new THREE.Vector3(x, WALL_HEIGHT_STANDARD - 0.06, 19.65);
    const south = new THREE.Vector3(x, WALL_HEIGHT_STANDARD - 0.06, 26.85);
    const apex = new THREE.Vector3(x, wingPeakY, 23.25);
    addBeamBetween(north, south, 0.08, trussSteelMat, roofGroup);
    addBeamBetween(north, apex, 0.08, trussSteelMat, roofGroup);
    addBeamBetween(apex, south, 0.08, trussSteelMat, roofGroup);
    addBeamBetween(
      new THREE.Vector3(x, WALL_HEIGHT_STANDARD - 0.06, 23.25),
      apex,
      0.05,
      trussSteelMat,
      roofGroup,
    );
  }

  for (const pz of [20.5, 23.25, 26.0]) {
    const dist = Math.abs(pz - 23.25) / 3.6;
    const py = THREE.MathUtils.lerp(wingPeakY, WALL_HEIGHT_STANDARD, dist) + 0.06;
    const purlin = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(18.0, 0.07, 0.07)),
      galvanizedMat,
    );
    purlin.position.set(-9.0, py, pz);
    roofGroup.add(purlin);
  }

  const wingSkylight = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(17.8, 0.03, 3.2)),
    skylightMat,
  );
  wingSkylight.position.set(-9.0, wingPeakY + 0.02, 23.25);
  roofGroup.add(wingSkylight);

  const wingSideSlope = Math.atan2(wingPeakY - WALL_HEIGHT_STANDARD, 3.75);
  for (const side of [-1, 1] as const) {
    const deck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(18.0, 0.035, 2.35)),
      roofDeckMat,
    );
    deck.position.set(-9.0, WALL_HEIGHT_STANDARD + 0.28, 23.25 + side * 2.65);
    deck.rotation.x = side * wingSideSlope;
    roofGroup.add(deck);
  }

  // (c) Compressor Annex roof (X: 12.5..18.0, Z: 30.0..34.0, Y = 4.0m)
  for (const cx of [12.75, 15.25, 17.75]) {
    addBeamBetween(
      new THREE.Vector3(cx, WALL_HEIGHT_COMPRESSOR + 0.16, 30.1),
      new THREE.Vector3(cx, WALL_HEIGHT_COMPRESSOR - 0.04, 33.9),
      0.08,
      trussSteelMat,
      roofGroup,
    );
  }
  const compDeck = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(5.6, 0.04, 4.1)),
    roofDeckMat,
  );
  compDeck.position.set(15.25, WALL_HEIGHT_COMPRESSOR + 0.12, 32.0);
  compDeck.rotation.x = Math.atan2(0.2, 4.0);
  roofGroup.add(compDeck);

  // (d) Industrial High-Bay LED Luminaire Bars
  const addLuminaireBar = (
    x: number,
    y: number,
    z: number,
    length: number,
    alongX = true,
  ): void => {
    const sx = alongX ? length : 0.22;
    const sz = alongX ? 0.22 : length;
    const housing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(sx, 0.07, sz)),
      darkSteelMat,
    );
    housing.position.set(x, y, z);
    roofGroup.add(housing);

    const diffuser = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(sx * 0.94, 0.025, sz * 0.85)),
      luminaireGlowMat,
    );
    diffuser.position.set(x, y - 0.04, z);
    roofGroup.add(diffuser);
  };

  // Paint hall luminaires
  addLuminaireBar(3.6, 4.28, 4.6, 2.4);
  addLuminaireBar(7.25, 4.28, 4.6, 2.4);
  addLuminaireBar(11.0, 4.28, 4.6, 2.4);
  addLuminaireBar(16.25, 4.28, 3.5, 1.8, false); // Office
  // Receiving & Corridor
  addLuminaireBar(4.0, 4.28, 10.2, 2.4);
  addLuminaireBar(4.0, 4.28, 13.5, 2.4);
  addLuminaireBar(11.5, 4.28, 13.5, 2.4);
  addLuminaireBar(10.5, 4.28, 9.5, 1.8); // Sandblast
  addLuminaireBar(15.5, 4.28, 9.5, 1.8); // Phosphating
  // Mid row
  addLuminaireBar(3.5, 4.28, 17.25, 1.8, false); // Locker
  addLuminaireBar(9.0, 4.28, 17.25, 2.4); // Warehouse
  addLuminaireBar(15.5, 4.28, 17.25, 2.0); // Video
  // Mixing Hall
  addLuminaireBar(4.0, 4.28, 22.8, 2.6);
  addLuminaireBar(9.5, 4.28, 24.5, 2.6);
  addLuminaireBar(4.5, 4.28, 26.5, 2.6);
  addLuminaireBar(15.5, 4.28, 24.5, 2.0);
  addLuminaireBar(15.5, 4.28, 28.5, 1.8); // OTK
  // Left Wing
  addLuminaireBar(-4.5, 4.28, 23.25, 2.8);
  addLuminaireBar(-13.5, 4.28, 23.25, 2.8);
  // Compressor
  addLuminaireBar(15.25, WALL_HEIGHT_COMPRESSOR - 0.16, 32.0, 2.0);

  // Subtle interior fill lights attached to roofGroup so interior glows warmly when roof is on
  const fillCoords: [number, number, number][] = [
    [7.25, 4.0, 3.8],
    [4.5, 4.0, 12.0],
    [6.5, 4.0, 24.0],
    [-9.0, 4.0, 23.25],
    [15.25, 3.6, 32.0],
  ];
  for (const [lx, ly, lz] of fillCoords) {
    const pt = new THREE.PointLight(0xf8fafc, 10, 18, 1.4);
    pt.position.set(lx, ly, lz);
    roofGroup.add(pt);
  }

  // (e) Overhead Galvanized HVAC Ducts from the two 25 кВт units
  const addRectDuct = (
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    w: number,
    h: number,
  ): void => {
    const dx = Math.abs(x2 - x1);
    const dz = Math.abs(z2 - z1);
    const isHoriz = dx >= dz;
    const len = Math.max(dx, dz, 0.2);
    const mesh = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(isHoriz ? len : w, h, isHoriz ? w : len)),
      galvanizedMat,
    );
    mesh.position.set((x1 + x2) * 0.5, (y1 + y2) * 0.5, (z1 + z2) * 0.5);
    roofGroup.add(mesh);
  };

  // North 25 кВт AHU (X=7.25, Z=-0.1) -> main trunk into paint hall at Y=3.85m
  addRectDuct(7.25, 3.85, -0.1, 7.25, 3.85, 4.8, 0.55, 0.42);
  addRectDuct(2.6, 3.85, 4.8, 12.2, 3.85, 4.8, 0.45, 0.36);
  // Branch diffusers over ovens & spray booth
  addRectDuct(3.4, 3.65, 2.8, 3.4, 3.65, 4.8, 0.32, 0.28);
  addRectDuct(11.1, 3.65, 2.8, 11.1, 3.65, 4.8, 0.32, 0.28);

  // South 25 кВт AHU (X=3.3, Z=30.1) -> main trunk into mixing hall at Y=3.85m
  addRectDuct(3.3, 3.85, 30.1, 3.3, 3.85, 22.8, 0.55, 0.42);
  addRectDuct(1.6, 3.85, 26.0, 11.0, 3.85, 26.0, 0.45, 0.36);
  // Branch toward planetary mixer (X=10.3, Z=21.5)
  addRectDuct(10.3, 3.7, 22.5, 10.3, 3.7, 26.0, 0.34, 0.3);

  // =========================================================
  // 7. CAD DIMENSIONS GROUP (3D Dimension Lines & Sprites)
  // =========================================================
  const dimLineMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
    }),
  );

  const addCadDimension = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    label: string,
    subtext?: string,
    y = 0.08,
  ): void => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < EPS) return;
    const isHoriz = Math.abs(dz) < EPS;
    const cx = (x1 + x2) * 0.5;
    const cz = (z1 + z2) * 0.5;

    // Main dimension line
    const lineMesh = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(isHoriz ? len : 0.045, 0.015, isHoriz ? 0.045 : len)),
      dimLineMat,
    );
    lineMesh.position.set(cx, y, cz);
    dimensionsGroup.add(lineMesh);

    // End ticks
    for (const [tx, tz] of [
      [x1, z1],
      [x2, z2],
    ]) {
      const tick = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(isHoriz ? 0.045 : 0.32, 0.015, isHoriz ? 0.32 : 0.045)),
        dimLineMat,
      );
      tick.position.set(tx, y, tz);
      dimensionsGroup.add(tick);
    }

    const { sprite, texture, material } = makeDimensionSprite(label, subtext);
    extraTextures.push(texture);
    materials.push(material);
    sprite.position.set(cx, y + 0.35, cz);
    dimensionsGroup.add(sprite);
  };

  // Perimeter CAD dimensions matching blueprint
  addCadDimension(0.0, -1.6, 18.0, -1.6, '18000', 'Главный корпус');
  addCadDimension(19.8, 0.0, 19.8, 30.0, '30000', 'Длина блока');
  addCadDimension(18.7, 0.0, 18.7, 7.0, '7000');
  addCadDimension(18.7, 7.0, 18.7, 12.0, '5000');
  addCadDimension(18.7, 12.0, 18.7, 15.0, '3000');
  addCadDimension(18.7, 15.0, 18.7, 19.5, '4500');
  addCadDimension(18.7, 30.0, 18.7, 34.0, '4000');
  addCadDimension(12.5, 35.1, 18.0, 35.1, '5500', 'Компрессорная');

  // West wing & side dimensions
  addCadDimension(-18.0, 28.4, 0.0, 28.4, '18000', 'Западное крыло');
  addCadDimension(-18.0, 27.6, -9.0, 27.6, '9000', 'Чёрные панели (брендинг)');
  addCadDimension(-9.0, 27.6, 0.0, 27.6, '9000', 'Фасовка');
  addCadDimension(-19.5, 19.5, -19.5, 27.0, '7500');
  addCadDimension(-18.6, 21.45, -18.6, 25.05, '3600', 'Ворота');
  addCadDimension(-1.2, 0.0, -1.2, 7.0, '7000');
  addCadDimension(-1.2, 8.2, -1.2, 11.8, '3600', 'Ворота');
  addCadDimension(-1.2, 15.0, -1.2, 19.5, '4500');

  // Key internal span dimensions
  addCadDimension(14.5, 6.4, 18.0, 6.4, '3500');
  addCadDimension(8.0, 11.4, 13.0, 11.4, '5000');
  addCadDimension(13.0, 11.4, 18.0, 11.4, '5000');
  addCadDimension(0.0, 14.3, 4.3, 14.3, '4300');
  addCadDimension(4.3, 14.3, 13.0, 14.3, '8700');
  addCadDimension(13.0, 26.4, 18.0, 26.4, '5000');
  addCadDimension(17.4, 27.0, 17.4, 30.0, '3000');

  // =========================================================
  // 8. COLLIDERS (Wall Colliders + WORLD_BOUNDS Perimeter Guard)
  // =========================================================
  const boundaryThickness = EXTERIOR_WALL_THICKNESS;
  const boundaryColliders: AABBCollider[] = [
    {
      minX: WORLD_BOUNDS.x1 - boundaryThickness,
      maxX: WORLD_BOUNDS.x1,
      minZ: WORLD_BOUNDS.z1,
      maxZ: WORLD_BOUNDS.z2,
      label: 'world-west',
    },
    {
      minX: WORLD_BOUNDS.x2,
      maxX: WORLD_BOUNDS.x2 + boundaryThickness,
      minZ: WORLD_BOUNDS.z1,
      maxZ: WORLD_BOUNDS.z2,
      label: 'world-east',
    },
    {
      minX: WORLD_BOUNDS.x1,
      maxX: WORLD_BOUNDS.x2,
      minZ: WORLD_BOUNDS.z1 - boundaryThickness,
      maxZ: WORLD_BOUNDS.z1,
      label: 'world-north',
    },
    {
      minX: WORLD_BOUNDS.x1,
      maxX: WORLD_BOUNDS.x2,
      minZ: WORLD_BOUNDS.z2,
      maxZ: WORLD_BOUNDS.z2 + boundaryThickness,
      label: 'world-south',
    },
  ];

  const colliders: AABBCollider[] = [...wallColliders, ...boundaryColliders];

  return {
    group,
    colliders,
    roofGroup,
    openings,
    dimensionsGroup,
    setRoofVisible: (visible: boolean) => {
      roofGroup.visible = visible;
    },
    setDimensionsVisible: (visible: boolean) => {
      dimensionsGroup.visible = visible;
    },
    dispose: () => {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of extraTextures) t.dispose();
      textures.dispose();
    },
  };
}
