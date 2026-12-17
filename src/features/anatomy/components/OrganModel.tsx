import { useEffect } from 'react';
import * as THREE from 'three';
import { useAnatomyModel, type OriginalMaterialSnapshot } from '../hooks/useAnatomyModel';
import { useOrganSelection } from '../hooks/useOrganSelection';
import { useAnimationController } from '../hooks/useAnimationController';
import { OrganHighlight } from './OrganHighlight';
import { useAnatomyStore } from '../stores/anatomyStore';
import { resolveObject3DToOrgan } from '../utils/organMapping';
import { ORGAN_GROUP_MODEL_PATHS } from '../utils/modelLoader';
import type { OrganModelGroupKey } from '../types/anatomy.types';

interface OrganModelProps {
  groupKey: OrganModelGroupKey;
}

export function OrganModel({ groupKey }: OrganModelProps) {
  const glbPath = ORGAN_GROUP_MODEL_PATHS[groupKey];
  const { scene, animations } = useAnatomyModel(glbPath);

  const visibleLayers = useAnatomyStore((s) => s.visibleLayers);
  const hiddenOrgans = useAnatomyStore((s) => s.hiddenOrgans);
  const selectedSystem = useAnatomyStore((s) => s.selectedSystem);

  const {
    handlePointerDown,
    handleClick,
    handlePointerOver,
    handlePointerOut,
  } = useOrganSelection();

  useAnimationController(scene, animations);

  const organsLayerVisible = visibleLayers.includes('internal_organs');

  useEffect(() => {
    scene.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;
      mesh.renderOrder = 2;

      const resolved = resolveObject3DToOrgan(mesh);
      if (!resolved) {
        mesh.visible = organsLayerVisible;
        return;
      }

      const isExplicitlyHidden = hiddenOrgans.includes(resolved.organId);
      mesh.visible = organsLayerVisible && !isExplicitlyHidden;

      // Dim organs outside the active system filter while keeping spatial reference
      const matchesSystem =
        selectedSystem === 'all' || resolved.organ.systems.includes(selectedSystem);

      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((mat) => {
        if (!mat || !(mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) return;
        const std = mat as THREE.MeshStandardMaterial;
        const snapshot = std.userData.originalSnapshot as OriginalMaterialSnapshot | undefined;

        if (!matchesSystem) {
          std.transparent = true;
          std.opacity = 0.16;
          std.depthWrite = false;
        } else {
          std.transparent = snapshot?.transparent ?? false;
          std.opacity = snapshot?.opacity ?? 1;
          std.depthWrite = !(snapshot?.transparent ?? false);
        }
        std.needsUpdate = true;
      });
    });
  }, [scene, organsLayerVisible, hiddenOrgans, selectedSystem]);

  return (
    <group name={`OrganGroup_${groupKey}`}>
      <primitive
        object={scene}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      />
      <OrganHighlight sceneRoot={scene} />
    </group>
  );
}
