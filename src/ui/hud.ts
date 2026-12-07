import {
  ROOMS,
  SIMULTANEOUS_POWER_KW,
  TOTAL_MAX_POWER_KW,
  getRoomById,
} from '../data/floorplan';
import type {
  AppState,
  CameraMode,
  EquipmentCategory,
  EquipmentDef,
  HudController,
  RoomId,
} from '../types';

export interface HudCallbacks {
  onModeChange?: (mode: CameraMode) => void;
  onRoomSelect?: (roomId: RoomId) => void;
  onRoofToggle?: (visible: boolean) => void;
  onSpeedChange?: (mult: number) => void;
  onEquipmentFocus?: (eq: EquipmentDef) => void;
  onLabelsToggle?: (visible: boolean) => void;
  onDimensionsToggle?: (visible: boolean) => void;
  onMeasureToggle?: (active: boolean) => void;
  onResetView?: () => void;
  onShareLink?: () => string | void;
  onCloseEquipment?: () => void;
  onMobileInput?: (
    moveX: number,
    moveZ: number,
    lookDeltaX: number,
    lookDeltaY: number,
  ) => void;
  onWalkLockRequest?: () => void;
}

const CATEGORY_LABELS: Record<EquipmentCategory, string> = {
  oven: 'Термооборудование',
  hvac: 'Вентиляция',
  mixer: 'Смешивание',
  dissolver: 'Диссольвер',
  compressor: 'Пневмосистема',
  surface_prep: 'Подготовка поверхности',
  racking: 'Складская система',
  plumbing: 'Водоснабжение',
  electrical: 'Электроснабжение',
  utility: 'Технологическая зона',
};

const SPEED_STEPS = [0.6, 1, 1.6, 2.2];

function formatDim(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, '');
}

function formatPower(kw: number): string {
  return Number.isInteger(kw) ? String(kw) : kw.toFixed(1).replace('.', ',');
}

function copyTextWithFallback(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

export function createHud(
  container: HTMLElement,
  callbacks: HudCallbacks = {},
): HudController {
  const hudRoot = document.createElement('div');
  hudRoot.className = 'hud-root';

  let latestState: AppState = {
    mode: 'orbit',
    currentRoom: null,
    roofVisible: true,
    selectedEquipment: null,
    hoveredEquipment: null,
    totalMaxPowerKw: TOTAL_MAX_POWER_KW,
    simultaneousPowerKw: SIMULTANEOUS_POWER_KW,
    playerPos: { x: 7.25, y: 1.68, z: 5.2, yaw: 0 },
    speedMultiplier: 1,
    showHelp: false,
  };

  let roofVisible = true;
  let labelsVisible = true;
  let dimensionsVisible = false;
  let measureActive = false;
  let speedIndex = 1; // 1x
  let sidebarCollapsed = window.innerWidth <= 768;

  let displayedEquipment: EquipmentDef | null = null;
  let lastSyncedStateEqId: string | null = null;
  let lastRenderedMode: CameraMode | null = null;
  let lastRenderedRoomId: RoomId | null | undefined = undefined;
  let lastRenderedRoof: boolean | null = null;
  let lastRenderedHoverId: string | null = null;
  let lastRenderedSpeed: number | null = null;
  let lastRenderedPowerKey = '';
  let toastTimer: number | null = null;

  // =========================================================
  // TOP BAR
  // =========================================================
  const topbar = document.createElement('header');
  topbar.className = 'hud-topbar';

  const brandGroup = document.createElement('div');
  brandGroup.className = 'hud-brand-group';

  const sidebarToggleMobileBtn = document.createElement('button');
  sidebarToggleMobileBtn.type = 'button';
  sidebarToggleMobileBtn.className = 'hud-icon-btn hud-sidebar-mobile-btn';
  sidebarToggleMobileBtn.title = 'Список помещений';
  sidebarToggleMobileBtn.innerHTML = '☰';

  const titleBadge = document.createElement('div');
  titleBadge.className = 'hud-title-badge';
  titleBadge.innerHTML =
    '<span class="hud-title-dot"></span><span>3D-модель цеха</span>';

  const powerBadge = document.createElement('div');
  powerBadge.className = 'hud-power-badge';
  powerBadge.textContent = `${TOTAL_MAX_POWER_KW} кВт макс. · ${SIMULTANEOUS_POWER_KW} кВт с коэфф.`;

  brandGroup.append(sidebarToggleMobileBtn, titleBadge, powerBadge);

  // Mode segmented control
  const modeGroup = document.createElement('div');
  modeGroup.className = 'hud-mode-group';
  modeGroup.setAttribute('role', 'tablist');
  modeGroup.setAttribute('aria-label', 'Режим камеры');

  const modeDefs: Array<{ mode: CameraMode; label: string }> = [
    { mode: 'walk', label: 'Прогулка' },
    { mode: 'orbit', label: 'Обзор 3D' },
    { mode: 'plan', label: 'План 2D' },
  ];
  const modeButtons = new Map<CameraMode, HTMLButtonElement>();
  for (const def of modeDefs) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hud-seg-btn';
    btn.textContent = def.label;
    btn.dataset.mode = def.mode;
    btn.addEventListener('click', () => {
      callbacks.onModeChange?.(def.mode);
    });
    modeButtons.set(def.mode, btn);
    modeGroup.appendChild(btn);
  }

  // Quick toggles & actions
  const actionsGroup = document.createElement('div');
  actionsGroup.className = 'hud-actions-group';

  const makeToggleBtn = (label: string, initialActive: boolean): HTMLButtonElement => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hud-chip-btn';
    btn.textContent = label;
    btn.classList.toggle('is-active', initialActive);
    btn.setAttribute('aria-pressed', String(initialActive));
    return btn;
  };

  const roofBtn = makeToggleBtn('Крыша', roofVisible);
  roofBtn.addEventListener('click', () => {
    roofVisible = !roofVisible;
    roofBtn.classList.toggle('is-active', roofVisible);
    roofBtn.setAttribute('aria-pressed', String(roofVisible));
    callbacks.onRoofToggle?.(roofVisible);
  });

  const labelsBtn = makeToggleBtn('Подписи', labelsVisible);
  labelsBtn.addEventListener('click', () => {
    labelsVisible = !labelsVisible;
    labelsBtn.classList.toggle('is-active', labelsVisible);
    labelsBtn.setAttribute('aria-pressed', String(labelsVisible));
    callbacks.onLabelsToggle?.(labelsVisible);
  });

  const dimensionsBtn = makeToggleBtn('Размеры', dimensionsVisible);
  dimensionsBtn.addEventListener('click', () => {
    dimensionsVisible = !dimensionsVisible;
    dimensionsBtn.classList.toggle('is-active', dimensionsVisible);
    dimensionsBtn.setAttribute('aria-pressed', String(dimensionsVisible));
    callbacks.onDimensionsToggle?.(dimensionsVisible);
  });

  const measureBtn = makeToggleBtn('Линейка', measureActive);
  measureBtn.addEventListener('click', () => {
    measureActive = !measureActive;
    measureBtn.classList.toggle('is-active', measureActive);
    measureBtn.setAttribute('aria-pressed', String(measureActive));
    callbacks.onMeasureToggle?.(measureActive);
  });

  const speedBtn = document.createElement('button');
  speedBtn.type = 'button';
  speedBtn.className = 'hud-chip-btn hud-speed-btn';
  speedBtn.title = 'Скорость ходьбы';
  speedBtn.textContent = '1×';
  speedBtn.addEventListener('click', () => {
    speedIndex = (speedIndex + 1) % SPEED_STEPS.length;
    const mult = SPEED_STEPS[speedIndex];
    speedBtn.textContent = `${mult}×`;
    callbacks.onSpeedChange?.(mult);
  });

  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'hud-chip-btn';
  resetBtn.textContent = 'Сброс';
  resetBtn.title = 'Сбросить вид';
  resetBtn.addEventListener('click', () => {
    if (callbacks.onResetView) {
      callbacks.onResetView();
    } else {
      callbacks.onModeChange?.('orbit');
    }
  });

  const shareBtn = document.createElement('button');
  shareBtn.type = 'button';
  shareBtn.className = 'hud-chip-btn hud-share-btn';
  shareBtn.textContent = 'Поделиться';
  shareBtn.addEventListener('click', () => {
    const customUrl = callbacks.onShareLink?.();
    const pos = latestState.playerPos;
    const hash = `#mode=${latestState.mode}&x=${pos.x.toFixed(2)}&z=${pos.z.toFixed(2)}&yaw=${pos.yaw.toFixed(3)}`;
    const baseUrl = window.location.href.split('#')[0];
    const url = typeof customUrl === 'string' && customUrl.length > 0 ? customUrl : `${baseUrl}${hash}`;
    try {
      window.history.replaceState(null, '', hash);
    } catch {
      // ignore in sandboxed contexts
    }
    void copyTextWithFallback(url).then(() => {
      showToast('Ссылка скопирована — можно отправить коллеге!');
    });
  });

  actionsGroup.append(
    roofBtn,
    labelsBtn,
    dimensionsBtn,
    measureBtn,
    speedBtn,
    resetBtn,
    shareBtn,
  );

  topbar.append(brandGroup, modeGroup, actionsGroup);

  // =========================================================
  // ACTIVE ROOM BANNER (top-center below topbar)
  // =========================================================
  const roomBanner = document.createElement('div');
  roomBanner.className = 'hud-room-banner';

  const roomBannerName = document.createElement('span');
  roomBannerName.className = 'hud-room-banner-name';

  const roomBannerMeta = document.createElement('span');
  roomBannerMeta.className = 'hud-room-banner-meta';

  const walkLockBtn = document.createElement('button');
  walkLockBtn.type = 'button';
  walkLockBtn.className = 'hud-walklock-btn';
  walkLockBtn.textContent = 'Захват мыши';
  walkLockBtn.title = 'Двойной клик по сцене или нажмите для захвата курсора';
  walkLockBtn.hidden = true;
  walkLockBtn.addEventListener('click', () => {
    callbacks.onWalkLockRequest?.();
  });

  roomBanner.append(roomBannerName, roomBannerMeta, walkLockBtn);

  // =========================================================
  // LEFT COLLAPSIBLE SIDEBAR
  // =========================================================
  const interiorRooms = ROOMS.filter((r) => r.id !== 'exterior');
  const exteriorRoom = ROOMS.find((r) => r.id === 'exterior');

  const sidebar = document.createElement('aside');
  sidebar.className = 'hud-sidebar';
  if (sidebarCollapsed) {
    sidebar.classList.add('is-collapsed');
  }

  const sidebarHeader = document.createElement('div');
  sidebarHeader.className = 'hud-sidebar-header';

  const sidebarTitle = document.createElement('span');
  sidebarTitle.className = 'hud-sidebar-title';
  sidebarTitle.textContent = `Помещения (${interiorRooms.length})`;

  const sidebarCollapseBtn = document.createElement('button');
  sidebarCollapseBtn.type = 'button';
  sidebarCollapseBtn.className = 'hud-icon-btn';
  sidebarCollapseBtn.title = 'Свернуть панель';
  sidebarCollapseBtn.textContent = sidebarCollapsed ? '▶' : '◀';

  sidebarHeader.append(sidebarTitle, sidebarCollapseBtn);

  const roomList = document.createElement('div');
  roomList.className = 'hud-room-list';

  const roomButtons = new Map<RoomId, HTMLButtonElement>();

  const createRoomItem = (room: (typeof ROOMS)[number]): HTMLButtonElement => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hud-room-item';
    btn.dataset.roomId = room.id;

    const dot = document.createElement('span');
    dot.className = 'hud-room-dot';
    dot.style.backgroundColor = room.color ?? '#64748b';

    const textWrap = document.createElement('span');
    textWrap.className = 'hud-room-text';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'hud-room-name';
    nameSpan.textContent = room.name;

    const metaSpan = document.createElement('span');
    metaSpan.className = 'hud-room-meta';
    const areaTxt =
      room.id === 'exterior' ? 'Территория' : `${formatDim(room.areaM2)} м²`;
    metaSpan.textContent = areaTxt;

    textWrap.append(nameSpan, metaSpan);
    btn.append(dot, textWrap);

    if (room.powerKw > 0) {
      const kwBadge = document.createElement('span');
      kwBadge.className = 'hud-room-kw';
      kwBadge.textContent = `${formatPower(room.powerKw)} кВт`;
      btn.appendChild(kwBadge);
    }

    btn.addEventListener('click', () => {
      callbacks.onRoomSelect?.(room.id);
      if (window.innerWidth <= 768 && !sidebarCollapsed) {
        setSidebarCollapsed(true);
      }
    });

    roomButtons.set(room.id, btn);
    return btn;
  };

  for (const room of interiorRooms) {
    roomList.appendChild(createRoomItem(room));
  }

  if (exteriorRoom) {
    const divider = document.createElement('div');
    divider.className = 'hud-sidebar-divider';
    roomList.appendChild(divider);
    roomList.appendChild(createRoomItem(exteriorRoom));
  }

  sidebar.append(sidebarHeader, roomList);

  const sidebarExpandTab = document.createElement('button');
  sidebarExpandTab.type = 'button';
  sidebarExpandTab.className = 'hud-sidebar-expand-tab';
  sidebarExpandTab.textContent = 'Помещения ▶';
  sidebarExpandTab.hidden = !sidebarCollapsed;

  function setSidebarCollapsed(collapsed: boolean): void {
    sidebarCollapsed = collapsed;
    sidebar.classList.toggle('is-collapsed', collapsed);
    sidebarCollapseBtn.textContent = collapsed ? '▶' : '◀';
    sidebarExpandTab.hidden = !collapsed;
  }

  sidebarCollapseBtn.addEventListener('click', () => {
    setSidebarCollapsed(!sidebarCollapsed);
  });
  sidebarToggleMobileBtn.addEventListener('click', () => {
    setSidebarCollapsed(!sidebarCollapsed);
  });
  sidebarExpandTab.addEventListener('click', () => {
    setSidebarCollapsed(false);
  });

  // =========================================================
  // EQUIPMENT INSPECTOR CARD
  // =========================================================
  const inspectorCard = document.createElement('section');
  inspectorCard.className = 'hud-inspector';
  inspectorCard.hidden = true;
  inspectorCard.setAttribute('aria-label', 'Характеристики оборудования');

  const inspectorHead = document.createElement('div');
  inspectorHead.className = 'hud-inspector-head';

  const inspectorCategory = document.createElement('span');
  inspectorCategory.className = 'hud-inspector-category';

  const inspectorCloseBtn = document.createElement('button');
  inspectorCloseBtn.type = 'button';
  inspectorCloseBtn.className = 'hud-icon-btn hud-inspector-close';
  inspectorCloseBtn.textContent = '×';
  inspectorCloseBtn.title = 'Закрыть карточку';

  inspectorHead.append(inspectorCategory, inspectorCloseBtn);

  const inspectorName = document.createElement('h3');
  inspectorName.className = 'hud-inspector-title';

  const inspectorBadges = document.createElement('div');
  inspectorBadges.className = 'hud-inspector-badges';

  const inspectorPowerBadge = document.createElement('span');
  inspectorPowerBadge.className = 'hud-inspector-badge is-power';

  const inspectorRoomBadge = document.createElement('span');
  inspectorRoomBadge.className = 'hud-inspector-badge';

  inspectorBadges.append(inspectorPowerBadge, inspectorRoomBadge);

  const inspectorSize = document.createElement('div');
  inspectorSize.className = 'hud-inspector-size';

  const inspectorDesc = document.createElement('p');
  inspectorDesc.className = 'hud-inspector-desc';

  const inspectorFooter = document.createElement('div');
  inspectorFooter.className = 'hud-inspector-footer';

  const inspectorFocusBtn = document.createElement('button');
  inspectorFocusBtn.type = 'button';
  inspectorFocusBtn.className = 'hud-primary-btn';
  inspectorFocusBtn.textContent = 'Подлететь';

  inspectorFooter.appendChild(inspectorFocusBtn);
  inspectorCard.append(
    inspectorHead,
    inspectorName,
    inspectorBadges,
    inspectorSize,
    inspectorDesc,
    inspectorFooter,
  );

  function renderEquipmentCard(eq: EquipmentDef | null): void {
    displayedEquipment = eq;
    if (!eq) {
      inspectorCard.hidden = true;
      return;
    }

    inspectorCategory.textContent = CATEGORY_LABELS[eq.category] ?? 'Оборудование';
    inspectorName.textContent = eq.name;

    if (eq.powerKw > 0) {
      inspectorPowerBadge.textContent = `⚡ ${formatPower(eq.powerKw)} кВт`;
      inspectorPowerBadge.classList.add('is-power');
    } else {
      inspectorPowerBadge.textContent = 'Без силовой нагрузки';
      inspectorPowerBadge.classList.remove('is-power');
    }

    const room = getRoomById(eq.roomId);
    inspectorRoomBadge.textContent = room ? room.name : eq.roomId;

    inspectorSize.textContent = `Габариты: ${formatDim(eq.size.w)} × ${formatDim(eq.size.d)} × ${formatDim(eq.size.h)} м`;
    inspectorDesc.textContent = eq.description;
    inspectorCard.hidden = false;
  }

  inspectorCloseBtn.addEventListener('click', () => {
    renderEquipmentCard(null);
    callbacks.onCloseEquipment?.();
  });

  inspectorFocusBtn.addEventListener('click', () => {
    if (displayedEquipment) {
      callbacks.onEquipmentFocus?.(displayedEquipment);
    }
  });

  // =========================================================
  // HOVER TOOLTIP + TOAST
  // =========================================================
  const hoverTooltip = document.createElement('div');
  hoverTooltip.className = 'hud-hover-tooltip';
  hoverTooltip.hidden = true;

  const toastEl = document.createElement('div');
  toastEl.className = 'hud-toast';
  toastEl.hidden = true;

  function showToast(message: string): void {
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastEl.classList.add('is-visible');
    if (toastTimer !== null) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastTimer = window.setTimeout(() => {
        toastEl.hidden = true;
      }, 220);
    }, 2800);
  }

  // =========================================================
  // BOTTOM-LEFT CONTROLS HINT
  // =========================================================
  const hintWrap = document.createElement('div');
  hintWrap.className = 'hud-hint-wrap';

  const hintBar = document.createElement('div');
  hintBar.className = 'hud-hint';

  const hintText = document.createElement('span');
  hintText.className = 'hud-hint-text';
  hintText.textContent =
    'WASD / Стрелки — ходьба · Зажмите мышь — осмотр · Клик по станку — характеристики · Колесо — зум';

  const hintCloseBtn = document.createElement('button');
  hintCloseBtn.type = 'button';
  hintCloseBtn.className = 'hud-icon-btn hud-hint-close';
  hintCloseBtn.textContent = '×';
  hintCloseBtn.title = 'Скрыть подсказку';

  hintBar.append(hintText, hintCloseBtn);

  const hintRestoreBtn = document.createElement('button');
  hintRestoreBtn.type = 'button';
  hintRestoreBtn.className = 'hud-hint-restore';
  hintRestoreBtn.textContent = '?';
  hintRestoreBtn.title = 'Показать подсказку управления';
  hintRestoreBtn.hidden = true;

  hintCloseBtn.addEventListener('click', () => {
    hintBar.hidden = true;
    hintRestoreBtn.hidden = false;
  });
  hintRestoreBtn.addEventListener('click', () => {
    hintBar.hidden = false;
    hintRestoreBtn.hidden = true;
  });

  hintWrap.append(hintBar, hintRestoreBtn);

  // =========================================================
  // TOUCH VIRTUAL JOYSTICK (for touch devices in Walk mode)
  // =========================================================
  const isTouchDevice =
    window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;

  const joystickContainer = document.createElement('div');
  joystickContainer.className = 'hud-joystick';
  joystickContainer.hidden = true;

  const joystickKnob = document.createElement('div');
  joystickKnob.className = 'hud-joystick-knob';
  joystickContainer.appendChild(joystickKnob);

  let joyPointerId: number | null = null;
  const maxJoyRadius = 38;

  const updateJoystick = (clientX: number, clientY: number): void => {
    const rect = joystickContainer.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxJoyRadius) {
      dx = (dx / dist) * maxJoyRadius;
      dy = (dy / dist) * maxJoyRadius;
    }
    joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    const moveX = dx / maxJoyRadius;
    const moveZ = -dy / maxJoyRadius; // up on pad => forward (+1)
    callbacks.onMobileInput?.(moveX, moveZ, 0, 0);
  };

  const resetJoystick = (): void => {
    joyPointerId = null;
    joystickKnob.style.transform = 'translate(0px, 0px)';
    callbacks.onMobileInput?.(0, 0, 0, 0);
  };

  const onJoyDown = (e: PointerEvent): void => {
    e.stopPropagation();
    joyPointerId = e.pointerId;
    joystickContainer.setPointerCapture?.(e.pointerId);
    updateJoystick(e.clientX, e.clientY);
  };
  const onJoyMove = (e: PointerEvent): void => {
    if (e.pointerId !== joyPointerId) return;
    e.stopPropagation();
    updateJoystick(e.clientX, e.clientY);
  };
  const onJoyUp = (e: PointerEvent): void => {
    if (e.pointerId !== joyPointerId) return;
    e.stopPropagation();
    resetJoystick();
  };

  joystickContainer.addEventListener('pointerdown', onJoyDown);
  joystickContainer.addEventListener('pointermove', onJoyMove);
  joystickContainer.addEventListener('pointerup', onJoyUp);
  joystickContainer.addEventListener('pointercancel', onJoyUp);

  const topStack = document.createElement('div');
  topStack.className = 'hud-top-stack';
  topStack.append(topbar, roomBanner);

  let topbarObserver: ResizeObserver | null = null;
  const syncTopOffset = (): void => {
    const rect = topbar.getBoundingClientRect();
    const offset = Math.max(66, Math.round(rect.bottom + 8));
    hudRoot.style.setProperty('--hud-top-offset', `${offset}px`);
  };
  if (typeof ResizeObserver !== 'undefined') {
    topbarObserver = new ResizeObserver(syncTopOffset);
    topbarObserver.observe(topbar);
  }

  hudRoot.append(
    topStack,
    sidebar,
    sidebarExpandTab,
    inspectorCard,
    hoverTooltip,
    toastEl,
    hintWrap,
    joystickContainer,
  );
  container.appendChild(hudRoot);
  syncTopOffset();

  return {
    update(state: AppState) {
      latestState = state;

      // Sync mode buttons
      if (state.mode !== lastRenderedMode) {
        lastRenderedMode = state.mode;
        for (const [m, btn] of modeButtons) {
          btn.classList.toggle('is-active', m === state.mode);
        }
        walkLockBtn.hidden = state.mode !== 'walk';
        joystickContainer.hidden = !(isTouchDevice && state.mode === 'walk');
        if (state.mode !== 'walk' && joyPointerId !== null) {
          resetJoystick();
        }
      }

      // Sync roof toggle
      if (state.roofVisible !== lastRenderedRoof) {
        lastRenderedRoof = state.roofVisible;
        roofVisible = state.roofVisible;
        roofBtn.classList.toggle('is-active', roofVisible);
        roofBtn.setAttribute('aria-pressed', String(roofVisible));
      }

      // Sync power totals
      const powerKey = `${state.totalMaxPowerKw}/${state.simultaneousPowerKw}`;
      if (powerKey !== lastRenderedPowerKey) {
        lastRenderedPowerKey = powerKey;
        powerBadge.textContent = `${state.totalMaxPowerKw} кВт макс. · ${state.simultaneousPowerKw} кВт с коэфф.`;
      }

      // Sync speed indicator
      if (state.speedMultiplier !== lastRenderedSpeed) {
        lastRenderedSpeed = state.speedMultiplier;
        speedBtn.textContent = `${formatDim(state.speedMultiplier)}×`;
      }

      // Sync current room highlight & banner
      const nextRoomId = state.currentRoom?.id ?? null;
      if (nextRoomId !== lastRenderedRoomId) {
        lastRenderedRoomId = nextRoomId;
        for (const [id, btn] of roomButtons) {
          btn.classList.toggle('is-active', id === nextRoomId);
        }
        if (state.currentRoom) {
          roomBanner.hidden = false;
          roomBannerName.textContent = state.currentRoom.name;
          const parts: string[] = [];
          if (state.currentRoom.id !== 'exterior') {
            parts.push(`${formatDim(state.currentRoom.areaM2)} м²`);
          }
          if (state.currentRoom.powerKw > 0) {
            parts.push(`${formatPower(state.currentRoom.powerKw)} кВт`);
          }
          roomBannerMeta.textContent = parts.join(' · ');
        } else {
          roomBanner.hidden = true;
        }
      }

      // Sync selected equipment if changed in AppState
      const nextSelectedId = state.selectedEquipment?.id ?? null;
      if (nextSelectedId !== lastSyncedStateEqId) {
        lastSyncedStateEqId = nextSelectedId;
        renderEquipmentCard(state.selectedEquipment);
      }

      // Sync hover tooltip
      const nextHoverId = state.hoveredEquipment?.id ?? null;
      if (nextHoverId !== lastRenderedHoverId) {
        lastRenderedHoverId = nextHoverId;
        if (
          state.hoveredEquipment &&
          state.hoveredEquipment.id !== displayedEquipment?.id
        ) {
          const pw =
            state.hoveredEquipment.powerKw > 0
              ? ` · ${formatPower(state.hoveredEquipment.powerKw)} кВт`
              : '';
          hoverTooltip.textContent = `${state.hoveredEquipment.name}${pw}`;
          hoverTooltip.hidden = false;
        } else {
          hoverTooltip.hidden = true;
        }
      }
    },

    showEquipmentInfo(eq: EquipmentDef | null) {
      renderEquipmentCard(eq);
    },

    setRoofToggleState(visible: boolean) {
      roofVisible = visible;
      lastRenderedRoof = visible;
      roofBtn.classList.toggle('is-active', visible);
      roofBtn.setAttribute('aria-pressed', String(visible));
    },

    dispose() {
      topbarObserver?.disconnect();
      if (toastTimer !== null) {
        window.clearTimeout(toastTimer);
      }
      joystickContainer.removeEventListener('pointerdown', onJoyDown);
      joystickContainer.removeEventListener('pointermove', onJoyMove);
      joystickContainer.removeEventListener('pointerup', onJoyUp);
      joystickContainer.removeEventListener('pointercancel', onJoyUp);
      hudRoot.remove();
    },
  };
}
