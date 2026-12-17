import type { AnatomyLayerDefinition } from '../features/anatomy/types/anatomy.types';

export const ANATOMY_LAYERS: AnatomyLayerDefinition[] = [
  {
    id: 'skin',
    name: 'Permukaan Tubuh (Kulit)',
    scientificLabel: 'Integumentum Commune',
    description: 'Siluet permukaan tubuh manusia transparan sebagai orientasi spasial posisi organ.',
    availableInPoC: true,
  },
  {
    id: 'internal_organs',
    name: 'Organ Dalam (Visera)',
    scientificLabel: 'Viscera',
    description: 'Organ vital internal pada rongga kranial, toraks, dan abdomen.',
    availableInPoC: true,
  },
  {
    id: 'skeletal',
    name: 'Sistem Rangka',
    scientificLabel: 'Systema Skeletale',
    description: 'Struktur tulang pelindung dan penopang tubuh (disiapkan untuk ekspansi Fase 6).',
    availableInPoC: false,
  },
  {
    id: 'muscular',
    name: 'Sistem Otot',
    scientificLabel: 'Systema Musculare',
    description: 'Lapisan otot rangka penggerak tubuh (disiapkan untuk ekspansi Fase 6).',
    availableInPoC: false,
  },
];

export const AVAILABLE_POC_LAYERS = ANATOMY_LAYERS.filter((layer) => layer.availableInPoC);
