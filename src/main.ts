import * as THREE from 'three';
import './ui/styles.css';
import {
  EQUIPMENT,
  ROOMS,
  SIMULTANEOUS_POWER_KW,
  TOTAL_MAX_POWER_KW,
  WORLD_BOUNDS,
  getRoomAtPoint,
} from './data/floorplan';
import { buildArchitecture } from './scene/architecture';
import { buildEquipment } from './scene/equipment';
import { createNavigation } from './controls/navigation';
import { createHud } from './ui/hud';
import { createMinimap } from './ui/minimap';
import type { AppState, CameraMode, EquipmentDef, RoomDef } from './types';

interface FloatingLabelItem {
  el: HTMLDivElement;
  worldPos: THREE.Vector3;
  kind: 'room' | 'equipment';
  roomId?: string;
}

function getRoomLabelAnchor(room: RoomDef): THREE.Vector3 {
  if (room.id === 'receiving') {
    return new THREE.Vector3(3.8, 2.7, 10.6);
  }
  if (room.id === 'mixing') {
    return new THREE.Vector3(6.4, 2.7, 24.4);
  }
  if (room.id === 'locker') {
    return new THREE.Vector3(2.3, 2.7, 18.1);
  }
  return new THREE.Vector3(
    (room.bounds.x1 + room.bounds.x2) * 0.5,
    room.ceilingHeight > 0 ? Math.min(2.7, room.ceilingHeight - 0.8) : 2.0,
    (room.bounds.z1 + room.bounds.z2) * 0.5,
  );
}

function parseHashPose(): {
  mode?: CameraMode;
  x?: number;
  z?: number;
  yaw?: number;
} {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return {};
  const params = new URLSearchParams(raw);
  const modeVal = params.get('mode');
  const mode: CameraMode | undefined =
    modeVal === 'walk' || modeVal === 'orbit' || modeVal === 'plan'
      ? modeVal
      : undefined;

  const parseNum = (key: string): number | undefined => {
    const val = params.get(key);
    if (val === null) return undefined;
    const n = Number(val);
    return Number.isFinite(n) ? n : undefined;
  };

  return {
    mode,
    x: parseNum('x'),
    z: parseNum('z'),
    yaw: parseNum('yaw'),
  };
}

function setupLighting(scene: THREE.Scene): void {
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x334155, 0.9);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff7ed, 1.35);
  sun.position.set(24, 34, 18);
  sun.target.position.set(0, 0, 17);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 95;
  sun.shadow.camera.left = -24;
  sun.shadow.camera.right = 24;
  sun.shadow.camera.top = 24;
  sun.shadow.camera.bottom = -24;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  scene.add(sun.target);

  // Subtle non-shadow interior fill lights so enclosed rooms stay bright even with roof on
  const interiorFills: Array<[number, number, number, number, number]> = [
    [7.25, 3.8, 3.5, 0.55, 16], // Малярный
    [16.25, 3.8, 3.5, 0.35, 10], // Кабинет
    [4.5, 3.8, 11.0, 0.45, 14], // Приемка
    [10.5, 3.8, 9.5, 0.4, 10], // Пескоструйная
    [15.5, 3.8, 9.5, 0.4, 10], // Фосфатирование
    [2.5, 3.8, 17.25, 0.45, 10], // Туалет / Душ и раздевалка
    [9.0, 3.8, 17.25, 0.45, 12], // Склад
    [15.5, 3.8, 17.25, 0.45, 10], // Видео
    [6.5, 3.8, 24.5, 0.6, 18], // Цех диссольверов
    [15.5, 3.8, 28.5, 0.35, 9], // ОТК
    [15.25, 3.4, 32.0, 0.4, 10], // Компрессорная
    [-4.5, 3.8, 23.25, 0.5, 14], // Фасовочный
    [-13.5, 3.8, 23.25, 0.5, 14], // Стеллажное хранение
  ];

  for (const [x, y, z, intensity, distance] of interiorFills) {
    const light = new THREE.PointLight(0xf8fafc, intensity, distance, 1.5);
    light.position.set(x, y, z);
    scene.add(light);
  }
}

function bootstrap(): void {
  const root = document.getElementById('app');
  if (!root) {
    throw new Error('Mount element #app not found');
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f172a);
  scene.fog = new THREE.Fog(0x0f172a, 65, 165);

  const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    250,
  );

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  root.appendChild(renderer.domElement);

  setupLighting(scene);

  const architecture = buildArchitecture();
  scene.add(architecture.group);

  const equipment = buildEquipment();
  scene.add(equipment.group);

  // Dimensions start hidden until user toggles 'Размеры' or enters 'plan' if desired
  architecture.setDimensionsVisible(false);

  const allColliders = [...architecture.colliders, ...equipment.colliders];
  const nav = createNavigation(camera, renderer.domElement, allColliders);

  let labelsVisible = true;
  let roofManualOverride = false;
  let measureActive = false;

  const state: AppState = {
    mode: nav.mode,
    currentRoom: null,
    roofVisible: false,
    selectedEquipment: null,
    hoveredEquipment: null,
    totalMaxPowerKw: TOTAL_MAX_POWER_KW,
    simultaneousPowerKw: SIMULTANEOUS_POWER_KW,
    playerPos: { x: 7.25, y: 1.68, z: 5.2, yaw: 0 },
    speedMultiplier: 1,
    showHelp: false,
  };

  // =========================================================
  // FLOATING 3D-PROJECTED ROOM & EQUIPMENT LABELS
  // =========================================================
  const labelsLayer = document.createElement('div');
  labelsLayer.style.cssText =
    'position:absolute;inset:0;pointer-events:none;z-index:10;overflow:hidden;';
  root.appendChild(labelsLayer);

  const floatingLabels: FloatingLabelItem[] = [];

  for (const room of ROOMS) {
    if (room.id === 'exterior') continue;
    const el = document.createElement('div');
    el.style.cssText = [
      'position:absolute',
      'left:0',
      'top:0',
      'padding:3px 8px',
      'border-radius:999px',
      'background:rgba(15,23,42,0.78)',
      'border:1px solid rgba(148,163,184,0.32)',
      'color:#f1f5f9',
      'font-size:11px',
      'font-weight:600',
      'white-space:nowrap',
      'box-shadow:0 4px 12px rgba(2,6,23,0.45)',
      'backdrop-filter:blur(6px)',
      'will-change:transform,opacity',
    ].join(';');
    const dotColor = room.color ?? '#38bdf8';
    const powerPart = room.powerKw > 0 ? ` · ${room.powerKw} кВт` : '';
    el.innerHTML = `<span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${dotColor};margin-right:5px;vertical-align:middle;"></span><span>${room.name}${powerPart}</span>`;
    labelsLayer.appendChild(el);
    floatingLabels.push({
      el,
      worldPos: getRoomLabelAnchor(room),
      kind: 'room',
      roomId: room.id,
    });
  }

  for (const eq of EQUIPMENT) {
    if (eq.powerKw <= 0 && eq.id !== 'eq-septic' && eq.id !== 'eq-paint-booth') {
      continue;
    }
    const el = document.createElement('div');
    el.style.cssText = [
      'position:absolute',
      'left:0',
      'top:0',
      'padding:2px 6px',
      'border-radius:6px',
      'background:rgba(15,23,42,0.72)',
      'border:1px solid rgba(56,189,248,0.35)',
      'color:#bae6fd',
      'font-size:10px',
      'font-weight:600',
      'white-space:nowrap',
      'will-change:transform,opacity',
    ].join(';');
    el.textContent = eq.name;
    labelsLayer.appendChild(el);
    floatingLabels.push({
      el,
      worldPos: new THREE.Vector3(
        eq.position.x,
        eq.position.y + eq.size.h + 0.45,
        eq.position.z,
      ),
      kind: 'equipment',
      roomId: eq.roomId,
    });
  }

  // =========================================================
  // 3D DISTANCE RULER TOOL ('Линейка')
  // =========================================================
  const rulerGroup = new THREE.Group();
  rulerGroup.name = 'distance-ruler';
  scene.add(rulerGroup);

  const markerGeo = new THREE.SphereGeometry(0.09, 16, 16);
  const markerMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const markerA = new THREE.Mesh(markerGeo, markerMat);
  const markerB = new THREE.Mesh(markerGeo, markerMat);
  markerA.visible = false;
  markerB.visible = false;
  rulerGroup.add(markerA, markerB);

  const lineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(),
    new THREE.Vector3(),
  ]);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
  const rulerLine = new THREE.Line(lineGeo, lineMat);
  rulerLine.visible = false;
  rulerGroup.add(rulerLine);

  const rulerBadge = document.createElement('div');
  rulerBadge.style.cssText = [
    'position:absolute',
    'left:0',
    'top:0',
    'display:none',
    'padding:4px 9px',
    'border-radius:8px',
    'background:rgba(8,47,73,0.92)',
    'border:1px solid rgba(34,211,238,0.75)',
    'color:#ecfeff',
    'font-size:12px',
    'font-weight:700',
    'pointer-events:none',
    'z-index:15',
    'white-space:nowrap',
    'box-shadow:0 4px 14px rgba(2,6,23,0.5)',
  ].join(';');
  root.appendChild(rulerBadge);

  let rulerPointA: THREE.Vector3 | null = null;
  let rulerPointB: THREE.Vector3 | null = null;
  const rulerMid = new THREE.Vector3();

  const clearRuler = (): void => {
    rulerPointA = null;
    rulerPointB = null;
    markerA.visible = false;
    markerB.visible = false;
    rulerLine.visible = false;
    rulerBadge.style.display = 'none';
  };

  // =========================================================
  // MODE & SELECTION HELPERS
  // =========================================================
  const applyRoofForMode = (mode: CameraMode): void => {
    if (roofManualOverride) return;
    const shouldShow = mode === 'walk';
    state.roofVisible = shouldShow;
    architecture.setRoofVisible(shouldShow);
    hud.setRoofToggleState?.(shouldShow);
  };

  const setAppMode = (mode: CameraMode): void => {
    nav.setMode(mode);
    state.mode = mode;
    applyRoofForMode(mode);
  };

  const selectEquipment = (eq: EquipmentDef | null): void => {
    state.selectedEquipment = eq;
    equipment.setHighlighted(eq?.id ?? null);
    hud.showEquipmentInfo(eq);
  };

  const minimap = createMinimap(
    root,
    (roomId) => {
      nav.teleportToRoom(roomId);
    },
    (x, z) => {
      nav.teleportToPoint(x, z);
    },
  );

  const hud = createHud(root, {
    onModeChange: (mode) => {
      setAppMode(mode);
    },
    onRoomSelect: (roomId) => {
      nav.teleportToRoom(roomId);
    },
    onRoofToggle: (visible) => {
      roofManualOverride = true;
      state.roofVisible = visible;
      architecture.setRoofVisible(visible);
    },
    onLabelsToggle: (visible) => {
      labelsVisible = visible;
      labelsLayer.style.display = visible ? 'block' : 'none';
    },
    onDimensionsToggle: (visible) => {
      architecture.setDimensionsVisible(visible);
    },
    onMeasureToggle: (active) => {
      measureActive = active;
      if (!active) {
        clearRuler();
      }
    },
    onSpeedChange: (mult) => {
      state.speedMultiplier = mult;
      nav.setSpeedMultiplier(mult);
    },
    onEquipmentFocus: (eq) => {
      selectEquipment(eq);
      nav.focusEquipment(eq);
    },
    onCloseEquipment: () => {
      selectEquipment(null);
    },
    onResetView: () => {
      roofManualOverride = false;
      selectEquipment(null);
      clearRuler();
      nav.teleportToPoint(7.25, 5.2, 0);
      setAppMode('orbit');
    },
    onShareLink: () => {
      const pos = nav.getPlayerPosition();
      const baseUrl = window.location.href.split('#')[0];
      return `${baseUrl}#mode=${state.mode}&x=${pos.x.toFixed(2)}&z=${pos.z.toFixed(2)}&yaw=${pos.yaw.toFixed(3)}`;
    },
    onMobileInput: (moveX, moveZ, lookDeltaX, lookDeltaY) => {
      nav.applyMobileInput?.(moveX, moveZ, lookDeltaX, lookDeltaY);
    },
    onWalkLockRequest: () => {
      nav.requestWalkLock();
    },
  });

  // Apply initial URL hash pose or default orbit cutaway
  const initialHash = parseHashPose();
  if (
    initialHash.x !== undefined &&
    initialHash.z !== undefined &&
    initialHash.x >= WORLD_BOUNDS.x1 &&
    initialHash.x <= WORLD_BOUNDS.x2 &&
    initialHash.z >= WORLD_BOUNDS.z1 &&
    initialHash.z <= WORLD_BOUNDS.z2
  ) {
    nav.teleportToPoint(initialHash.x, initialHash.z, initialHash.yaw);
  }
  setAppMode(initialHash.mode ?? 'orbit');

  // =========================================================
  // RAYCASTING (EQUIPMENT SELECTION & RULER)
  // =========================================================
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let pointerDownX = 0;
  let pointerDownY = 0;
  let pointerDownValid = false;

  const updatePointerNdc = (clientX: number, clientY: number): void => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  };

  renderer.domElement.addEventListener('pointerdown', (e: PointerEvent) => {
    if (e.button !== 0) return;
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    pointerDownValid = true;
  });

  renderer.domElement.addEventListener('pointermove', (e: PointerEvent) => {
    if (nav.isPointerLocked()) {
      if (state.hoveredEquipment) {
        state.hoveredEquipment = null;
      }
      renderer.domElement.style.cursor = 'none';
      return;
    }

    if (measureActive) {
      renderer.domElement.style.cursor = 'crosshair';
      state.hoveredEquipment = null;
      return;
    }

    updatePointerNdc(e.clientX, e.clientY);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(equipment.interactiveMeshes, false);
    const hitEq = hits.length > 0 ? equipment.equipmentByMesh.get(hits[0].object) ?? null : null;
    state.hoveredEquipment = hitEq;
    renderer.domElement.style.cursor = hitEq ? 'pointer' : '';
  });

  renderer.domElement.addEventListener('pointerup', (e: PointerEvent) => {
    if (!pointerDownValid || e.button !== 0 || nav.isPointerLocked()) {
      pointerDownValid = false;
      return;
    }
    pointerDownValid = false;

    const dx = e.clientX - pointerDownX;
    const dy = e.clientY - pointerDownY;
    if (dx * dx + dy * dy > 36) {
      return;
    }

    updatePointerNdc(e.clientX, e.clientY);
    raycaster.setFromCamera(pointerNdc, camera);

    if (measureActive) {
      const surfaceHits = raycaster.intersectObjects(
        [architecture.group, equipment.group],
        true,
      );
      const validHit = surfaceHits.find(
        (h) => h.object instanceof THREE.Mesh && h.object.visible,
      );
      if (validHit) {
        const pt = validHit.point.clone();
        if (!rulerPointA || (rulerPointA && rulerPointB)) {
          rulerPointA = pt;
          rulerPointB = null;
          markerA.position.copy(pt);
          markerA.visible = true;
          markerB.visible = false;
          rulerLine.visible = false;
          rulerBadge.style.display = 'none';
        } else {
          rulerPointB = pt;
          markerB.position.copy(pt);
          markerB.visible = true;
          lineGeo.setFromPoints([rulerPointA, rulerPointB]);
          rulerLine.visible = true;
          rulerMid.addVectors(rulerPointA, rulerPointB).multiplyScalar(0.5);
          const dist = rulerPointA.distanceTo(rulerPointB);
          rulerBadge.textContent = `${dist.toFixed(2)} м`;
          rulerBadge.style.display = 'block';
        }
      }
      return;
    }

    const eqHits = raycaster.intersectObjects(equipment.interactiveMeshes, false);
    if (eqHits.length > 0) {
      const eq = equipment.equipmentByMesh.get(eqHits[0].object) ?? null;
      selectEquipment(eq);
    } else {
      selectEquipment(null);
    }
  });

  // Keyboard shortcut 'M' to toggle ruler button in HUD
  window.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.code === 'KeyM' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const buttons = root.querySelectorAll('.hud-chip-btn');
      for (const btn of buttons) {
        if (btn.textContent?.trim() === 'Линейка') {
          (btn as HTMLButtonElement).click();
          break;
        }
      }
    } else if (e.code === 'Escape' && measureActive) {
      const buttons = root.querySelectorAll('.hud-chip-btn');
      for (const btn of buttons) {
        if (btn.textContent?.trim() === 'Линейка') {
          (btn as HTMLButtonElement).click();
          break;
        }
      }
    }
  });

  const handleResize = (): void => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', handleResize);

  // =========================================================
  // MAIN RENDER LOOP
  // =========================================================
  const projVec = new THREE.Vector3();
  const clock = new THREE.Clock();

  const updateProjectedOverlays = (): void => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (labelsVisible) {
      const maxRoomDist = state.mode === 'walk' ? 22 : 95;
      const maxEqDist = state.mode === 'walk' ? 10 : 0;

      for (const item of floatingLabels) {
        const dist = camera.position.distanceTo(item.worldPos);
        const maxDist = item.kind === 'room' ? maxRoomDist : maxEqDist;
        if (dist > maxDist) {
          item.el.style.display = 'none';
          continue;
        }

        projVec.copy(item.worldPos).project(camera);
        if (projVec.z < -1 || projVec.z > 1) {
          item.el.style.display = 'none';
          continue;
        }

        const sx = (projVec.x * 0.5 + 0.5) * width;
        const sy = (-projVec.y * 0.5 + 0.5) * height;
        if (sx < -40 || sx > width + 40 || sy < 50 || sy > height - 20) {
          item.el.style.display = 'none';
          continue;
        }

        const fadeStart = maxDist * 0.72;
        const opacity =
          dist > fadeStart
            ? Math.max(0, 1 - (dist - fadeStart) / (maxDist - fadeStart))
            : 1;

        item.el.style.display = 'block';
        item.el.style.opacity = opacity.toFixed(2);
        item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
    }

    if (rulerPointA && rulerPointB && rulerLine.visible) {
      projVec.copy(rulerMid).project(camera);
      if (projVec.z >= -1 && projVec.z <= 1) {
        const rx = (projVec.x * 0.5 + 0.5) * width;
        const ry = (-projVec.y * 0.5 + 0.5) * height;
        rulerBadge.style.display = 'block';
        rulerBadge.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -120%)`;
      } else {
        rulerBadge.style.display = 'none';
      }
    }
  };

  const animate = (): void => {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.1);
    const elapsed = clock.elapsedTime;

    nav.update(delta);
    equipment.update?.(delta, elapsed);

    const pos = nav.getPlayerPosition();
    state.mode = nav.mode;
    state.playerPos = { x: pos.x, y: pos.y, z: pos.z, yaw: pos.yaw };
    state.currentRoom = getRoomAtPoint(pos.x, pos.z) ?? null;

    minimap.update(pos.x, pos.z, pos.yaw, state.currentRoom?.id ?? null);
    hud.update(state);

    updateProjectedOverlays();

    renderer.render(scene, camera);
  };

  animate();
}

bootstrap();
