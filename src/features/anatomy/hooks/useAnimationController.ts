import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useAnatomyStore } from '../stores/anatomyStore';

export function useAnimationController(
  sceneRoot: THREE.Object3D | null,
  animations: THREE.AnimationClip[]
) {
  const activeAnimation = useAnatomyStore((s) => s.activeAnimation);
  const animationPlaying = useAnatomyStore((s) => s.animationPlaying);
  const animationSpeed = useAnatomyStore((s) => s.animationSpeed);
  const animationResetNonce = useAnatomyStore((s) => s.animationResetNonce);

  const activeActionRef = useRef<THREE.AnimationAction | null>(null);

  const mixer = useMemo(() => {
    if (!sceneRoot || animations.length === 0) return null;
    return new THREE.AnimationMixer(sceneRoot);
  }, [sceneRoot, animations]);

  // Match clip inside this GLB against activeAnimation (case-insensitive)
  useEffect(() => {
    if (!mixer || !sceneRoot || animations.length === 0) {
      activeActionRef.current = null;
      return;
    }

    mixer.stopAllAction();

    const matchedClip = animations.find(
      (clip) => clip.name.toLowerCase() === activeAnimation.toLowerCase()
    );

    if (!matchedClip) {
      // Reset pose cleanly to rest state if another organ's animation is currently selected
      activeActionRef.current = null;
      return;
    }

    const action = mixer.clipAction(matchedClip, sceneRoot);
    action.reset();
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.clampWhenFinished = false;
    action.enabled = true;
    action.paused = !useAnatomyStore.getState().animationPlaying;
    action.timeScale = useAnatomyStore.getState().animationSpeed;
    action.play();

    activeActionRef.current = action;

    return () => {
      action.stop();
      mixer.uncacheRoot(sceneRoot);
    };
  }, [mixer, sceneRoot, animations, activeAnimation]);

  // Sync Play / Pause
  useEffect(() => {
    const action = activeActionRef.current;
    if (!action) return;
    action.paused = !animationPlaying;
  }, [animationPlaying]);

  // Sync Playback Speed
  useEffect(() => {
    const action = activeActionRef.current;
    if (!action) return;
    action.timeScale = animationSpeed;
  }, [animationSpeed]);

  // Handle Reset command
  useEffect(() => {
    if (animationResetNonce === 0) return;
    const action = activeActionRef.current;
    if (!action || !mixer) return;
    action.time = 0;
    action.paused = true;
    mixer.update(0);
  }, [animationResetNonce, mixer]);

  useFrame((_, delta) => {
    if (mixer && animationPlaying && activeActionRef.current) {
      mixer.update(Math.min(delta, 0.05));
    }
  });
}
