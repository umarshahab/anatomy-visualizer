import { useCallback, useEffect } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import { useAnatomyStore } from '../stores/anatomyStore';
import { resolveObject3DToOrgan } from '../utils/organMapping';

export function useOrganSelection() {
  const selectOrgan = useAnatomyStore((s) => s.selectOrgan);
  const setHoveredTarget = useAnatomyStore((s) => s.setHoveredTarget);
  const hoveredOrgan = useAnatomyStore((s) => s.hoveredOrgan);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.cursor = hoveredOrgan ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredOrgan]);

  const handlePointerDown = useCallback(
    (event: ThreeEvent<PointerEvent>) => {
      const resolved = resolveObject3DToOrgan(event.object);
      if (!resolved) return;
      if (!event.object.visible) return;
      event.stopPropagation();
    },
    []
  );

  const handleClick = useCallback(
    (event: ThreeEvent<MouseEvent>) => {
      const resolved = resolveObject3DToOrgan(event.object);
      if (!resolved || !event.object.visible) return;
      event.stopPropagation();

      selectOrgan(
        resolved.organId,
        resolved.subStructure ? resolved.subStructure.meshName : null,
        false
      );
    },
    [selectOrgan]
  );

  const handlePointerOver = useCallback(
    (event: ThreeEvent<PointerEvent>) => {
      const resolved = resolveObject3DToOrgan(event.object);
      if (!resolved || !event.object.visible) return;
      event.stopPropagation();
      setHoveredTarget(resolved.organId, resolved.canonicalMeshName);
    },
    [setHoveredTarget]
  );

  const handlePointerOut = useCallback(
    (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      setHoveredTarget(null, null);
    },
    [setHoveredTarget]
  );

  return {
    handlePointerDown,
    handleClick,
    handlePointerOver,
    handlePointerOut,
  };
}
