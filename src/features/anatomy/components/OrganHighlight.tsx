import { useEffect } from 'react';
import * as THREE from 'three';
import { useAnatomyStore } from '../stores/anatomyStore';
import { resolveObject3DToOrgan } from '../utils/organMapping';
import type { OriginalMaterialSnapshot } from '../hooks/useAnatomyModel';

interface OrganHighlightProps {
  sceneRoot: THREE.Object3D | null;
}

const SELECTED_EMISSIVE = new THREE.Color('#1976D2');
const SUBMESH_EMISSIVE = new THREE.Color('#0284C7');
const HOVER_EMISSIVE = new THREE.Color('#64B5F6');

export function OrganHighlight({ sceneRoot }: OrganHighlightProps) {
  const selectedOrgan = useAnatomyStore((s) => s.selectedOrgan);
  const selectedSubMesh = useAnatomyStore((s) => s.selectedSubMesh);
  const hoveredOrgan = useAnatomyStore((s) => s.hoveredOrgan);
  const hoveredMeshName = useAnatomyStore((s) => s.hoveredMeshName);

  useEffect(() => {
    if (!sceneRoot) return;

    sceneRoot.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;
      const resolved = resolveObject3DToOrgan(mesh);

      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

      materials.forEach((mat) => {
        if (!mat || !(mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) return;
        const std = mat as THREE.MeshStandardMaterial;
        const snapshot = std.userData.originalSnapshot as OriginalMaterialSnapshot | undefined;

        const baseHex = snapshot?.emissiveHex ?? 0x000000;
        const baseIntensity = snapshot?.emissiveIntensity ?? 0;

        if (!resolved) {
          std.emissive.setHex(baseHex);
          std.emissiveIntensity = baseIntensity;
          return;
        }

        const isOrganSelected = resolved.organId === selectedOrgan;
        const isSpecificSubMeshSelected =
          isOrganSelected &&
          Boolean(selectedSubMesh) &&
          resolved.canonicalMeshName.toLowerCase() === selectedSubMesh?.toLowerCase();

        const isMeshHovered =
          resolved.organId === hoveredOrgan &&
          (!hoveredMeshName ||
            resolved.canonicalMeshName.toLowerCase() === hoveredMeshName.toLowerCase());
        const isOrganHovered = resolved.organId === hoveredOrgan;

        if (isSpecificSubMeshSelected) {
          std.emissive.copy(SUBMESH_EMISSIVE);
          std.emissiveIntensity = 0.52;
        } else if (isOrganSelected) {
          std.emissive.copy(SELECTED_EMISSIVE);
          std.emissiveIntensity = selectedSubMesh ? 0.2 : 0.38;
        } else if (isMeshHovered) {
          std.emissive.copy(HOVER_EMISSIVE);
          std.emissiveIntensity = 0.28;
        } else if (isOrganHovered) {
          std.emissive.copy(HOVER_EMISSIVE);
          std.emissiveIntensity = 0.16;
        } else {
          std.emissive.setHex(baseHex);
          std.emissiveIntensity = baseIntensity;
        }
      });
    });
  }, [sceneRoot, selectedOrgan, selectedSubMesh, hoveredOrgan, hoveredMeshName]);

  return null;
}
