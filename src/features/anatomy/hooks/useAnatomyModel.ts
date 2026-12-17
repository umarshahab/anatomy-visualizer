import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { clone as cloneWithSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { useGLTF } from '@react-three/drei';
import { disposeClonedScene } from '../utils/modelLoader';

export interface OriginalMaterialSnapshot {
  emissiveHex: number;
  emissiveIntensity: number;
  opacity: number;
  transparent: boolean;
}

export function useAnatomyModel(glbPath: string) {
  const gltf = useGLTF(glbPath);

  const clonedScene = useMemo(() => {
    // SkeletonUtils.clone properly rebinds SkinnedMesh skeletons to cloned Armature bones
    // so Heartbeat and Breathing AnimationMixers deform the visible organ meshes accurately.
    const clone = cloneWithSkeleton(gltf.scene);

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        mesh.frustumCulled = false;

        const cloneMaterial = (mat: THREE.Material): THREE.Material => {
          const clonedMat = mat.clone();
          if ((clonedMat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
            const std = clonedMat as THREE.MeshStandardMaterial;
            clonedMat.userData.originalSnapshot = {
              emissiveHex: std.emissive ? std.emissive.getHex() : 0x000000,
              emissiveIntensity: std.emissiveIntensity ?? 0,
              opacity: std.opacity ?? 1,
              transparent: std.transparent ?? false,
            } satisfies OriginalMaterialSnapshot;
          }
          return clonedMat;
        };

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(cloneMaterial);
        } else if (mesh.material) {
          mesh.material = cloneMaterial(mesh.material);
        }
      }
    });

    return clone;
  }, [gltf.scene]);

  useEffect(() => {
    return () => {
      disposeClonedScene(clonedScene);
    };
  }, [clonedScene]);

  return {
    scene: clonedScene,
    animations: gltf.animations,
  };
}
