import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QuizAttemptRecord {
  id: string;
  category: 'all' | 'identify' | 'function' | 'system';
  categoryLabel: string;
  score: number;
  total: number;
  percentage: number;
  completedAt: string;
}

interface LearningStoreState {
  completedModuleIds: string[];
  quizAttempts: QuizAttemptRecord[];
  toggleModuleComplete: (moduleId: string) => void;
  markModuleComplete: (moduleId: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttemptRecord, 'id' | 'completedAt'>) => void;
  resetProgress: () => void;
}

export const useLearningStore = create<LearningStoreState>()(
  persist(
    (set) => ({
      completedModuleIds: [],
      quizAttempts: [],

      toggleModuleComplete: (moduleId) =>
        set((state) => ({
          completedModuleIds: state.completedModuleIds.includes(moduleId)
            ? state.completedModuleIds.filter((id) => id !== moduleId)
            : [...state.completedModuleIds, moduleId],
        })),

      markModuleComplete: (moduleId) =>
        set((state) => ({
          completedModuleIds: state.completedModuleIds.includes(moduleId)
            ? state.completedModuleIds
            : [...state.completedModuleIds, moduleId],
        })),

      recordQuizAttempt: (attempt) =>
        set((state) => ({
          quizAttempts: [
            {
              ...attempt,
              id: `attempt-${Date.now()}`,
              completedAt: new Date().toISOString(),
            },
            ...state.quizAttempts,
          ].slice(0, 15),
        })),

      resetProgress: () =>
        set({
          completedModuleIds: [],
          quizAttempts: [],
        }),
    }),
    {
      name: 'human-anatomy-3d-learning-progress',
    }
  )
);
