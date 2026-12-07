import type * as THREE from 'three';

export type RoomId =
  | 'paint'
  | 'office'
  | 'receiving'
  | 'sandblast'
  | 'phosphating'
  | 'toilet'
  | 'locker'
  | 'warehouse'
  | 'video'
  | 'mixing'
  | 'consumables'
  | 'otk'
  | 'compressor'
  | 'packaging'
  | 'racking'
  | 'exterior';

export type FloorType = 'epoxy' | 'concrete' | 'tile' | 'asphalt';

export interface Rect2D {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
}

export interface RoomDef {
  id: RoomId;
  name: string;
  bounds: Rect2D;
  subRects?: Rect2D[];
  areaM2: number;
  powerKw: number;
  spawnPoint: { x: number; z: number; yaw: number };
  orbitTarget: { x: number; y: number; z: number };
  floorType: FloorType;
  ceilingHeight: number;
  description?: string;
  color?: string;
}

export type OpeningType = 'door' | 'double_door' | 'gate' | 'window' | 'interior_window';

export interface OpeningDef {
  id: string;
  type: OpeningType;
  /** Distance in meters from wall start (x1, z1) to the opening start edge */
  offsetAlongWall: number;
  width: number;
  sillY: number;
  height: number;
  swingDir?: 'in' | 'out' | 'left' | 'right' | 'none';
  label?: string;
}

export type WallMaterialType =
  | 'concrete'
  | 'brick'
  | 'panel'
  | 'black_panel'
  | 'partition'
  | 'glass_partition';

export interface WallDef {
  id: string;
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  height: number;
  thickness: number;
  isExterior: boolean;
  openings: OpeningDef[];
  materialType?: WallMaterialType;
}

export type EquipmentCategory =
  | 'oven'
  | 'hvac'
  | 'mixer'
  | 'dissolver'
  | 'compressor'
  | 'surface_prep'
  | 'racking'
  | 'plumbing'
  | 'electrical'
  | 'utility';

export interface EquipmentDef {
  id: string;
  name: string;
  roomId: RoomId;
  powerKw: number;
  /** Center-bottom world position in meters (y=0 sits on floor) */
  position: { x: number; y: number; z: number };
  /** Bounding dimensions in meters when rotationY = 0 */
  size: { w: number; h: number; d: number };
  rotationY?: number;
  description: string;
  category: EquipmentCategory;
}

export interface AABBCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  label?: string;
}

export interface WallSegment {
  wallId: string;
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  yMin: number;
  yMax: number;
  thickness: number;
  isExterior: boolean;
  materialType?: WallMaterialType;
}

export type CameraMode = 'walk' | 'orbit' | 'plan';

export interface OpeningInstance {
  wallId: string;
  opening: OpeningDef;
  worldCenter: THREE.Vector3;
  isHorizontal: boolean;
}

export interface ArchitectureResult {
  group: THREE.Group;
  colliders: AABBCollider[];
  roofGroup: THREE.Group;
  openings: OpeningInstance[];
  setRoofVisible: (visible: boolean) => void;
  dispose?: () => void;
}

export interface EquipmentResult {
  group: THREE.Group;
  colliders: AABBCollider[];
  interactiveMeshes: THREE.Object3D[];
  equipmentByMesh: Map<THREE.Object3D, EquipmentDef>;
  setHighlighted: (equipmentId: string | null) => void;
  update?: (delta: number, elapsed: number) => void;
  dispose?: () => void;
}

export interface PlayerPose {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
}

export interface NavigationController {
  readonly mode: CameraMode;
  setMode: (mode: CameraMode) => void;
  teleportToRoom: (roomId: RoomId) => void;
  teleportToPoint: (x: number, z: number, yaw?: number) => void;
  focusEquipment: (eq: EquipmentDef) => void;
  getPlayerPosition: () => PlayerPose;
  setSpeedMultiplier: (mult: number) => void;
  setColliderList: (colliders: AABBCollider[]) => void;
  isPointerLocked: () => boolean;
  requestWalkLock: () => void;
  applyMobileInput?: (
    moveX: number,
    moveZ: number,
    lookDeltaX: number,
    lookDeltaY: number,
  ) => void;
  update: (delta: number) => void;
  dispose: () => void;
}

export interface MinimapController {
  update: (
    playerX: number,
    playerZ: number,
    playerYaw: number,
    currentRoomId: RoomId | null,
  ) => void;
  setVisible?: (visible: boolean) => void;
  dispose?: () => void;
}

export interface AppState {
  mode: CameraMode;
  currentRoom: RoomDef | null;
  roofVisible: boolean;
  selectedEquipment: EquipmentDef | null;
  hoveredEquipment: EquipmentDef | null;
  totalMaxPowerKw: number;
  simultaneousPowerKw: number;
  playerPos: { x: number; y: number; z: number; yaw: number };
  speedMultiplier: number;
  showHelp: boolean;
}

export interface HudController {
  update: (state: AppState) => void;
  showEquipmentInfo: (eq: EquipmentDef | null) => void;
  setRoofToggleState?: (visible: boolean) => void;
  dispose?: () => void;
}
