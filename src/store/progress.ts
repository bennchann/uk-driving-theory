import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { HazardResult, MockResult, QuestionStat } from '../lib/types';
import { updateStat } from '../lib/spacedRepetition';

export type ThemePref = 'light' | 'dark' | 'system';

export interface Settings {
  theme: ThemePref;
}

interface ProgressState {
  stats: Record<string, QuestionStat>;
  mocks: MockResult[];
  hazards: HazardResult[];
  settings: Settings;

  recordAnswer: (questionId: string, correct: boolean) => void;
  recordMock: (result: MockResult) => void;
  recordHazard: (result: HazardResult) => void;
  setTheme: (theme: ThemePref) => void;
  resetProgress: () => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      stats: {},
      mocks: [],
      hazards: [],
      settings: { theme: 'system' },

      recordAnswer: (questionId, correct) =>
        set((s) => ({
          stats: {
            ...s.stats,
            [questionId]: updateStat(s.stats[questionId], correct),
          },
        })),

      recordMock: (result) => set((s) => ({ mocks: [result, ...s.mocks].slice(0, 50) })),

      recordHazard: (result) =>
        set((s) => ({ hazards: [result, ...s.hazards].slice(0, 100) })),

      setTheme: (theme) => set((s) => ({ settings: { ...s.settings, theme } })),

      resetProgress: () => set({ stats: {}, mocks: [], hazards: [] }),
    }),
    {
      name: 'uk-theory-progress',
      version: 1,
    },
  ),
);
