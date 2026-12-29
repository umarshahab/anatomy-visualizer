import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import type { AnatomyLayerId, Gender, OrganModelGroupKey } from '../types/anatomy.types';

export const BODY_MODEL_PATHS: Record<Gender, string> = {
  male: '/models/male/body-base.glb',
  female: '/models/female/body-base.glb',
};

export const SYSTEM_LAYER_MODEL_PATHS: Partial<Record<AnatomyLayerId, string>> = {
  skeletal: '/models/skeletal/skeleton.glb',
  muscular: '/models/muscular/muscles.glb',
};

export const ORGAN_GROUP_MODEL_PATHS: Record<OrganModelGroupKey, string> = {
  heart: '/models/organs/heart.glb',
  lungs: '/models/organs/lungs.glb',
  brain: '/models/organs/brain.glb',
  digestive: '/models/organs/digestive-system.glb',
};

/**
 * Spatial calibration per gender so shared visceral organs align accurately inside
 * both the 1.74m Male body cavity and the 1.64m Female body cavity.
 */
export const GENDER_ORGAN_CAVITY_TRANSFORM: Record<
  Gender,
  { position: [number, number, number]; scale: [number, number, number] }
> = {
  male: {
    position: [0, 0, 0],
    scale: [1, 1, 1],
  },
  female: {
    position: [0, 0, 0],
    scale: [0.92, 0.9425, 0.92],
  },
};

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function preloadInitialAnatomyModels(gender: Gender = 'male'): void {
  useGLTF.preload(BODY_MODEL_PATHS[gender]);
  Object.values(SYSTEM_LAYER_MODEL_PATHS).forEach((path) => {
    if (path) useGLTF.preload(path);
  });
  Object.values(ORGAN_GROUP_MODEL_PATHS).forEach((path) => {
    useGLTF.preload(path);
  });
}

export function disposeClonedScene(root: THREE.Object3D | null): void {
  if (!root) return;
  root.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((mat) => mat.dispose());
      } else if (mesh.material) {
        mesh.material.dispose();
      }
    }
  });
}
