import {
  EQUIPMENT,
  ROOMS,
  WORLD_BOUNDS,
  computeWallSegmentsAndColliders,
  getRoomAtPoint,
} from '../data/floorplan';
import type { MinimapController, RoomId, WallSegment } from '../types';

const MAP_WORLD_X1 = -19.8;
const MAP_WORLD_X2 = 19.8;
const MAP_WORLD_Z1 = -2.2;
const MAP_WORLD_Z2 = 35.8;
const MAP_WORLD_W = MAP_WORLD_X2 - MAP_WORLD_X1;
const MAP_WORLD_H = MAP_WORLD_Z2 - MAP_WORLD_Z1;

const SHORT_ROOM_LABELS: Record<RoomId, { text: string; x: number; z: number }> = {
  paint: { text: 'Малярный', x: 7.25, z: 4.5 },
  office: { text: 'Каб.', x: 16.25, z: 3.5 },
  receiving: { text: 'Приемка', x: 4.2, z: 11.4 },
  sandblast: { text: 'Пескостр.', x: 10.5, z: 9.5 },
  phosphating: { text: 'Фосфат.', x: 15.5, z: 9.5 },
  toilet: { text: 'Туалет', x: 1.3, z: 15.9 },
  locker: { text: 'Душ/Разд.', x: 2.3, z: 18.1 },
  warehouse: { text: 'Склад', x: 9.0, z: 17.25 },
  video: { text: 'Видео', x: 15.5, z: 17.25 },
  mixing: { text: 'Цех диссольв.', x: 6.8, z: 24.6 },
  consumables: { text: 'Расх.', x: 15.5, z: 20.75 },
  otk: { text: 'ОТК', x: 15.5, z: 28.5 },
  compressor: { text: 'Компресс.', x: 15.25, z: 32.0 },
  packaging: { text: 'Фасовка', x: -4.5, z: 23.25 },
  racking: { text: 'Стеллажи', x: -13.5, z: 23.25 },
  exterior: { text: '', x: 0, z: 0 },
};

function hexToRgba(hex: string | undefined, alpha: number): string {
  if (!hex || !hex.startsWith('#') || (hex.length !== 7 && hex.length !== 4)) {
    return `rgba(100, 116, 139, ${alpha})`;
  }
  let r = 100;
  let g = 116;
  let b = 139;
  if (hex.length === 7) {
    r = parseInt(hex.slice(1, 3), 16);
    g = parseInt(hex.slice(3, 5), 16);
    b = parseInt(hex.slice(5, 7), 16);
  } else {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function createMinimap(
  container: HTMLElement,
  onRoomSelect?: (roomId: RoomId) => void,
  onPointSelect?: (x: number, z: number) => void,
): MinimapController {
  const floorWalls: WallSegment[] = computeWallSegmentsAndColliders().segments.filter(
    (seg) => seg.yMin < 1.0,
  );

  const rootEl = document.createElement('section');
  rootEl.className = 'minimap-panel';
  rootEl.setAttribute('aria-label', 'Миникарта цеха');

  const headerEl = document.createElement('div');
  headerEl.className = 'minimap-header';

  const titleEl = document.createElement('span');
  titleEl.className = 'minimap-title';
  titleEl.textContent = 'План цеха · клик для перехода';

  const collapseBtn = document.createElement('button');
  collapseBtn.type = 'button';
  collapseBtn.className = 'minimap-toggle-btn';
  collapseBtn.title = 'Свернуть / развернуть миникарту';
  collapseBtn.textContent = '−';

  headerEl.append(titleEl, collapseBtn);

  const bodyEl = document.createElement('div');
  bodyEl.className = 'minimap-body';

  const canvas = document.createElement('canvas');
  canvas.className = 'minimap-canvas';
  canvas.width = 248;
  canvas.height = 236;

  const hoverLabelEl = document.createElement('div');
  hoverLabelEl.className = 'minimap-hover-label';
  hoverLabelEl.hidden = true;

  bodyEl.append(canvas, hoverLabelEl);
  rootEl.append(headerEl, bodyEl);
  container.appendChild(rootEl);

  const ctx = canvas.getContext('2d');

  let isCollapsed = window.innerWidth <= 640;
  if (isCollapsed) {
    rootEl.classList.add('is-collapsed');
    collapseBtn.textContent = '+';
  }

  let lastX = 7.25;
  let lastZ = 5.2;
  let lastYaw = 0;
  let lastRoomId: RoomId | null = null;
  let hoverRoomId: RoomId | null = null;
  let needsRedraw = true;

  const getTransform = () => {
    const cssW = canvas.clientWidth || 248;
    const cssH = canvas.clientHeight || 236;
    const pad = 10;
    const drawW = Math.max(10, cssW - pad * 2);
    const drawH = Math.max(10, cssH - pad * 2);
    const scale = Math.min(drawW / MAP_WORLD_W, drawH / MAP_WORLD_H);
    const offsetX = (cssW - MAP_WORLD_W * scale) * 0.5;
    const offsetY = (cssH - MAP_WORLD_H * scale) * 0.5;
    return { cssW, cssH, scale, offsetX, offsetY };
  };

  const worldToCanvas = (
    wx: number,
    wz: number,
    t: ReturnType<typeof getTransform>,
  ) => ({
    x: t.offsetX + (wx - MAP_WORLD_X1) * t.scale,
    y: t.offsetY + (wz - MAP_WORLD_Z1) * t.scale,
  });

  const canvasToWorld = (
    cx: number,
    cy: number,
    t: ReturnType<typeof getTransform>,
  ) => ({
    x: MAP_WORLD_X1 + (cx - t.offsetX) / t.scale,
    z: MAP_WORLD_Z1 + (cy - t.offsetY) / t.scale,
  });

  const draw = () => {
    if (!ctx || isCollapsed) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const t = getTransform();
    const targetW = Math.round(t.cssW * dpr);
    const targetH = Math.round(t.cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, t.cssW, t.cssH);

    // Subtle 5m CAD grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let gx = -20; gx <= 20; gx += 5) {
      const p1 = worldToCanvas(gx, MAP_WORLD_Z1, t);
      const p2 = worldToCanvas(gx, MAP_WORLD_Z2, t);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    for (let gz = 0; gz <= 35; gz += 5) {
      const p1 = worldToCanvas(MAP_WORLD_X1, gz, t);
      const p2 = worldToCanvas(MAP_WORLD_X2, gz, t);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // Rooms
    for (const room of ROOMS) {
      if (room.id === 'exterior') continue;
      const isActive = room.id === lastRoomId;
      const isHovered = room.id === hoverRoomId;
      const rects = room.subRects && room.subRects.length > 0 ? room.subRects : [room.bounds];

      ctx.fillStyle = hexToRgba(
        room.color,
        isActive ? 0.34 : isHovered ? 0.24 : 0.13,
      );

      for (const r of rects) {
        const tl = worldToCanvas(r.x1, r.z1, t);
        const w = (r.x2 - r.x1) * t.scale;
        const h = (r.z2 - r.z1) * t.scale;
        ctx.fillRect(tl.x, tl.y, w, h);
        if (isActive) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(tl.x + 0.5, tl.y + 0.5, w - 1, h - 1);
        }
      }
    }

    // Equipment footprints
    for (const eq of EQUIPMENT) {
      if (eq.id === 'eq-septic') {
        const center = worldToCanvas(eq.position.x, eq.position.z, t);
        const radiusPx = Math.max(3, (eq.size.w * 0.5) * t.scale);
        ctx.save();
        ctx.fillStyle = 'rgba(14, 165, 233, 0.22)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([2.5, 2]);
        ctx.beginPath();
        ctx.arc(center.x, center.y, radiusPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = 'rgba(125, 211, 252, 0.9)';
        ctx.font = '600 8px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('Септик', center.x, center.y + radiusPx + 2);
        continue;
      }

      const tl = worldToCanvas(
        eq.position.x - eq.size.w * 0.5,
        eq.position.z - eq.size.d * 0.5,
        t,
      );
      const w = Math.max(2, eq.size.w * t.scale);
      const h = Math.max(2, eq.size.d * t.scale);

      if (eq.powerKw > 0) {
        ctx.fillStyle = 'rgba(245, 158, 11, 0.38)';
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
      } else if (eq.category === 'racking') {
        ctx.fillStyle = 'rgba(34, 197, 94, 0.28)';
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.65)';
      } else {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      }
      ctx.lineWidth = 0.8;
      ctx.fillRect(tl.x, tl.y, w, h);
      ctx.strokeRect(tl.x, tl.y, w, h);
    }

    // Floor-level walls
    ctx.lineCap = 'square';
    for (const seg of floorWalls) {
      const p1 = worldToCanvas(seg.x1, seg.z1, t);
      const p2 = worldToCanvas(seg.x2, seg.z2, t);
      if (seg.materialType === 'black_panel') {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.95)';
        ctx.lineWidth = Math.max(3.2, seg.thickness * t.scale + 1.4);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = Math.max(1.8, seg.thickness * t.scale);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      } else {
        ctx.strokeStyle = seg.isExterior
          ? 'rgba(226, 232, 240, 0.92)'
          : 'rgba(148, 163, 184, 0.78)';
        ctx.lineWidth = Math.max(
          seg.isExterior ? 1.8 : 1.1,
          seg.thickness * t.scale,
        );
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }

    // Russian room abbreviations / names
    ctx.font = '600 8.5px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const room of ROOMS) {
      if (room.id === 'exterior') continue;
      const lbl = SHORT_ROOM_LABELS[room.id];
      if (!lbl?.text) continue;
      const p = worldToCanvas(lbl.x, lbl.z, t);
      ctx.fillStyle =
        room.id === lastRoomId
          ? 'rgba(248, 250, 252, 0.98)'
          : 'rgba(203, 213, 225, 0.78)';
      ctx.fillText(lbl.text, p.x, p.y);
    }

    // Player FOV cone + directional arrow
    const playerPt = worldToCanvas(lastX, lastZ, t);
    // In world space, forward = (-sin(yaw), -cos(yaw)); canvas Y matches +Z
    const dirAngle = Math.atan2(-Math.cos(lastYaw), -Math.sin(lastYaw));
    const coneRadius = 26;
    const halfFov = (34 * Math.PI) / 180;

    const grad = ctx.createRadialGradient(
      playerPt.x,
      playerPt.y,
      2,
      playerPt.x,
      playerPt.y,
      coneRadius,
    );
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(playerPt.x, playerPt.y);
    ctx.arc(
      playerPt.x,
      playerPt.y,
      coneRadius,
      dirAngle - halfFov,
      dirAngle + halfFov,
    );
    ctx.closePath();
    ctx.fill();

    // Directional chevron
    ctx.save();
    ctx.translate(playerPt.x, playerPt.y);
    ctx.rotate(dirAngle);
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(6.5, 0);
    ctx.lineTo(-4.5, -4.2);
    ctx.lineTo(-2.4, 0);
    ctx.lineTo(-4.5, 4.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    needsRedraw = false;
  };

  const onCollapseClick = (): void => {
    isCollapsed = !isCollapsed;
    rootEl.classList.toggle('is-collapsed', isCollapsed);
    collapseBtn.textContent = isCollapsed ? '+' : '−';
    if (!isCollapsed) {
      needsRedraw = true;
      draw();
    }
  };

  const onCanvasClick = (e: MouseEvent): void => {
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const t = getTransform();
    const world = canvasToWorld(cx, cy, t);

    const clampedX = Math.max(WORLD_BOUNDS.x1 + 1, Math.min(WORLD_BOUNDS.x2 - 1, world.x));
    const clampedZ = Math.max(WORLD_BOUNDS.z1 + 1, Math.min(WORLD_BOUNDS.z2 - 1, world.z));

    if (onPointSelect) {
      onPointSelect(clampedX, clampedZ);
      return;
    }

    const room = getRoomAtPoint(clampedX, clampedZ);
    if (room && onRoomSelect) {
      onRoomSelect(room.id);
    }
  };

  const onCanvasMouseMove = (e: MouseEvent): void => {
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const t = getTransform();
    const world = canvasToWorld(cx, cy, t);
    const room = getRoomAtPoint(world.x, world.z);
    const nextHoverId = room ? room.id : null;

    if (nextHoverId !== hoverRoomId) {
      hoverRoomId = nextHoverId;
      needsRedraw = true;
    }

    if (room) {
      hoverLabelEl.hidden = false;
      hoverLabelEl.textContent = room.name;
    } else {
      hoverLabelEl.hidden = true;
    }
  };

  const onCanvasMouseLeave = (): void => {
    if (hoverRoomId !== null) {
      hoverRoomId = null;
      needsRedraw = true;
    }
    hoverLabelEl.hidden = true;
  };

  collapseBtn.addEventListener('click', onCollapseClick);
  canvas.addEventListener('click', onCanvasClick);
  canvas.addEventListener('mousemove', onCanvasMouseMove);
  canvas.addEventListener('mouseleave', onCanvasMouseLeave);

  draw();

  return {
    update(
      playerX: number,
      playerZ: number,
      playerYaw: number,
      currentRoomId: RoomId | null,
    ) {
      if (
        needsRedraw ||
        Math.abs(playerX - lastX) > 0.02 ||
        Math.abs(playerZ - lastZ) > 0.02 ||
        Math.abs(playerYaw - lastYaw) > 0.01 ||
        currentRoomId !== lastRoomId
      ) {
        lastX = playerX;
        lastZ = playerZ;
        lastYaw = playerYaw;
        lastRoomId = currentRoomId;
        draw();
      }
    },
    setVisible(visible: boolean) {
      rootEl.hidden = !visible;
      if (visible && !isCollapsed) {
        needsRedraw = true;
        draw();
      }
    },
    dispose() {
      collapseBtn.removeEventListener('click', onCollapseClick);
      canvas.removeEventListener('click', onCanvasClick);
      canvas.removeEventListener('mousemove', onCanvasMouseMove);
      canvas.removeEventListener('mouseleave', onCanvasMouseLeave);
      rootEl.remove();
    },
  };
}
