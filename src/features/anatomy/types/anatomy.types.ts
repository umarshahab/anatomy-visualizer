export type Gender = 'male' | 'female';

export type BodySystemId =
  | 'skeletal'
  | 'muscular'
  | 'nervous'
  | 'cardiovascular'
  | 'respiratory'
  | 'digestive'
  | 'urinary'
  | 'endocrine'
  | 'lymphatic'
  | 'integumentary'
  | 'reproductive'
  | 'sensory';

export type AnatomyLayerId = 'skin' | 'muscular' | 'skeletal' | 'internal_organs';

export type AnimationClipName = 'Heartbeat' | 'Breathing';

export type CameraPresetView = 'front' | 'side' | 'back' | 'three_quarter';

export type ModelLoadingStatus = 'idle' | 'loading' | 'ready' | 'error';

export type OrganModelGroupKey = 'heart' | 'lungs' | 'brain' | 'digestive';

export interface AnatomyLayerDefinition {
  id: AnatomyLayerId;
  name: string;
  scientificLabel: string;
  description: string;
  availableInPoC: boolean;
}

export interface OrganSubStructure {
  meshName: string;
  name: string;
  scientificName: string;
  summary: string;
}

export interface ScientificReference {
  title: string;
  authorsOrSource: string;
  editionOrYear: string;
}

export interface OrganCameraFocus {
  target: [number, number, number];
  cameraOffset: [number, number, number];
}

export interface OrganData {
  id: string;
  slug: string;
  name: string;
  scientificName: string;
  englishName: string;
  systems: BodySystemId[];
  modelGroup: OrganModelGroupKey | null;
  glbPath: string | null;
  meshNames: string[];
  subStructures: OrganSubStructure[];
  models: {
    male: boolean;
    female: boolean;
  };
  animations: AnimationClipName[];
  shortSummary: string;
  description: string;
  location: string;
  functions: string[];
  structures: {
    name: string;
    scientificName?: string;
    detail: string;
  }[];
  workingMechanism: string[];
  organRelationships: {
    organId: string;
    organName: string;
    relation: string;
  }[];
  relatedOrgans: string[];
  clinicalOrEducationalFacts: string[];
  cameraFocus?: OrganCameraFocus;
  references: ScientificReference[];
}

export interface BodySystemData {
  id: BodySystemId;
  number: number;
  name: string;
  scientificName: string;
  englishName: string;
  shortDescription: string;
  overview: string;
  mainFunctions: string[];
  keyOrgans: {
    name: string;
    scientificName: string;
    organSlug?: string;
    has3DModel: boolean;
  }[];
  interSystemRelationships: string;
  has3DPoCModels: boolean;
  accentColor: string;
}

export interface LearningModule {
  id: string;
  title: string;
  category: 'identify' | 'function' | 'system';
  categoryLabel: string;
  systemId: BodySystemId;
  estimatedMinutes: number;
  level: 'Dasar' | 'Menengah';
  summary: string;
  keyPoints: string[];
  contentSections: {
    heading: string;
    body: string;
  }[];
  relatedOrganSlugs: string[];
}

export interface QuizQuestion {
  id: string;
  category: 'identify' | 'function' | 'system';
  categoryLabel: string;
  question: string;
  anatomicalHint?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedOrganSlug?: string;
}
