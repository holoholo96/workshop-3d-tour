import type {
  AABBCollider,
  EquipmentDef,
  Rect2D,
  RoomDef,
  RoomId,
  WallDef,
  WallSegment,
} from '../types';

export const TOTAL_MAX_POWER_KW = 191;
export const SIMULTANEOUS_POWER_KW = 140;

export const WALL_HEIGHT_STANDARD = 4.5;
export const WALL_HEIGHT_COMPRESSOR = 4.0;
export const EXTERIOR_WALL_THICKNESS = 0.25;
export const INTERIOR_WALL_THICKNESS = 0.15;

export const WINDOW_SILL_Y = 1.5;
export const WINDOW_HEIGHT = 1.2;
export const WINDOW_HEAD_Y = WINDOW_SILL_Y + WINDOW_HEIGHT;

export const INTERIOR_WINDOW_SILL_Y = 1.1;
export const INTERIOR_WINDOW_HEIGHT = 1.2;

export const DOOR_HEIGHT_STANDARD = 2.15;
export const DOOR_HEIGHT_DOUBLE = 2.45;
export const GATE_HEIGHT_LOADING = 3.2;

export const WORLD_BOUNDS: Rect2D = {
  x1: -26,
  z1: -6,
  x2: 24,
  z2: 40,
};

export const ROOMS: RoomDef[] = [
  {
    id: 'paint',
    name: 'Малярный участок',
    bounds: { x1: 0.0, z1: 0.0, x2: 14.5, z2: 7.0 },
    areaM2: 101.5,
    powerKw: 73,
    spawnPoint: { x: 7.25, z: 5.2, yaw: 0 },
    orbitTarget: { x: 7.25, y: 1.5, z: 3.0 },
    floorType: 'epoxy',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description:
      'Участок порошковой окраски: две печи полимеризации по 24 кВт, камера напыления с монорельсом и приточно-вытяжная вентиляция 25 кВт.',
    color: '#ef4444',
  },
  {
    id: 'office',
    name: 'Кабинет',
    bounds: { x1: 14.5, z1: 0.0, x2: 18.0, z2: 7.0 },
    areaM2: 24.5,
    powerKw: 0,
    spawnPoint: { x: 16.25, z: 4.5, yaw: 0 },
    orbitTarget: { x: 16.25, y: 1.2, z: 3.5 },
    floorType: 'tile',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description: 'Административно-инженерный кабинет технолога и мастера участка.',
    color: '#3b82f6',
  },
  {
    id: 'receiving',
    name: 'Приемка деталей и коридор',
    bounds: { x1: 0.0, z1: 7.0, x2: 18.0, z2: 15.0 },
    subRects: [
      { x1: 0.0, z1: 7.0, x2: 8.0, z2: 15.0 },
      { x1: 8.0, z1: 12.0, x2: 18.0, z2: 15.0 },
    ],
    areaM2: 94.0,
    powerKw: 0,
    spawnPoint: { x: 6.2, z: 13.4, yaw: Math.PI / 2 },
    orbitTarget: { x: 5.5, y: 1.2, z: 11.0 },
    floorType: 'concrete',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description:
      'Зона приемки заготовок с погрузочными воротами 3600 мм, боковым входом 1400 мм и распределительным коридором.',
    color: '#64748b',
  },
  {
    id: 'sandblast',
    name: 'Пескоструйная камера',
    bounds: { x1: 8.0, z1: 7.0, x2: 13.0, z2: 12.0 },
    areaM2: 25.0,
    powerKw: 2.2,
    spawnPoint: { x: 10.5, z: 10.9, yaw: 0 },
    orbitTarget: { x: 10.5, y: 1.4, z: 9.2 },
    floorType: 'concrete',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description: 'Абразивоструйная очистка металлических деталей перед нанесением покрытий.',
    color: '#f59e0b',
  },
  {
    id: 'phosphating',
    name: 'Линия фосфатирования',
    bounds: { x1: 13.0, z1: 7.0, x2: 18.0, z2: 12.0 },
    areaM2: 25.0,
    powerKw: 6,
    spawnPoint: { x: 15.5, z: 10.9, yaw: 0 },
    orbitTarget: { x: 15.5, y: 1.3, z: 9.2 },
    floorType: 'epoxy',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description: 'Химическая подготовка поверхности и фосфатирование (6 кВт).',
    color: '#10b981',
  },
  {
    id: 'toilet',
    name: 'Туалет',
    bounds: { x1: 0.0, z1: 15.0, x2: 2.6, z2: 16.8 },
    areaM2: 4.7,
    powerKw: 0,
    spawnPoint: { x: 0.65, z: 15.75, yaw: Math.PI },
    orbitTarget: { x: 1.3, y: 1.1, z: 15.9 },
    floorType: 'tile',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description:
      'Две отдельные туалетные кабинки с умывальниками и отдельными входами 900 мм со стороны коридора.',
    color: '#0ea5e9',
  },
  {
    id: 'locker',
    name: 'Душ и раздевалка',
    bounds: { x1: 0.0, z1: 15.0, x2: 4.3, z2: 19.5 },
    subRects: [
      { x1: 2.6, z1: 15.0, x2: 4.3, z2: 19.5 },
      { x1: 0.0, z1: 16.8, x2: 2.6, z2: 19.5 },
    ],
    areaM2: 14.7,
    powerKw: 0,
    spawnPoint: { x: 3.45, z: 17.25, yaw: Math.PI },
    orbitTarget: { x: 2.2, y: 1.2, z: 18.0 },
    floorType: 'tile',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description:
      'Объединенная душевая и раздевалка со сквозным проходом 900 мм между коридором и цехом диссольверов.',
    color: '#6366f1',
  },
  {
    id: 'warehouse',
    name: 'Склад',
    bounds: { x1: 4.3, z1: 15.0, x2: 13.0, z2: 19.5 },
    areaM2: 39.2,
    powerKw: 0,
    spawnPoint: { x: 6.0, z: 17.25, yaw: -Math.PI / 2 },
    orbitTarget: { x: 8.65, y: 1.4, z: 17.25 },
    floorType: 'concrete',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description:
      'Сквозной склад комплектующих и тары с двумя проемами 2100 мм (в коридор и в цех диссольверов).',
    color: '#8b5cf6',
  },
  {
    id: 'video',
    name: 'Съемка Видео',
    bounds: { x1: 13.0, z1: 15.0, x2: 18.0, z2: 19.5 },
    areaM2: 22.5,
    powerKw: 0,
    spawnPoint: { x: 14.5, z: 17.25, yaw: -Math.PI / 2 },
    orbitTarget: { x: 15.5, y: 1.3, z: 17.25 },
    floorType: 'epoxy',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description: 'Студия фото- и видеосъемки готовых изделий и образцов покрытий.',
    color: '#ec4899',
  },
  {
    id: 'mixing',
    name: 'Цех диссольверов и миксера',
    bounds: { x1: 0.0, z1: 19.5, x2: 18.0, z2: 30.0 },
    subRects: [
      { x1: 0.0, z1: 19.5, x2: 13.0, z2: 30.0 },
      { x1: 13.0, z1: 22.0, x2: 18.0, z2: 27.0 },
    ],
    areaM2: 161.5,
    powerKw: 70.5,
    spawnPoint: { x: 6.0, z: 24.0, yaw: Math.PI },
    orbitTarget: { x: 6.5, y: 1.5, z: 25.0 },
    floorType: 'epoxy',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description:
      'Основной производственный цех смешивания: планетарный миксер 20 кВт, три диссольвера (15 / 7,5 / 3 кВт), раковина и вентиляция 25 кВт.',
    color: '#f97316',
  },
  {
    id: 'consumables',
    name: 'Хранение расходных материалов',
    bounds: { x1: 13.0, z1: 19.5, x2: 18.0, z2: 22.0 },
    areaM2: 12.5,
    powerKw: 0,
    spawnPoint: { x: 14.3, z: 20.8, yaw: -Math.PI / 2 },
    orbitTarget: { x: 15.5, y: 1.2, z: 20.75 },
    floorType: 'concrete',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description: 'Кладовая расходных материалов и пигментов рядом с миксерной зоной.',
    color: '#eab308',
  },
  {
    id: 'otk',
    name: 'Оперативный ОТК',
    bounds: { x1: 13.0, z1: 27.0, x2: 18.0, z2: 30.0 },
    areaM2: 15.0,
    powerKw: 0,
    spawnPoint: { x: 15.5, z: 28.5, yaw: 0 },
    orbitTarget: { x: 15.5, y: 1.2, z: 28.5 },
    floorType: 'tile',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description: 'Лаборатория оперативного контроля качества со смотровым окном в цех диссольверов.',
    color: '#14b8a6',
  },
  {
    id: 'compressor',
    name: 'Компрессорная',
    bounds: { x1: 12.5, z1: 30.0, x2: 18.0, z2: 34.0 },
    areaM2: 22.0,
    powerKw: 31,
    spawnPoint: { x: 14.1, z: 32.0, yaw: -Math.PI / 2 },
    orbitTarget: { x: 16.0, y: 1.3, z: 32.0 },
    floorType: 'concrete',
    ceilingHeight: WALL_HEIGHT_COMPRESSOR,
    description: 'Отдельная пристройка пневмоснабжения: винтовой компрессор 30 кВт, осушитель 1 кВт и вертикальный ресивер.',
    color: '#84cc16',
  },
  {
    id: 'packaging',
    name: 'Фасовочный участок',
    bounds: { x1: -9.0, z1: 19.5, x2: 0.0, z2: 27.0 },
    areaM2: 67.5,
    powerKw: 0,
    spawnPoint: { x: -4.5, z: 23.25, yaw: Math.PI / 2 },
    orbitTarget: { x: -4.5, y: 1.3, z: 23.25 },
    floorType: 'epoxy',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description: 'Участок розлива и фасовки продукции с проемами 2100 мм к цеху и складу.',
    color: '#a855f7',
  },
  {
    id: 'racking',
    name: 'Зона приемки и стеллажное хранение',
    bounds: { x1: -18.0, z1: 19.5, x2: -9.0, z2: 27.0 },
    areaM2: 67.5,
    powerKw: 0,
    spawnPoint: { x: -13.5, z: 23.25, yaw: Math.PI / 2 },
    orbitTarget: { x: -13.5, y: 1.6, z: 23.25 },
    floorType: 'concrete',
    ceilingHeight: WALL_HEIGHT_STANDARD,
    description:
      'Западный складской терминал с двумя рядами паллетных стеллажей и отгрузочными воротами 3600 мм.',
    color: '#22c55e',
  },
  {
    id: 'exterior',
    name: 'Улица / Септик',
    bounds: WORLD_BOUNDS,
    areaM2: 1450,
    powerKw: 0,
    spawnPoint: { x: -5.5, z: 11.0, yaw: -Math.PI / 3 },
    orbitTarget: { x: 2.0, y: 2.0, z: 16.0 },
    floorType: 'asphalt',
    ceilingHeight: 0,
    description: 'Прилегающая территория, подъездные пути к воротам 3600 мм и наружный септик Ø2,6 м.',
    color: '#475569',
  },
];

export const WALLS: WallDef[] = [
  // =========================================================
  // HORIZONTAL WALLS (West -> East, constant Z)
  // =========================================================
  {
    id: 'wall-north-ext',
    x1: 0.0,
    z1: 0.0,
    x2: 18.0,
    z2: 0.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'panel',
    openings: [
      {
        id: 'paint-north-door',
        type: 'door',
        offsetAlongWall: 13.0,
        width: 1.05,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'out',
        label: 'Дверь 1050 (малярный участок)',
      },
      {
        id: 'office-north-window',
        type: 'window',
        offsetAlongWall: 15.4,
        width: 1.9,
        sillY: WINDOW_SILL_Y,
        height: WINDOW_HEIGHT,
        label: 'Окно (кабинет)',
      },
    ],
  },
  {
    id: 'wall-z7-paint-south',
    x1: 0.0,
    z1: 7.0,
    x2: 18.0,
    z2: 7.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [
      {
        id: 'paint-south-opening',
        type: 'double_door',
        offsetAlongWall: 4.65,
        width: 2.1,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'none',
        label: 'Проем 2100',
      },
    ],
  },
  {
    id: 'wall-z12-chambers-south',
    x1: 8.0,
    z1: 12.0,
    x2: 18.0,
    z2: 12.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [
      {
        id: 'sandblast-south-door',
        type: 'double_door',
        offsetAlongWall: 1.45, // X = 9.45..11.55
        width: 2.1,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'out',
        label: 'Ворота 2100 (пескоструйная)',
      },
      {
        id: 'phosphating-south-door',
        type: 'double_door',
        offsetAlongWall: 6.45, // X = 14.45..16.55
        width: 2.1,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'out',
        label: 'Ворота 2100 (фосфатирование)',
      },
    ],
  },
  {
    id: 'wall-z15-corridor-south',
    x1: 0.0,
    z1: 15.0,
    x2: 18.0,
    z2: 15.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [
      {
        id: 'toilet-stall1-door',
        type: 'door',
        offsetAlongWall: 0.15,
        width: 0.9,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'in',
        label: 'Дверь 900 (туалет 1)',
      },
      {
        id: 'toilet-stall2-door',
        type: 'door',
        offsetAlongWall: 1.35,
        width: 0.9,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'in',
        label: 'Дверь 900 (туалет 2)',
      },
      {
        id: 'locker-north-door',
        type: 'door',
        offsetAlongWall: 3.05,
        width: 0.9,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'in',
        label: 'Дверь 900 (душ и раздевалка)',
      },
      {
        id: 'warehouse-north-door',
        type: 'double_door',
        offsetAlongWall: 4.95,
        width: 2.1,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'none',
        label: 'Проем 2100 (склад север)',
      },
      {
        id: 'video-north-door',
        type: 'door',
        offsetAlongWall: 13.5,
        width: 1.05,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'in',
        label: 'Дверь 1050 (съемка видео)',
      },
    ],
  },
  {
    id: 'wall-z168-toilet-south',
    x1: 0.0,
    z1: 16.8,
    x2: 2.6,
    z2: 16.8,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-z195-wing-north',
    x1: -18.0,
    z1: 19.5,
    x2: 0.0,
    z2: 19.5,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'panel',
    openings: [
      {
        id: 'packaging-north-window',
        type: 'window',
        offsetAlongWall: 10.8, // X = -7.2..-1.8
        width: 5.4,
        sillY: WINDOW_SILL_Y,
        height: WINDOW_HEIGHT,
        label: 'Окно (фасовочный участок)',
      },
    ],
  },
  {
    id: 'wall-z195-main-mid',
    x1: 0.0,
    z1: 19.5,
    x2: 18.0,
    z2: 19.5,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [
      {
        id: 'locker-south-door',
        type: 'door',
        offsetAlongWall: 3.05,
        width: 0.9,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'out',
        label: 'Дверь 900 (выход в цех)',
      },
      {
        id: 'warehouse-south-door',
        type: 'double_door',
        offsetAlongWall: 4.95,
        width: 2.1,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'none',
        label: 'Проем 2100 (склад юг)',
      },
    ],
  },
  {
    id: 'wall-z22-consumables-south',
    x1: 13.0,
    z1: 22.0,
    x2: 18.0,
    z2: 22.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [
      {
        id: 'consumables-south-door',
        type: 'door',
        offsetAlongWall: 0.5, // X = 13.5..14.55
        width: 1.05,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'in',
        label: 'Дверь 1050 (расходные материалы)',
      },
    ],
  },
  {
    id: 'wall-z27-wing-south-branding',
    x1: -18.0,
    z1: 27.0,
    x2: -9.0,
    z2: 27.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'black_panel',
    openings: [],
  },
  {
    id: 'wall-z27-wing-south-packaging',
    x1: -9.0,
    z1: 27.0,
    x2: 0.0,
    z2: 27.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'panel',
    openings: [
      {
        id: 'packaging-south-window',
        type: 'window',
        offsetAlongWall: 1.8, // X = -7.2..-1.8
        width: 5.4,
        sillY: WINDOW_SILL_Y,
        height: WINDOW_HEIGHT,
        label: 'Окно (фасовочный участок)',
      },
    ],
  },
  {
    id: 'wall-z27-otk-north',
    x1: 13.0,
    z1: 27.0,
    x2: 18.0,
    z2: 27.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'glass_partition',
    openings: [
      {
        id: 'otk-north-door',
        type: 'door',
        offsetAlongWall: 0.5, // X = 13.5..14.55
        width: 1.05,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'in',
        label: 'Дверь 1050 (ОТК)',
      },
      {
        id: 'otk-obs-window',
        type: 'interior_window',
        offsetAlongWall: 2.0, // X = 15.0..17.4
        width: 2.4,
        sillY: INTERIOR_WINDOW_SILL_Y,
        height: INTERIOR_WINDOW_HEIGHT,
        label: 'Смотровое окно ОТК',
      },
    ],
  },
  {
    id: 'wall-z30-main-south-west',
    x1: 0.0,
    z1: 30.0,
    x2: 12.5,
    z2: 30.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'panel',
    openings: [
      {
        id: 'mixing-south-window',
        type: 'window',
        offsetAlongWall: 5.8,
        width: 3.6,
        sillY: WINDOW_SILL_Y,
        height: WINDOW_HEIGHT,
        label: 'Окно (цех диссольверов)',
      },
      {
        id: 'mixing-south-door',
        type: 'door',
        offsetAlongWall: 10.8,
        width: 1.05,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'out',
        label: 'Дверь 1050 (южный выход)',
      },
    ],
  },
  {
    id: 'wall-z30-main-south-comp',
    x1: 12.5,
    z1: 30.0,
    x2: 18.0,
    z2: 30.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'concrete',
    openings: [],
  },
  {
    id: 'wall-z34-comp-south',
    x1: 12.5,
    z1: 34.0,
    x2: 18.0,
    z2: 34.0,
    height: WALL_HEIGHT_COMPRESSOR,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'concrete',
    openings: [],
  },

  // =========================================================
  // VERTICAL WALLS (North -> South, constant X)
  // =========================================================
  {
    id: 'wall-x-18-wing-west',
    x1: -18.0,
    z1: 19.5,
    x2: -18.0,
    z2: 27.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'panel',
    openings: [
      {
        id: 'racking-west-gate',
        type: 'gate',
        offsetAlongWall: 1.95, // Z = 21.45..25.05
        width: 3.6,
        sillY: 0,
        height: GATE_HEIGHT_LOADING,
        swingDir: 'none',
        label: 'Ворота 3600 (зона приемки)',
      },
    ],
  },
  {
    id: 'wall-x-9-wing-mid',
    x1: -9.0,
    z1: 19.5,
    x2: -9.0,
    z2: 27.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [
      {
        id: 'wing-mid-opening',
        type: 'double_door',
        offsetAlongWall: 2.75, // Z = 22.25..24.35
        width: 2.1,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'none',
        label: 'Проем 2100',
      },
    ],
  },
  {
    id: 'wall-x0-west-north',
    x1: 0.0,
    z1: 0.0,
    x2: 0.0,
    z2: 19.5,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'panel',
    openings: [
      {
        id: 'paint-west-window',
        type: 'window',
        offsetAlongWall: 1.0,
        width: 4.8,
        sillY: WINDOW_SILL_Y,
        height: WINDOW_HEIGHT,
        label: 'Окно (малярный участок)',
      },
      {
        id: 'receiving-west-gate',
        type: 'gate',
        offsetAlongWall: 8.2,
        width: 3.6,
        sillY: 0,
        height: GATE_HEIGHT_LOADING,
        swingDir: 'none',
        label: 'Ворота 3600 (приемка деталей)',
      },
      {
        id: 'receiving-west-door',
        type: 'double_door',
        offsetAlongWall: 12.8,
        width: 1.4,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'out',
        label: 'Дверь 1400',
      },
    ],
  },
  {
    id: 'wall-x0-wing-join',
    x1: 0.0,
    z1: 19.5,
    x2: 0.0,
    z2: 27.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'concrete',
    openings: [
      {
        id: 'packaging-east-opening',
        type: 'double_door',
        offsetAlongWall: 2.75, // Z = 22.25..24.35
        width: 2.1,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'none',
        label: 'Проем 2100 (фасовка - цех)',
      },
    ],
  },
  {
    id: 'wall-x0-west-south',
    x1: 0.0,
    z1: 27.0,
    x2: 0.0,
    z2: 30.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'panel',
    openings: [],
  },
  {
    id: 'wall-x13-toilet-divider',
    x1: 1.3,
    z1: 15.0,
    x2: 1.3,
    z2: 16.8,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-x26-toilet-east',
    x1: 2.6,
    z1: 15.0,
    x2: 2.6,
    z2: 16.8,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-x43-locker-east',
    x1: 4.3,
    z1: 15.0,
    x2: 4.3,
    z2: 19.5,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-x8-sandblast-west',
    x1: 8.0,
    z1: 7.0,
    x2: 8.0,
    z2: 12.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-x125-comp-west',
    x1: 12.5,
    z1: 30.0,
    x2: 12.5,
    z2: 34.0,
    height: WALL_HEIGHT_COMPRESSOR,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'concrete',
    openings: [
      {
        id: 'compressor-west-door',
        type: 'double_door',
        offsetAlongWall: 1.0, // Z = 31.0..33.1
        width: 2.1,
        sillY: 0,
        height: DOOR_HEIGHT_DOUBLE,
        swingDir: 'out',
        label: 'Ворота 2100 (компрессорная)',
      },
    ],
  },
  {
    id: 'wall-x13-chambers-mid',
    x1: 13.0,
    z1: 7.0,
    x2: 13.0,
    z2: 12.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-x13-warehouse-east',
    x1: 13.0,
    z1: 15.0,
    x2: 13.0,
    z2: 19.5,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-x13-consumables-west',
    x1: 13.0,
    z1: 19.5,
    x2: 13.0,
    z2: 22.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-x13-otk-west',
    x1: 13.0,
    z1: 27.0,
    x2: 13.0,
    z2: 30.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [],
  },
  {
    id: 'wall-x145-office-west',
    x1: 14.5,
    z1: 0.0,
    x2: 14.5,
    z2: 7.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: INTERIOR_WALL_THICKNESS,
    isExterior: false,
    materialType: 'partition',
    openings: [
      {
        id: 'paint-office-door',
        type: 'door',
        offsetAlongWall: 4.05, // Z = 4.05..5.10
        width: 1.05,
        sillY: 0,
        height: DOOR_HEIGHT_STANDARD,
        swingDir: 'in',
        label: 'Дверь 1050 (кабинет)',
      },
    ],
  },
  {
    id: 'wall-x18-main-east',
    x1: 18.0,
    z1: 0.0,
    x2: 18.0,
    z2: 30.0,
    height: WALL_HEIGHT_STANDARD,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'panel',
    openings: [],
  },
  {
    id: 'wall-x18-comp-east',
    x1: 18.0,
    z1: 30.0,
    x2: 18.0,
    z2: 34.0,
    height: WALL_HEIGHT_COMPRESSOR,
    thickness: EXTERIOR_WALL_THICKNESS,
    isExterior: true,
    materialType: 'concrete',
    openings: [],
  },
];

export const EQUIPMENT: EquipmentDef[] = [
  // Малярный участок
  {
    id: 'eq-paint-oven-left',
    name: 'Печь 24 кВт (левая)',
    roomId: 'paint',
    powerKw: 24,
    position: { x: 3.4, y: 0, z: 1.8 },
    size: { w: 3.2, h: 2.4, d: 1.6 },
    description: 'Термопечь полимеризации порошковой краски (левая камера), тепловая мощность 24 кВт.',
    category: 'oven',
  },
  {
    id: 'eq-paint-oven-right',
    name: 'Печь 24 кВт (правая)',
    roomId: 'paint',
    powerKw: 24,
    position: { x: 11.1, y: 0, z: 1.8 },
    size: { w: 3.2, h: 2.4, d: 1.6 },
    description: 'Термопечь полимеризации порошковой краски (правая камера), тепловая мощность 24 кВт.',
    category: 'oven',
  },
  {
    id: 'eq-paint-booth',
    name: 'Камера порошковой покраски и монорельс',
    roomId: 'paint',
    powerKw: 0,
    position: { x: 7.25, y: 0, z: 1.9 },
    size: { w: 3.7, h: 2.8, d: 2.0 },
    description: 'Окрасочная камера с системой рекуперации порошка и подвесным транспортным монорельсом.',
    category: 'surface_prep',
  },
  {
    id: 'eq-hvac-north',
    name: 'Приточно-вытяжная вентиляция 25 кВт (север)',
    roomId: 'paint',
    powerKw: 25,
    position: { x: 7.25, y: 0, z: -0.1 },
    size: { w: 2.5, h: 2.2, d: 1.0 },
    description: 'Северная приточно-вытяжная вентиляционная установка малярного участка, 25 кВт.',
    category: 'hvac',
  },

  // Приемка деталей
  {
    id: 'eq-receiving-bay',
    name: 'Площадка приемки деталей',
    roomId: 'receiving',
    powerKw: 0,
    position: { x: 3.0, y: 0, z: 9.8 },
    size: { w: 4.4, h: 0.16, d: 3.6 },
    description: 'Разгрузочно-сортировочная зона у ворот 3600 мм для приемки поступающих деталей.',
    category: 'utility',
  },

  // Пескоструйная и фосфатирование
  {
    id: 'eq-sandblast-booth',
    name: 'Пескоструйная камера 2,2 кВт',
    roomId: 'sandblast',
    powerKw: 2.2,
    position: { x: 10.5, y: 0, z: 8.9 },
    size: { w: 3.4, h: 2.6, d: 2.4 },
    description: 'Обитаемая / проходная пескоструйная камера с фильтровентиляционным агрегатом 2,2 кВт.',
    category: 'surface_prep',
  },
  {
    id: 'eq-phosphating-line',
    name: 'Линия фосфатирования 6 кВт',
    roomId: 'phosphating',
    powerKw: 6,
    position: { x: 15.5, y: 0, z: 8.6 },
    size: { w: 3.6, h: 2.0, d: 2.4 },
    description: 'Ванны обезжиривания, промывки и фосфатирования с подогревом раствора 6 кВт.',
    category: 'surface_prep',
  },
  {
    id: 'eq-phosphating-sink',
    name: 'Раковина (фосфатирование)',
    roomId: 'phosphating',
    powerKw: 0,
    position: { x: 13.55, y: 0, z: 10.65 },
    size: { w: 0.78, h: 0.9, d: 0.78 },
    description: 'Технологическая раковина на участке линии фосфатирования.',
    category: 'plumbing',
  },

  // Электрический щиток
  {
    id: 'eq-electrical-panel',
    name: 'ЭЩ — электрический щиток',
    roomId: 'receiving',
    powerKw: 0,
    position: { x: 0.34, y: 0.35, z: 12.4 },
    size: { w: 0.65, h: 1.6, d: 0.4 },
    rotationY: Math.PI / 2,
    description: 'Главный распределительный электрощит (ЭЩ) в зоне приемки деталей.',
    category: 'electrical',
  },

  // Цех диссольверов и миксера
  {
    id: 'eq-sink',
    name: 'Раковина',
    roomId: 'mixing',
    powerKw: 0,
    position: { x: 0.85, y: 0, z: 20.35 },
    size: { w: 1.1, h: 0.9, d: 1.1 },
    description: 'Технологическая мойка / раковина Ø1,1 м для промывки тары и инструмента.',
    category: 'plumbing',
  },
  {
    id: 'eq-planetary-mixer',
    name: 'Планетарный миксер 20 кВт',
    roomId: 'mixing',
    powerKw: 20,
    position: { x: 10.3, y: 0, z: 21.5 },
    size: { w: 2.2, h: 2.6, d: 1.8 },
    description: 'Высоковязкий планетарный смеситель с дежой и гидроподъемником, привод 20 кВт.',
    category: 'mixer',
  },
  {
    id: 'eq-dissolver-jacketed',
    name: 'Диссольвер с рубашкой 15 кВт',
    roomId: 'mixing',
    powerKw: 15,
    position: { x: 1.6, y: 0, z: 27.8 },
    size: { w: 1.2, h: 2.6, d: 2.0 },
    description: 'Диссольвер с термостатируемой рубашкой охлаждения/нагрева, мощность 15 кВт.',
    category: 'dissolver',
  },
  {
    id: 'eq-dissolver-80l',
    name: 'Диссольвер 80л 7,5 кВт',
    roomId: 'mixing',
    powerKw: 7.5,
    position: { x: 4.7, y: 0, z: 28.0 },
    size: { w: 1.4, h: 2.2, d: 1.6 },
    description: 'Диссольвер лабораторно-промышленный объемом 80 л, привод фрезы 7,5 кВт.',
    category: 'dissolver',
  },
  {
    id: 'eq-dissolver-40l',
    name: 'Диссольвер 40л 3 кВт',
    roomId: 'mixing',
    powerKw: 3,
    position: { x: 8.0, y: 0, z: 28.1 },
    size: { w: 1.2, h: 1.9, d: 1.4 },
    description: 'Компактный диссольвер объемом 40 л для опытных партий, 3 кВт.',
    category: 'dissolver',
  },
  {
    id: 'eq-hvac-south',
    name: 'Приточно-вытяжная вентиляция 25 кВт (юг)',
    roomId: 'mixing',
    powerKw: 25,
    position: { x: 3.3, y: 0, z: 30.1 },
    size: { w: 2.2, h: 2.2, d: 1.0 },
    description: 'Южная приточно-вытяжная вентиляционная установка цеха диссольверов, 25 кВт.',
    category: 'hvac',
  },

  // Компрессорная
  {
    id: 'eq-dryer',
    name: 'Осушитель 1 кВт',
    roomId: 'compressor',
    powerKw: 1,
    position: { x: 16.5, y: 0, z: 30.9 },
    size: { w: 1.4, h: 1.4, d: 0.8 },
    description: 'Рефрижераторный осушитель сжатого воздуха с точкой росы +3 °C, 1 кВт.',
    category: 'compressor',
  },
  {
    id: 'eq-air-receiver',
    name: 'Воздушный ресивер',
    roomId: 'compressor',
    powerKw: 0,
    position: { x: 16.5, y: 0, z: 32.1 },
    size: { w: 0.84, h: 2.2, d: 0.84 },
    description: 'Вертикальный воздухосборник (ресивер) диаметром 0,84 м для стабилизации давления.',
    category: 'compressor',
  },
  {
    id: 'eq-compressor',
    name: 'Компрессор 30 кВт',
    roomId: 'compressor',
    powerKw: 30,
    position: { x: 16.5, y: 0, z: 33.15 },
    size: { w: 1.8, h: 1.7, d: 0.9 },
    description: 'Винтовой воздушный компрессор промышленного класса, мощность привода 30 кВт.',
    category: 'compressor',
  },

  // Стеллажное хранение
  {
    id: 'eq-rack-north',
    name: 'Стеллажное хранение (северный ряд)',
    roomId: 'racking',
    powerKw: 0,
    position: { x: -13.5, y: 0, z: 20.45 },
    size: { w: 7.8, h: 3.2, d: 1.3 },
    description: 'Многоярусные паллетные стеллажи для хранения готовой продукции и сырья.',
    category: 'racking',
  },
  {
    id: 'eq-rack-south',
    name: 'Стеллажное хранение (южный ряд)',
    roomId: 'racking',
    powerKw: 0,
    position: { x: -13.5, y: 0, z: 26.05 },
    size: { w: 7.8, h: 3.2, d: 1.3 },
    description: 'Многоярусные паллетные стеллажи для хранения сырья и комплектующих.',
    category: 'racking',
  },

  // Наружный септик
  {
    id: 'eq-septic',
    name: 'Септик Ø2,6 м',
    roomId: 'exterior',
    powerKw: 0,
    position: { x: -3.6, y: 0, z: 16.5 },
    size: { w: 2.6, h: 0.55, d: 2.6 },
    description: 'Наружный подземный септик с люком обслуживания диаметром 2,6 м.',
    category: 'plumbing',
  },

  // Брендинг-стена из чёрных панелей
  {
    id: 'eq-branding-wall',
    name: 'Стена из чёрных панелей (брендинг)',
    roomId: 'exterior',
    powerKw: 0,
    position: { x: -13.5, y: 0, z: 27.14 },
    size: { w: 9.0, h: 4.5, d: 0.08 },
    description:
      'Участок южного фасада длиной 9000 мм из чёрных сэндвич-панелей для нанесения брендинга без дополнительной покраски.',
    category: 'utility',
  },
];

const EPSILON = 1e-4;

function makeSpanSegment(
  wall: WallDef,
  isHoriz: boolean,
  s0: number,
  s1: number,
  yMin: number,
  yMax: number,
): WallSegment {
  return {
    wallId: wall.id,
    x1: isHoriz ? wall.x1 + s0 : wall.x1,
    z1: isHoriz ? wall.z1 : wall.z1 + s0,
    x2: isHoriz ? wall.x1 + s1 : wall.x2,
    z2: isHoriz ? wall.z2 : wall.z1 + s1,
    yMin,
    yMax,
    thickness: wall.thickness,
    isExterior: wall.isExterior,
    materialType: wall.materialType,
  };
}

function makeSpanCollider(
  wall: WallDef,
  isHoriz: boolean,
  s0: number,
  s1: number,
  suffix: string,
): AABBCollider {
  const halfT = wall.thickness * 0.5;
  if (isHoriz) {
    return {
      minX: wall.x1 + s0,
      maxX: wall.x1 + s1,
      minZ: wall.z1 - halfT,
      maxZ: wall.z1 + halfT,
      label: `${wall.id}:${suffix}`,
    };
  }
  return {
    minX: wall.x1 - halfT,
    maxX: wall.x1 + halfT,
    minZ: wall.z1 + s0,
    maxZ: wall.z1 + s1,
    label: `${wall.id}:${suffix}`,
  };
}

/**
 * Splits every wall in WALLS around its openings into WallSegments (solid spans,
 * below-sill panels, and above-head lintels) and floor-level AABBColliders.
 * Openings with sillY <= 0.3m (doors, double doors, loading gates) produce NO
 * floor-level collider so walk navigation passes cleanly through every doorway.
 */
export function computeWallSegmentsAndColliders(
  walls: WallDef[] = WALLS,
): { segments: WallSegment[]; colliders: AABBCollider[] } {
  const segments: WallSegment[] = [];
  const colliders: AABBCollider[] = [];

  for (const wall of walls) {
    const dx = wall.x2 - wall.x1;
    const dz = wall.z2 - wall.z1;
    const isHoriz = Math.abs(dz) < EPSILON;
    const wallLen = isHoriz ? dx : dz;

    if (wallLen <= EPSILON) continue;

    const sortedOpenings = [...wall.openings].sort(
      (a, b) => a.offsetAlongWall - b.offsetAlongWall,
    );

    let cursor = 0;

    for (const op of sortedOpenings) {
      const opStart = Math.max(cursor, op.offsetAlongWall);
      const opEnd = Math.min(wallLen, op.offsetAlongWall + op.width);

      // Solid wall segment before this opening
      if (opStart - cursor > EPSILON) {
        segments.push(makeSpanSegment(wall, isHoriz, cursor, opStart, 0, wall.height));
        colliders.push(makeSpanCollider(wall, isHoriz, cursor, opStart, `solid-${cursor.toFixed(2)}`));
      }

      if (opEnd - opStart > EPSILON) {
        // Below-sill wall segment (e.g. under windows)
        if (op.sillY > EPSILON) {
          segments.push(makeSpanSegment(wall, isHoriz, opStart, opEnd, 0, op.sillY));
          // Windows and interior windows sit above floor level and block walking
          if (op.sillY > 0.3) {
            colliders.push(makeSpanCollider(wall, isHoriz, opStart, opEnd, `sill-${op.id}`));
          }
        }

        // Above-head lintel segment
        const headY = op.sillY + op.height;
        if (wall.height - headY > EPSILON) {
          segments.push(makeSpanSegment(wall, isHoriz, opStart, opEnd, headY, wall.height));
        }
      }

      cursor = Math.max(cursor, opEnd);
    }

    // Trailing solid segment
    if (wallLen - cursor > EPSILON) {
      segments.push(makeSpanSegment(wall, isHoriz, cursor, wallLen, 0, wall.height));
      colliders.push(makeSpanCollider(wall, isHoriz, cursor, wallLen, `tail-${cursor.toFixed(2)}`));
    }
  }

  return { segments, colliders };
}

function pointInRect(x: number, z: number, rect: Rect2D): boolean {
  return x >= rect.x1 && x <= rect.x2 && z >= rect.z1 && z <= rect.z2;
}

export function getRoomById(id: RoomId): RoomDef | undefined {
  return ROOMS.find((room) => room.id === id);
}

export function getRoomAtPoint(x: number, z: number): RoomDef | undefined {
  // Check interior rooms first so exterior bounds do not shadow them
  for (const room of ROOMS) {
    if (room.id === 'exterior') continue;
    if (room.subRects && room.subRects.length > 0) {
      if (room.subRects.some((rect) => pointInRect(x, z, rect))) {
        return room;
      }
    } else if (pointInRect(x, z, room.bounds)) {
      return room;
    }
  }

  const exterior = getRoomById('exterior');
  if (exterior && pointInRect(x, z, exterior.bounds)) {
    return exterior;
  }

  return undefined;
}
