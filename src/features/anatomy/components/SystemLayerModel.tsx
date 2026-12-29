import { useEffect } from 'react';
import * as THREE from 'three';
import { useAnatomyModel } from '../hooks/useAnatomyModel';
import { useAnatomyStore } from '../stores/anatomyStore';
import { SYSTEM_LAYER_MODEL_PATHS } from '../utils/modelLoader';

interface SystemLayerModelProps {
  layerId: 'skeletal' | 'muscular';
}

export function SystemLayerModel({ layerId }: SystemLayerModelProps) {
  const glbPath = SYSTEM_LAYER_MODEL_PATHS[layerId]!;
  const { scene } = useAnatomyModel(glbPath);

  const visibleLayers = useAnatomyStore((s) => s.visibleLayers);
  const skeletalOpacity = useAnatomyStore((s) => s.skeletalOpacity);
  const muscularOpacity = useAnatomyStore((s) => s.muscularOpacity);
  const selectedSystem = useAnatomyStore((s) => s.selectedSystem);

  const isVisible = visibleLayers.includes(layerId);
  const userOpacity = layerId === 'skeletal' ? skeletalOpacity : muscularOpacity;

  // Gently dim non-matching structural layer when an organ system filter is active
  const isDimmedByFilter =
    selectedSystem !== 'all' && selectedSystem !== layerId;
  const effectiveOpacity = isDimmedByFilter
    ? Math.min(userOpacity, layerId === 'skeletal' ? 0.22 : 0.14)
    : userOpacity;
  const isTransparent = effectiveOpacity < 0.99;

  useEffect(() => {
    scene.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;
      mesh.visible = isVisible;
      // Pass pointer raycasting through structural layers so internal organs remain directly clickable
      mesh.raycast = () => {};
      mesh.renderOrder = layerId === 'skeletal' ? 2 : 4;

      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((mat) => {
        if (!mat || !(mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) return;
        const std = mat as THREE.MeshStandardMaterial;
        std.transparent = isTransparent;
        std.opacity = effectiveOpacity;
        std.depthWrite = !isTransparent;
        std.needsUpdate = true;
      });
    });
  }, [scene, isVisible, effectiveOpacity, isTransparent, layerId]);

  return (
    <group name={`SystemLayer_${layerId}`}>
      <primitive object={scene} />
    </group>
  );
}
