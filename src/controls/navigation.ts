import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { WORLD_BOUNDS, getRoomById } from '../data/floorplan';
import type {
  AABBCollider,
  CameraMode,
  EquipmentDef,
  NavigationController,
  PlayerPose,
  RoomId,
} from '../types';

const PLAYER_RADIUS = 0.28;
const EYE_HEIGHT = 1.68;
const BASE_WALK_SPEED = 3.6;
const SPRINT_MULTIPLIER = 1.75;
const SUBSTEP_MAX_DIST = 0.08;
const DRAG_LOOK_SENSITIVITY = 0.0032;
const LOCK_LOOK_SENSITIVITY = 0.0022;
const MIN_PITCH = -Math.PI * 0.44;
const MAX_PITCH = Math.PI * 0.44;

const DEFAULT_FOV = 65;
const PLAN_FOV = 36;

const ORBIT_DEFAULT_CAM = new THREE.Vector3(-14, 24, 42);
const ORBIT_DEFAULT_TARGET = new THREE.Vector3(2, 0.5, 16);
const PLAN_DEFAULT_TARGET = new THREE.Vector3(0, 0, 16.5);

interface GlideState {
  active: boolean;
  elapsed: number;
  duration: number;
  kind: 'walk' | 'orbit';
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  fromYaw: number;
  toYaw: number;
  fromPitch: number;
  toPitch: number;
  fromTarget: THREE.Vector3;
  toTarget: THREE.Vector3;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function shortestAngleDiff(from: number, to: number): number {
  let diff = (to - from) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function easeOutCubic(t: number): number {
  const inv = 1 - clamp(t, 0, 1);
  return 1 - inv * inv * inv;
}

function computePlanDistance(aspect: number): number {
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(PLAN_FOV * 0.5));
  const distV = 19.5 / tanHalf;
  const distH = 20.5 / (Math.max(aspect, 0.35) * tanHalf);
  return clamp(Math.max(distV, distH), 42, 145);
}

/**
 * Resolves circle-vs-AABB overlap, pushing (pos.x, pos.z) out of any intersected colliders.
 * Running 2 passes prevents corner snagging in narrow 0.80 m / 1.05 m doorways.
 */
function resolveCircleColliders(
  pos: { x: number; z: number },
  radius: number,
  colliders: AABBCollider[],
): void {
  const rSq = radius * radius;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (
        pos.x + radius <= c.minX ||
        pos.x - radius >= c.maxX ||
        pos.z + radius <= c.minZ ||
        pos.z - radius >= c.maxZ
      ) {
        continue;
      }

      const closestX = clamp(pos.x, c.minX, c.maxX);
      const closestZ = clamp(pos.z, c.minZ, c.maxZ);
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq >= rSq) continue;

      if (distSq > 1e-8) {
        const dist = Math.sqrt(distSq);
        const push = radius - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      } else {
        // Center is inside the collider: push out along nearest edge
        const dLeft = Math.abs(pos.x - c.minX);
        const dRight = Math.abs(c.maxX - pos.x);
        const dTop = Math.abs(pos.z - c.minZ);
        const dBottom = Math.abs(c.maxZ - pos.z);
        const minPen = Math.min(dLeft, dRight, dTop, dBottom);
        if (minPen === dLeft) pos.x = c.minX - radius;
        else if (minPen === dRight) pos.x = c.maxX + radius;
        else if (minPen === dTop) pos.z = c.minZ - radius;
        else pos.z = c.maxZ + radius;
      }
    }
  }
}

function isPointClear(
  x: number,
  z: number,
  radius: number,
  colliders: AABBCollider[],
): boolean {
  if (
    x < WORLD_BOUNDS.x1 + 0.5 ||
    x > WORLD_BOUNDS.x2 - 0.5 ||
    z < WORLD_BOUNDS.z1 + 0.5 ||
    z > WORLD_BOUNDS.z2 - 0.5
  ) {
    return false;
  }
  const rSq = radius * radius;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    const cx = clamp(x, c.minX, c.maxX);
    const cz = clamp(z, c.minZ, c.maxZ);
    const dx = x - cx;
    const dz = z - cz;
    if (dx * dx + dz * dz < rSq) return false;
  }
  return true;
}

export function createNavigation(
  camera: THREE.PerspectiveCamera,
  domElement: HTMLElement,
  initialColliders: AABBCollider[],
): NavigationController {
  let currentMode: CameraMode = 'orbit';
  let colliders = initialColliders;
  let speedMultiplier = 1;

  // Initial walkable pose inside Малярный участок
  const initialRoom = getRoomById('paint');
  const playerPose: PlayerPose = {
    x: initialRoom?.spawnPoint.x ?? 7.25,
    y: EYE_HEIGHT,
    z: initialRoom?.spawnPoint.z ?? 5.2,
    yaw: initialRoom?.spawnPoint.yaw ?? 0,
    pitch: 0,
  };

  camera.rotation.order = 'YXZ';
  camera.up.set(0, 1, 0);

  const orbitControls = new OrbitControls(camera, domElement);
  orbitControls.enableDamping = true;
  orbitControls.dampingFactor = 0.08;
  orbitControls.rotateSpeed = 0.75;
  orbitControls.panSpeed = 0.85;
  orbitControls.zoomSpeed = 1.05;

  const glide: GlideState = {
    active: false,
    elapsed: 0,
    duration: 0.45,
    kind: 'orbit',
    fromPos: new THREE.Vector3(),
    toPos: new THREE.Vector3(),
    fromYaw: 0,
    toYaw: 0,
    fromPitch: 0,
    toPitch: 0,
    fromTarget: new THREE.Vector3(),
    toTarget: new THREE.Vector3(),
  };

  // Walk input state
  const pressedCodes = new Set<string>();
  let mobileMoveX = 0;
  let mobileMoveZ = 0;
  let isDragLooking = false;
  let activePointerId: number | null = null;
  let lastPointerX = 0;
  let lastPointerY = 0;

  function applyWalkPoseToCamera(): void {
    camera.position.set(playerPose.x, playerPose.y, playerPose.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.set(playerPose.pitch, playerPose.yaw, 0, 'YXZ');
  }

  function cancelWalkGlide(): void {
    if (!glide.active) return;
    glide.active = false;
    if (glide.kind === 'walk') {
      const pos = { x: camera.position.x, z: camera.position.z };
      resolveCircleColliders(pos, PLAYER_RADIUS, colliders);
      playerPose.x = clamp(pos.x, WORLD_BOUNDS.x1 + 0.5, WORLD_BOUNDS.x2 - 0.5);
      playerPose.z = clamp(pos.z, WORLD_BOUNDS.z1 + 0.5, WORLD_BOUNDS.z2 - 0.5);
      playerPose.y = EYE_HEIGHT;
      playerPose.yaw = camera.rotation.y;
      playerPose.pitch = clamp(camera.rotation.x, MIN_PITCH, MAX_PITCH);
    }
  }

  function configureOrbitControlsForMode(mode: CameraMode): void {
    if (mode === 'orbit') {
      orbitControls.enabled = true;
      orbitControls.enableRotate = true;
      orbitControls.enablePan = true;
      orbitControls.enableZoom = true;
      orbitControls.screenSpacePanning = false;
      orbitControls.minPolarAngle = 0.08;
      orbitControls.maxPolarAngle = Math.PI * 0.47;
      orbitControls.minAzimuthAngle = -Infinity;
      orbitControls.maxAzimuthAngle = Infinity;
      orbitControls.minDistance = 3;
      orbitControls.maxDistance = 95;
    } else if (mode === 'plan') {
      orbitControls.enabled = true;
      orbitControls.enableRotate = false;
      orbitControls.enablePan = true;
      orbitControls.enableZoom = true;
      orbitControls.screenSpacePanning = true;
      orbitControls.minPolarAngle = 0.001;
      orbitControls.maxPolarAngle = 0.001;
      orbitControls.minAzimuthAngle = 0;
      orbitControls.maxAzimuthAngle = 0;
      orbitControls.minDistance = 8;
      orbitControls.maxDistance = 160;
    } else {
      orbitControls.enabled = false;
    }
  }

  function snapOrbitState(pos: THREE.Vector3, target: THREE.Vector3): void {
    const prevDamping = orbitControls.enableDamping;
    orbitControls.enableDamping = false;
    camera.position.copy(pos);
    orbitControls.target.copy(target);
    orbitControls.update();
    orbitControls.enableDamping = prevDamping;
  }

  function startWalkGlide(
    targetX: number,
    targetZ: number,
    targetYaw: number,
    targetPitch = 0,
    duration = 0.42,
  ): void {
    const pos = { x: targetX, z: targetZ };
    resolveCircleColliders(pos, PLAYER_RADIUS, colliders);
    pos.x = clamp(pos.x, WORLD_BOUNDS.x1 + 0.5, WORLD_BOUNDS.x2 - 0.5);
    pos.z = clamp(pos.z, WORLD_BOUNDS.z1 + 0.5, WORLD_BOUNDS.z2 - 0.5);

    glide.active = true;
    glide.elapsed = 0;
    glide.duration = duration;
    glide.kind = 'walk';
    glide.fromPos.copy(camera.position);
    glide.toPos.set(pos.x, EYE_HEIGHT, pos.z);
    glide.fromYaw = playerPose.yaw;
    glide.toYaw = targetYaw;
    glide.fromPitch = playerPose.pitch;
    glide.toPitch = clamp(targetPitch, MIN_PITCH, MAX_PITCH);

    // Update pose immediately so minimap/HUD reflect destination without delay
    playerPose.x = pos.x;
    playerPose.y = EYE_HEIGHT;
    playerPose.z = pos.z;
    playerPose.yaw = targetYaw;
    playerPose.pitch = glide.toPitch;
  }

  function startOrbitGlide(
    toPos: THREE.Vector3,
    toTarget: THREE.Vector3,
    duration = 0.52,
  ): void {
    glide.active = true;
    glide.elapsed = 0;
    glide.duration = duration;
    glide.kind = 'orbit';
    glide.fromPos.copy(camera.position);
    glide.toPos.copy(toPos);
    glide.fromTarget.copy(orbitControls.target);
    glide.toTarget.copy(toTarget);
  }

  // Initialize default orbit view
  configureOrbitControlsForMode('orbit');
  camera.fov = DEFAULT_FOV;
  camera.updateProjectionMatrix();
  snapOrbitState(ORBIT_DEFAULT_CAM, ORBIT_DEFAULT_TARGET);

  function setMode(mode: CameraMode): void {
    if (mode === currentMode) {
      // Allow re-clicking current mode to reset orbit/plan framing smoothly
      if (mode === 'orbit') {
        startOrbitGlide(ORBIT_DEFAULT_CAM, ORBIT_DEFAULT_TARGET, 0.5);
      } else if (mode === 'plan') {
        const dist = computePlanDistance(camera.aspect);
        startOrbitGlide(
          new THREE.Vector3(
            PLAN_DEFAULT_TARGET.x,
            dist,
            PLAN_DEFAULT_TARGET.z + dist * 0.001,
          ),
          PLAN_DEFAULT_TARGET,
          0.5,
        );
      }
      return;
    }

    glide.active = false;
    isDragLooking = false;
    activePointerId = null;

    if (currentMode === 'walk' && document.pointerLockElement === domElement) {
      document.exitPointerLock?.();
    }

    currentMode = mode;

    if (mode === 'walk') {
      configureOrbitControlsForMode('walk');
      if (camera.fov !== DEFAULT_FOV) {
        camera.fov = DEFAULT_FOV;
        camera.updateProjectionMatrix();
      }
      const pos = { x: playerPose.x, z: playerPose.z };
      resolveCircleColliders(pos, PLAYER_RADIUS, colliders);
      playerPose.x = pos.x;
      playerPose.y = EYE_HEIGHT;
      playerPose.z = pos.z;
      applyWalkPoseToCamera();
    } else if (mode === 'orbit') {
      if (camera.fov !== DEFAULT_FOV) {
        camera.fov = DEFAULT_FOV;
        camera.updateProjectionMatrix();
      }
      configureOrbitControlsForMode('orbit');
      snapOrbitState(ORBIT_DEFAULT_CAM, ORBIT_DEFAULT_TARGET);
    } else {
      // 'plan' top-down CAD view (North = TOP, West = LEFT)
      if (camera.fov !== PLAN_FOV) {
        camera.fov = PLAN_FOV;
        camera.updateProjectionMatrix();
      }
      configureOrbitControlsForMode('plan');
      const dist = computePlanDistance(camera.aspect);
      snapOrbitState(
        new THREE.Vector3(
          PLAN_DEFAULT_TARGET.x,
          dist,
          PLAN_DEFAULT_TARGET.z + dist * 0.001,
        ),
        PLAN_DEFAULT_TARGET,
      );
    }
  }

  function teleportToRoom(roomId: RoomId): void {
    const room = getRoomById(roomId);
    if (!room) return;

    playerPose.x = room.spawnPoint.x;
    playerPose.y = EYE_HEIGHT;
    playerPose.z = room.spawnPoint.z;
    playerPose.yaw = room.spawnPoint.yaw;
    playerPose.pitch = 0;

    if (currentMode === 'walk') {
      startWalkGlide(room.spawnPoint.x, room.spawnPoint.z, room.spawnPoint.yaw, 0);
    } else if (currentMode === 'orbit') {
      if (room.id === 'exterior') {
        startOrbitGlide(ORBIT_DEFAULT_CAM, ORBIT_DEFAULT_TARGET);
      } else {
        const target = new THREE.Vector3(
          room.orbitTarget.x,
          room.orbitTarget.y,
          room.orbitTarget.z,
        );
        const span = Math.max(
          room.bounds.x2 - room.bounds.x1,
          room.bounds.z2 - room.bounds.z1,
        );
        const offsetScale = clamp(span * 0.75, 5.5, 13);
        const camPos = new THREE.Vector3(
          target.x - offsetScale * 0.55,
          target.y + offsetScale * 0.85,
          target.z + offsetScale * 0.85,
        );
        startOrbitGlide(camPos, target);
      }
    } else {
      const target = new THREE.Vector3(
        room.orbitTarget.x,
        0,
        room.orbitTarget.z,
      );
      const dist =
        room.id === 'exterior'
          ? computePlanDistance(camera.aspect)
          : clamp(
              Math.max(
                room.bounds.x2 - room.bounds.x1,
                room.bounds.z2 - room.bounds.z1,
              ) * 2.2,
              16,
              46,
            );
      startOrbitGlide(
        new THREE.Vector3(target.x, dist, target.z + dist * 0.001),
        target,
      );
    }
  }

  function teleportToPoint(x: number, z: number, nextYaw?: number): void {
    const pos = {
      x: clamp(x, WORLD_BOUNDS.x1 + 0.5, WORLD_BOUNDS.x2 - 0.5),
      z: clamp(z, WORLD_BOUNDS.z1 + 0.5, WORLD_BOUNDS.z2 - 0.5),
    };
    resolveCircleColliders(pos, PLAYER_RADIUS, colliders);

    const yaw = nextYaw !== undefined ? nextYaw : playerPose.yaw;
    playerPose.x = pos.x;
    playerPose.y = EYE_HEIGHT;
    playerPose.z = pos.z;
    playerPose.yaw = yaw;
    playerPose.pitch = 0;

    if (currentMode === 'walk') {
      startWalkGlide(pos.x, pos.z, yaw, 0, 0.35);
    } else if (currentMode === 'orbit') {
      const offset = camera.position.clone().sub(orbitControls.target);
      const target = new THREE.Vector3(pos.x, 1.0, pos.z);
      if (offset.length() < 4) offset.set(-6, 8, 9);
      startOrbitGlide(target.clone().add(offset), target, 0.45);
    } else {
      const dist = Math.max(camera.position.y, 14);
      const target = new THREE.Vector3(pos.x, 0, pos.z);
      startOrbitGlide(
        new THREE.Vector3(pos.x, dist, pos.z + dist * 0.001),
        target,
        0.4,
      );
    }
  }

  function focusEquipment(eq: EquipmentDef): void {
    const cx = eq.position.x;
    const cy = eq.position.y + eq.size.h * 0.5;
    const cz = eq.position.z;
    const maxDim = Math.max(eq.size.w, eq.size.d, eq.size.h);

    if (currentMode === 'walk') {
      const standDist = Math.max(eq.size.w, eq.size.d) * 0.5 + 1.85;
      const room = getRoomById(eq.roomId);
      const candidates: Array<{ x: number; z: number }> = [];

      // Prefer standing toward the room spawn point or current player side
      const refX = room ? room.spawnPoint.x : playerPose.x;
      const refZ = room ? room.spawnPoint.z : playerPose.z;
      const toRefX = refX - cx;
      const toRefZ = refZ - cz;
      const toRefLen = Math.hypot(toRefX, toRefZ);
      if (toRefLen > 0.1) {
        candidates.push({
          x: cx + (toRefX / toRefLen) * standDist,
          z: cz + (toRefZ / toRefLen) * standDist,
        });
      }
      // Also test cardinal directions around the equipment
      candidates.push(
        { x: cx, z: cz + standDist },
        { x: cx, z: cz - standDist },
        { x: cx - standDist, z: cz },
        { x: cx + standDist, z: cz },
      );

      let chosen = room
        ? { x: room.spawnPoint.x, z: room.spawnPoint.z }
        : { x: playerPose.x, z: playerPose.z };

      for (const c of candidates) {
        if (isPointClear(c.x, c.z, PLAYER_RADIUS + 0.06, colliders)) {
          chosen = c;
          break;
        }
      }

      const dx = cx - chosen.x;
      const dz = cz - chosen.z;
      const horizDist = Math.max(Math.hypot(dx, dz), 0.1);
      const lookYaw = Math.atan2(-dx, -dz);
      const lookPitch = clamp(
        Math.atan2(cy - EYE_HEIGHT, horizDist),
        MIN_PITCH,
        MAX_PITCH,
      );
      startWalkGlide(chosen.x, chosen.z, lookYaw, lookPitch, 0.5);
    } else if (currentMode === 'orbit') {
      const target = new THREE.Vector3(cx, cy, cz);
      const dist = clamp(maxDim * 1.9 + 2.5, 4.5, 16);
      const camPos = new THREE.Vector3(
        cx - dist * 0.55,
        cy + dist * 0.65,
        cz + dist * 0.78,
      );
      startOrbitGlide(camPos, target, 0.55);
    } else {
      const target = new THREE.Vector3(cx, 0, cz);
      const dist = clamp(maxDim * 4.0 + 8, 14, 48);
      startOrbitGlide(
        new THREE.Vector3(cx, dist, cz + dist * 0.001),
        target,
        0.45,
      );
    }
  }

  // ---- Input event listeners ----

  const onOrbitStart = (): void => {
    if (currentMode !== 'walk') {
      glide.active = false;
    }
  };
  orbitControls.addEventListener('start', onOrbitStart);

  const onKeyDown = (e: KeyboardEvent): void => {
    const active = document.activeElement;
    if (
      active &&
      (active.tagName === 'INPUT' ||
        active.tagName === 'TEXTAREA' ||
        active.tagName === 'SELECT')
    ) {
      return;
    }
    pressedCodes.add(e.code);
  };

  const onKeyUp = (e: KeyboardEvent): void => {
    pressedCodes.delete(e.code);
  };

  const onWindowBlur = (): void => {
    pressedCodes.clear();
    mobileMoveX = 0;
    mobileMoveZ = 0;
    isDragLooking = false;
    activePointerId = null;
  };

  const onPointerDown = (e: PointerEvent): void => {
    if (currentMode !== 'walk') return;
    if (document.pointerLockElement === domElement) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    cancelWalkGlide();
    isDragLooking = true;
    activePointerId = e.pointerId;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  };

  const onPointerMove = (e: PointerEvent): void => {
    if (currentMode !== 'walk') return;
    if (document.pointerLockElement === domElement) return;
    if (!isDragLooking || e.pointerId !== activePointerId) return;

    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;

    playerPose.yaw -= dx * DRAG_LOOK_SENSITIVITY;
    playerPose.pitch = clamp(
      playerPose.pitch - dy * DRAG_LOOK_SENSITIVITY,
      MIN_PITCH,
      MAX_PITCH,
    );
    applyWalkPoseToCamera();
  };

  const onPointerUp = (e: PointerEvent): void => {
    if (e.pointerId === activePointerId) {
      isDragLooking = false;
      activePointerId = null;
    }
  };

  const onMouseMove = (e: MouseEvent): void => {
    if (currentMode !== 'walk') return;
    if (document.pointerLockElement !== domElement) return;

    cancelWalkGlide();
    playerPose.yaw -= e.movementX * LOCK_LOOK_SENSITIVITY;
    playerPose.pitch = clamp(
      playerPose.pitch - e.movementY * LOCK_LOOK_SENSITIVITY,
      MIN_PITCH,
      MAX_PITCH,
    );
    applyWalkPoseToCamera();
  };

  const onDoubleClick = (): void => {
    if (currentMode !== 'walk') return;
    if (document.pointerLockElement === domElement) {
      document.exitPointerLock?.();
    } else {
      domElement.requestPointerLock?.();
    }
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onWindowBlur);
  domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  document.addEventListener('mousemove', onMouseMove);
  domElement.addEventListener('dblclick', onDoubleClick);

  function updateWalk(delta: number): void {
    // Handle glide interpolation if active
    if (glide.active && glide.kind === 'walk') {
      // Cancel glide immediately if user inputs movement
      const hasKeyInput =
        pressedCodes.has('KeyW') ||
        pressedCodes.has('ArrowUp') ||
        pressedCodes.has('KeyS') ||
        pressedCodes.has('ArrowDown') ||
        pressedCodes.has('KeyA') ||
        pressedCodes.has('ArrowLeft') ||
        pressedCodes.has('KeyD') ||
        pressedCodes.has('ArrowRight') ||
        Math.abs(mobileMoveX) > 0.05 ||
        Math.abs(mobileMoveZ) > 0.05;

      if (hasKeyInput) {
        cancelWalkGlide();
      } else {
        glide.elapsed += delta;
        const t = easeOutCubic(glide.elapsed / glide.duration);
        const gx = THREE.MathUtils.lerp(glide.fromPos.x, glide.toPos.x, t);
        const gy = THREE.MathUtils.lerp(glide.fromPos.y, glide.toPos.y, t);
        const gz = THREE.MathUtils.lerp(glide.fromPos.z, glide.toPos.z, t);
        const gyaw =
          glide.fromYaw + shortestAngleDiff(glide.fromYaw, glide.toYaw) * t;
        const gpitch = THREE.MathUtils.lerp(glide.fromPitch, glide.toPitch, t);

        camera.position.set(gx, gy, gz);
        camera.rotation.set(gpitch, gyaw, 0, 'YXZ');

        if (glide.elapsed >= glide.duration) {
          glide.active = false;
          applyWalkPoseToCamera();
        }
        return;
      }
    }

    let forwardInput = 0;
    let strafeInput = 0;

    if (pressedCodes.has('KeyW') || pressedCodes.has('ArrowUp')) forwardInput += 1;
    if (pressedCodes.has('KeyS') || pressedCodes.has('ArrowDown')) forwardInput -= 1;
    if (pressedCodes.has('KeyD') || pressedCodes.has('ArrowRight')) strafeInput += 1;
    if (pressedCodes.has('KeyA') || pressedCodes.has('ArrowLeft')) strafeInput -= 1;

    forwardInput += mobileMoveZ;
    strafeInput += mobileMoveX;

    const inputLen = Math.hypot(forwardInput, strafeInput);
    if (inputLen > 1e-4) {
      if (inputLen > 1) {
        forwardInput /= inputLen;
        strafeInput /= inputLen;
      }

      const isSprinting =
        pressedCodes.has('ShiftLeft') || pressedCodes.has('ShiftRight');
      const speed =
        BASE_WALK_SPEED *
        speedMultiplier *
        (isSprinting ? SPRINT_MULTIPLIER : 1);

      const sinY = Math.sin(playerPose.yaw);
      const cosY = Math.cos(playerPose.yaw);

      // Forward: (-sinY, -cosY), Right: (cosY, -sinY)
      const velX = (-sinY * forwardInput + cosY * strafeInput) * speed;
      const velZ = (-cosY * forwardInput - sinY * strafeInput) * speed;

      const totalDx = velX * delta;
      const totalDz = velZ * delta;
      const totalDist = Math.hypot(totalDx, totalDz);
      const steps = Math.max(1, Math.ceil(totalDist / SUBSTEP_MAX_DIST));
      const stepX = totalDx / steps;
      const stepZ = totalDz / steps;

      const pos = { x: playerPose.x, z: playerPose.z };
      for (let s = 0; s < steps; s++) {
        pos.x += stepX;
        resolveCircleColliders(pos, PLAYER_RADIUS, colliders);
        pos.z += stepZ;
        resolveCircleColliders(pos, PLAYER_RADIUS, colliders);
        pos.x = clamp(pos.x, WORLD_BOUNDS.x1 + 0.5, WORLD_BOUNDS.x2 - 0.5);
        pos.z = clamp(pos.z, WORLD_BOUNDS.z1 + 0.5, WORLD_BOUNDS.z2 - 0.5);
      }

      playerPose.x = pos.x;
      playerPose.y = EYE_HEIGHT;
      playerPose.z = pos.z;
    }

    applyWalkPoseToCamera();
  }

  function updateOrbitOrPlan(delta: number): void {
    if (glide.active && glide.kind === 'orbit') {
      glide.elapsed += delta;
      const t = easeOutCubic(glide.elapsed / glide.duration);
      const nextPos = new THREE.Vector3().lerpVectors(
        glide.fromPos,
        glide.toPos,
        t,
      );
      const nextTarget = new THREE.Vector3().lerpVectors(
        glide.fromTarget,
        glide.toTarget,
        t,
      );
      snapOrbitState(nextPos, nextTarget);
      if (glide.elapsed >= glide.duration) {
        glide.active = false;
      }
      return;
    }

    orbitControls.update();

    // Keep target within reasonable facility bounds
    orbitControls.target.x = clamp(
      orbitControls.target.x,
      WORLD_BOUNDS.x1,
      WORLD_BOUNDS.x2,
    );
    orbitControls.target.z = clamp(
      orbitControls.target.z,
      WORLD_BOUNDS.z1,
      WORLD_BOUNDS.z2,
    );
    orbitControls.target.y = clamp(orbitControls.target.y, 0, 8);
  }

  const controller: NavigationController = {
    get mode() {
      return currentMode;
    },
    setMode,
    teleportToRoom,
    teleportToPoint,
    focusEquipment,
    getPlayerPosition(): PlayerPose {
      return {
        x: playerPose.x,
        y: playerPose.y,
        z: playerPose.z,
        yaw: playerPose.yaw,
        pitch: playerPose.pitch,
      };
    },
    setSpeedMultiplier(mult: number) {
      speedMultiplier = clamp(mult, 0.25, 4);
    },
    setColliderList(nextColliders: AABBCollider[]) {
      colliders = nextColliders;
    },
    isPointerLocked(): boolean {
      return document.pointerLockElement === domElement;
    },
    requestWalkLock() {
      if (currentMode !== 'walk') {
        setMode('walk');
      }
      domElement.requestPointerLock?.();
    },
    applyMobileInput(
      moveX: number,
      moveZ: number,
      lookDeltaX: number,
      lookDeltaY: number,
    ) {
      mobileMoveX = clamp(moveX, -1, 1);
      mobileMoveZ = clamp(moveZ, -1, 1);
      if (currentMode === 'walk' && (lookDeltaX !== 0 || lookDeltaY !== 0)) {
        cancelWalkGlide();
        playerPose.yaw -= lookDeltaX * DRAG_LOOK_SENSITIVITY;
        playerPose.pitch = clamp(
          playerPose.pitch - lookDeltaY * DRAG_LOOK_SENSITIVITY,
          MIN_PITCH,
          MAX_PITCH,
        );
        applyWalkPoseToCamera();
      }
    },
    update(delta: number) {
      const dt = clamp(delta, 0, 0.1);
      if (currentMode === 'walk') {
        updateWalk(dt);
      } else {
        updateOrbitOrPlan(dt);
      }
    },
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
      domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('mousemove', onMouseMove);
      domElement.removeEventListener('dblclick', onDoubleClick);
      orbitControls.removeEventListener('start', onOrbitStart);
      orbitControls.dispose();
    },
  };

  return controller;
}
