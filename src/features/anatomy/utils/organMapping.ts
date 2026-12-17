import type { Object3D } from 'three';
import { ORGANS_DATA } from '../../../data/organs.data';
import type { OrganData, OrganSubStructure } from '../types/anatomy.types';

export interface ResolvedMeshSelection {
  organId: string;
  organ: OrganData;
  canonicalMeshName: string;
  subStructure: OrganSubStructure | null;
}

// Build fast O(1) lookup table from canonical mesh names
const MESH_TO_ORGAN_MAP = new Map<
  string,
  { organ: OrganData; subStructure: OrganSubStructure | null }
>();

for (const organ of ORGANS_DATA) {
  for (const meshName of organ.meshNames) {
    const sub = organ.subStructures.find((s) => s.meshName === meshName) ?? null;
    MESH_TO_ORGAN_MAP.set(meshName.toLowerCase(), { organ, subStructure: sub });
  }
}

function normalizeMeshToken(rawName: string): string {
  // Strip common glTF multi-primitive or Blender duplicate suffixes e.g. "Heart_Left_Atrium.001" or "Heart_Left_Atrium_1"
  return rawName
    .trim()
    .replace(/\.\d+$/, '')
    .replace(/_primitive\d+$/i, '');
}

export function resolveMeshNameToOrgan(rawName: string | undefined | null): ResolvedMeshSelection | null {
  if (!rawName) return null;
  const cleaned = normalizeMeshToken(rawName);
  const cleanedLower = cleaned.toLowerCase();

  // 1. Exact canonical match
  const exact = MESH_TO_ORGAN_MAP.get(cleanedLower);
  if (exact) {
    const matchedSub =
      exact.organ.subStructures.find((s) => s.meshName.toLowerCase() === cleanedLower) ??
      exact.subStructure;
    return {
      organId: exact.organ.id,
      organ: exact.organ,
      canonicalMeshName: matchedSub?.meshName ?? cleaned,
      subStructure: matchedSub,
    };
  }

  // 2. Strip trailing numeric index from glTF primitive split (e.g. "Heart_Left_Ventricle_1")
  const withoutTrailingIndex = cleanedLower.replace(/_\d+$/, '');
  const indexedMatch = MESH_TO_ORGAN_MAP.get(withoutTrailingIndex);
  if (indexedMatch) {
    const matchedSub =
      indexedMatch.organ.subStructures.find(
        (s) => s.meshName.toLowerCase() === withoutTrailingIndex
      ) ?? indexedMatch.subStructure;
    return {
      organId: indexedMatch.organ.id,
      organ: indexedMatch.organ,
      canonicalMeshName: matchedSub?.meshName ?? cleaned,
      subStructure: matchedSub,
    };
  }

  // 3. Prefix match for sub-components (longest meshName wins)
  let bestKey = '';
  let bestEntry: { organ: OrganData; subStructure: OrganSubStructure | null } | null = null;

  for (const [key, entry] of MESH_TO_ORGAN_MAP.entries()) {
    if (cleanedLower.startsWith(key) && key.length > bestKey.length) {
      bestKey = key;
      bestEntry = entry;
    }
  }

  if (bestEntry) {
    return {
      organId: bestEntry.organ.id,
      organ: bestEntry.organ,
      canonicalMeshName: bestEntry.subStructure?.meshName ?? bestEntry.organ.meshNames[0] ?? cleaned,
      subStructure: bestEntry.subStructure,
    };
  }

  return null;
}

export function resolveObject3DToOrgan(obj: Object3D | null): ResolvedMeshSelection | null {
  let cursor: Object3D | null = obj;
  while (cursor) {
    if (cursor.name) {
      const resolved = resolveMeshNameToOrgan(cursor.name);
      if (resolved) {
        return resolved;
      }
    }
    cursor = cursor.parent;
  }
  return null;
}
