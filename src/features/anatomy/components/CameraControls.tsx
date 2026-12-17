import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useAnatomyStore } from '../stores/anatomyStore';
import { getOrganById } from '../../../data/organs.data';
import { GENDER_ORGAN_CAVITY_TRANSFORM } from '../utils/modelLoader';

const DEFAULT_BODY_TARGET = new THREE.Vector3(0, 1.05, 0);

function getPresetCameraPosition(view: string, gender: 'male' | 'female'): {
  position: THREE.Vector3;
  target: THREE.Vector3;
} {
  const centerHeight = gender === 'male' ? 1.02 : 0.96;
  const target = new THREE.Vector3(0, centerHeight, 0);
  const dist = 2.25;

  switch (view) {
    case 'side':
      return {
        position: new THREE.Vector3(dist, centerHeight + 0.08, 0.05),
        target,
      };
    case 'back':
      return {
        position: new THREE.Vector3(0, centerHeight + 0.08, -dist),
        target,
      };
    case 'three_quarter':
      return {
        position: new THREE.Vector3(dist * 0.62, centerHeight + 0.18, dist * 0.78),
        target,
      };
    case 'front':
    default:
      return {
        position: new THREE.Vector3(0, centerHeight + 0.08, dist),
        target,
      };
  }
}

interface CameraControlsProps {
  autoRotate?: boolean;
}

export function CameraControls({ autoRotate = false }: CameraControlsProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cameraView = useAnatomyStore((s) => s.cameraView);
  const cameraCommandNonce = useAnatomyStore((s) => s.cameraCommandNonce);
  const zoomCommand = useAnatomyStore((s) => s.zoomCommand);
  const focusOrganNonce = useAnatomyStore((s) => s.focusOrganNonce);
  const selectedOrgan = useAnatomyStore((s) => s.selectedOrgan);
  const selectedGender = useAnatomyStore((s) => s.selectedGender);

  const desiredCameraPos = useRef<THREE.Vector3 | null>(null);
  const desiredTargetPos = useRef<THREE.Vector3 | null>(null);
  const isAnimatingRef = useRef(false);

  // Camera preset transition (Front / Side / Back / Reset)
  useEffect(() => {
    const preset = getPresetCameraPosition(cameraView, selectedGender);
    desiredCameraPos.current = preset.position;
    desiredTargetPos.current = preset.target;
    isAnimatingRef.current = true;
  }, [cameraView, cameraCommandNonce, selectedGender]);

  // Focus selected organ smoothly when requested
  useEffect(() => {
    if (focusOrganNonce === 0 || !selectedOrgan) return;
    const organ = getOrganById(selectedOrgan);
    if (!organ?.cameraFocus) return;

    const scale = GENDER_ORGAN_CAVITY_TRANSFORM[selectedGender].scale;
    const [tx, ty, tz] = organ.cameraFocus.target;
    const [ox, oy, oz] = organ.cameraFocus.cameraOffset;

    const targetVec = new THREE.Vector3(tx * scale[0], ty * scale[1], tz * scale[2]);
    const camVec = new THREE.Vector3(
      targetVec.x + ox,
      targetVec.y + oy,
      targetVec.z + oz
    );

    desiredTargetPos.current = targetVec;
    desiredCameraPos.current = camVec;
    isAnimatingRef.current = true;
  }, [focusOrganNonce, selectedOrgan, selectedGender]);

  // Step Zoom In / Out
  useEffect(() => {
    if (!zoomCommand || !controlsRef.current) return;
    const controls = controlsRef.current;
    const currentTarget = controls.target.clone();
    const offset = camera.position.clone().sub(currentTarget);
    const currentDistance = offset.length();

    const factor = zoomCommand.direction === 'in' ? 0.78 : 1.26;
    const nextDistance = THREE.MathUtils.clamp(currentDistance * factor, 0.32, 3.8);
    offset.setLength(nextDistance);

    desiredTargetPos.current = currentTarget;
    desiredCameraPos.current = currentTarget.clone().add(offset);
    isAnimatingRef.current = true;
  }, [zoomCommand, camera]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const dt = Math.min(delta, 0.05);

    if (
      isAnimatingRef.current &&
      desiredCameraPos.current &&
      desiredTargetPos.current
    ) {
      const lerpAlpha = 1 - Math.exp(-7.5 * dt);
      camera.position.lerp(desiredCameraPos.current, lerpAlpha);
      controls.target.lerp(desiredTargetPos.current, lerpAlpha);

      const posReached = camera.position.distanceTo(desiredCameraPos.current) < 0.008;
      const targetReached = controls.target.distanceTo(desiredTargetPos.current) < 0.008;

      if (posReached && targetReached) {
        camera.position.copy(desiredCameraPos.current);
        controls.target.copy(desiredTargetPos.current);
        isAnimatingRef.current = false;
      }
    }

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={DEFAULT_BODY_TARGET}
      enableDamping
      dampingFactor={0.08}
      autoRotate={autoRotate && !prefersReducedMotion}
      autoRotateSpeed={0.85}
      enablePan
      panSpeed={0.75}
      rotateSpeed={0.8}
      zoomSpeed={0.9}
      minDistance={0.3}
      maxDistance={3.9}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI - 0.25}
      onStart={() => {
        // Cancel programmatic glide immediately if user grabs the viewport
        isAnimatingRef.current = false;
      }}
    />
  );
}
