import { useEffect } from 'react';
import * as THREE from 'three';
import { useAnatomyModel } from '../hooks/useAnatomyModel';
import { useAnatomyStore } from '../stores/anatomyStore';
import {
  BODY_MODEL_PATHS,
  GENDER_ORGAN_CAVITY_TRANSFORM,
} from '../utils/modelLoader';
import { OrganModel } from './OrganModel';
import { SystemLayerModel } from './SystemLayerModel';

export function HumanModel() {
  const selectedGender = useAnatomyStore((s) => s.selectedGender);
  const visibleLayers = useAnatomyStore((s) => s.visibleLayers);
  const skinOpacity = useAnatomyStore((s) => s.skinOpacity);
  const setModelLoadingStatus = useAnatomyStore((s) => s.setModelLoadingStatus);

  const bodyPath = BODY_MODEL_PATHS[selectedGender];
  const { scene: bodyScene } = useAnatomyModel(bodyPath);

  const skinVisible = visibleLayers.includes('skin');
  const cavityTransform = GENDER_ORGAN_CAVITY_TRANSFORM[selectedGender];

  useEffect(() => {
    setModelLoadingStatus('ready');
  }, [selectedGender, setModelLoadingStatus]);

  useEffect(() => {
    bodyScene.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;

      mesh.visible = skinVisible;
      // Allow raycasting pointer events to pass directly through the skin shell to internal organs
      mesh.raycast = () => {};
      mesh.renderOrder = 10;

      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((mat) => {
        if (!mat || !(mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) return;
        const std = mat as THREE.MeshStandardMaterial;
        std.transparent = true;
        std.opacity = skinOpacity;
        std.depthWrite = false;
        std.roughness = 0.38;
        std.metalness = 0.04;
        std.side = THREE.FrontSide;
        std.needsUpdate = true;
      });
    });
  }, [bodyScene, skinVisible, skinOpacity]);

  return (
    <group name={`HumanAnatomyRoot_${selectedGender}`}>
      {/* Human Body Base Silhouette */}
      <primitive object={bodyScene} />

      {/* Calibrated Anatomical Layers (Organs, Skeleton, Muscles) */}
      <group
        name="VisceralOrgansContainer"
        position={cavityTransform.position}
        scale={cavityTransform.scale}
      >
        <OrganModel groupKey="brain" />
        <OrganModel groupKey="lungs" />
        <OrganModel groupKey="heart" />
        <OrganModel groupKey="digestive" />
        <SystemLayerModel layerId="skeletal" />
        <SystemLayerModel layerId="muscular" />
      </group>
    </group>
  );
}
