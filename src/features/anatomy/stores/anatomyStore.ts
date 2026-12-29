import { create } from 'zustand';
import type {
  AnatomyLayerId,
  AnimationClipName,
  BodySystemId,
  CameraPresetView,
  Gender,
  ModelLoadingStatus,
} from '../types/anatomy.types';
import { getOrganById, INTERACTIVE_3D_ORGANS } from '../../../data/organs.data';

interface ZoomCommand {
  direction: 'in' | 'out';
  nonce: number;
}

export interface AnatomyStoreState {
  selectedGender: Gender;
  selectedSystem: BodySystemId | 'all';
  selectedOrgan: string | null;
  selectedSubMesh: string | null;
  hoveredOrgan: string | null;
  hoveredMeshName: string | null;
  visibleLayers: AnatomyLayerId[];
  skinOpacity: number;
  skeletalOpacity: number;
  muscularOpacity: number;
  hiddenOrgans: string[];
  activeAnimation: AnimationClipName;
  animationPlaying: boolean;
  animationSpeed: number;
  animationResetNonce: number;
  cameraView: CameraPresetView;
  cameraCommandNonce: number;
  zoomCommand: ZoomCommand | null;
  focusOrganNonce: number;
  modelLoadingStatus: ModelLoadingStatus;

  // Actions
  setSelectedGender: (gender: Gender) => void;
  setSelectedSystem: (system: BodySystemId | 'all') => void;
  selectOrgan: (organId: string | null, subMeshName?: string | null, autoFocus?: boolean) => void;
  setHoveredTarget: (organId: string | null, meshName?: string | null) => void;
  toggleLayer: (layerId: AnatomyLayerId) => void;
  setSkinOpacity: (opacity: number) => void;
  setSkeletalOpacity: (opacity: number) => void;
  setMuscularOpacity: (opacity: number) => void;
  toggleOrganVisibility: (organId: string) => void;
  hideNonSelectedOrgans: () => void;
  restoreAllOrgans: () => void;
  setActiveAnimation: (clip: AnimationClipName) => void;
  setAnimationPlaying: (playing: boolean) => void;
  toggleAnimationPlaying: () => void;
  resetAnimation: () => void;
  setAnimationSpeed: (speed: number) => void;
  setCameraPreset: (view: CameraPresetView) => void;
  resetCamera: () => void;
  triggerZoom: (direction: 'in' | 'out') => void;
  focusSelectedOrgan: () => void;
  setModelLoadingStatus: (status: ModelLoadingStatus) => void;
}

export const useAnatomyStore = create<AnatomyStoreState>((set, get) => ({
  selectedGender: 'male',
  selectedSystem: 'all',
  selectedOrgan: 'heart',
  selectedSubMesh: null,
  hoveredOrgan: null,
  hoveredMeshName: null,
  visibleLayers: ['skin', 'skeletal', 'internal_organs'],
  skinOpacity: 0.24,
  skeletalOpacity: 0.92,
  muscularOpacity: 0.95,
  hiddenOrgans: [],
  activeAnimation: 'Heartbeat',
  animationPlaying: true,
  animationSpeed: 1.0,
  animationResetNonce: 0,
  cameraView: 'front',
  cameraCommandNonce: 0,
  zoomCommand: null,
  focusOrganNonce: 0,
  modelLoadingStatus: 'idle',

  setSelectedGender: (gender) =>
    set((state) => {
      const currentOrgan = getOrganById(state.selectedOrgan);
      const isOrganValidForGender = currentOrgan ? Boolean(currentOrgan.models[gender]) : false;

      return {
        selectedGender: gender,
        selectedOrgan: isOrganValidForGender ? state.selectedOrgan : null,
        selectedSubMesh: isOrganValidForGender ? state.selectedSubMesh : null,
        hoveredOrgan: null,
        hoveredMeshName: null,
      };
    }),

  setSelectedSystem: (system) =>
    set((state) => {
      if (system === 'all') {
        return { selectedSystem: 'all' };
      }
      if (system === 'skeletal' || system === 'muscular') {
        const nextLayers: AnatomyLayerId[] = state.visibleLayers.includes(system)
          ? state.visibleLayers
          : [...state.visibleLayers, system];
        return {
          selectedSystem: system,
          visibleLayers: nextLayers,
          skeletalOpacity: system === 'skeletal' ? Math.max(state.skeletalOpacity, 0.95) : state.skeletalOpacity,
          muscularOpacity: system === 'muscular' ? Math.max(state.muscularOpacity, 0.95) : state.muscularOpacity,
        };
      }
      const currentOrgan = getOrganById(state.selectedOrgan);
      const keepSelection = currentOrgan?.systems.includes(system) ?? false;
      return {
        selectedSystem: system,
        selectedOrgan: keepSelection ? state.selectedOrgan : null,
        selectedSubMesh: keepSelection ? state.selectedSubMesh : null,
      };
    }),

  selectOrgan: (organId, subMeshName = null, autoFocus = false) =>
    set((state) => {
      if (!organId) {
        return {
          selectedOrgan: null,
          selectedSubMesh: null,
        };
      }

      const organ = getOrganById(organId);
      if (!organ) {
        return state;
      }

      // Auto-switch active animation clip if the selected organ owns a biological animation
      const nextAnimation =
        organ.animations.length > 0 ? organ.animations[0] : state.activeAnimation;

      // Ensure organ is visible when explicitly selected
      const nextHidden = state.hiddenOrgans.filter((id) => id !== organId);
      const nextLayers: AnatomyLayerId[] = state.visibleLayers.includes('internal_organs')
        ? state.visibleLayers
        : [...state.visibleLayers, 'internal_organs'];

      return {
        selectedOrgan: organId,
        selectedSubMesh: subMeshName,
        activeAnimation: nextAnimation,
        hiddenOrgans: nextHidden,
        visibleLayers: nextLayers,
        focusOrganNonce: autoFocus ? state.focusOrganNonce + 1 : state.focusOrganNonce,
      };
    }),

  setHoveredTarget: (organId, meshName = null) =>
    set({
      hoveredOrgan: organId,
      hoveredMeshName: meshName,
    }),

  toggleLayer: (layerId) =>
    set((state) => {
      const exists = state.visibleLayers.includes(layerId);
      return {
        visibleLayers: exists
          ? state.visibleLayers.filter((id) => id !== layerId)
          : [...state.visibleLayers, layerId],
      };
    }),

  setSkinOpacity: (opacity) =>
    set({
      skinOpacity: Math.min(0.85, Math.max(0.08, opacity)),
    }),

  setSkeletalOpacity: (opacity) =>
    set({
      skeletalOpacity: Math.min(1.0, Math.max(0.1, opacity)),
    }),

  setMuscularOpacity: (opacity) =>
    set({
      muscularOpacity: Math.min(1.0, Math.max(0.1, opacity)),
    }),

  toggleOrganVisibility: (organId) =>
    set((state) => {
      const isHidden = state.hiddenOrgans.includes(organId);
      return {
        hiddenOrgans: isHidden
          ? state.hiddenOrgans.filter((id) => id !== organId)
          : [...state.hiddenOrgans, organId],
      };
    }),

  hideNonSelectedOrgans: () => {
    const selected = get().selectedOrgan;
    if (!selected) return;
    const others = INTERACTIVE_3D_ORGANS.map((o) => o.id).filter((id) => id !== selected);
    set({ hiddenOrgans: others });
  },

  restoreAllOrgans: () =>
    set((state) => ({
      hiddenOrgans: [],
      visibleLayers: state.visibleLayers.includes('internal_organs')
        ? state.visibleLayers
        : [...state.visibleLayers, 'internal_organs'],
    })),

  setActiveAnimation: (clip) =>
    set({
      activeAnimation: clip,
      animationPlaying: true,
    }),

  setAnimationPlaying: (playing) => set({ animationPlaying: playing }),

  toggleAnimationPlaying: () =>
    set((state) => ({ animationPlaying: !state.animationPlaying })),

  resetAnimation: () =>
    set((state) => ({
      animationPlaying: false,
      animationResetNonce: state.animationResetNonce + 1,
    })),

  setAnimationSpeed: (speed) => set({ animationSpeed: speed }),

  setCameraPreset: (view) =>
    set((state) => ({
      cameraView: view,
      cameraCommandNonce: state.cameraCommandNonce + 1,
    })),

  resetCamera: () =>
    set((state) => ({
      cameraView: 'front',
      cameraCommandNonce: state.cameraCommandNonce + 1,
    })),

  triggerZoom: (direction) =>
    set((state) => ({
      zoomCommand: {
        direction,
        nonce: (state.zoomCommand?.nonce ?? 0) + 1,
      },
    })),

  focusSelectedOrgan: () =>
    set((state) => ({
      focusOrganNonce: state.focusOrganNonce + 1,
    })),

  setModelLoadingStatus: (status) => set({ modelLoadingStatus: status }),
}));
