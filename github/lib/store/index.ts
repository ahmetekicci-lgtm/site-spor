'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Program } from '../engine/types';

export interface OnboardingData {
  age: number;
  gender: string | null;
  goal: string | null;
  level: string | null;
  sport: string | null;
  days: number;
  duration: number;
  equipment: string | null;
  injury: boolean;
  injuryRegions: string[];
  notes: string;
}

const defaultOnboarding: OnboardingData = {
  age: 25,
  gender: null,
  goal: null,
  level: null,
  sport: null,
  days: 4,
  duration: 60,
  equipment: null,
  injury: false,
  injuryRegions: [],
  notes: '',
};

interface AppState {
  // Onboarding
  onboarding: OnboardingData;
  updateOnboarding: (key: keyof OnboardingData, value: any) => void;
  resetOnboarding: () => void;

  // Program
  currentProgram: Program | null;
  setCurrentProgram: (p: Program) => void;
  savedPrograms: Program[];
  saveProgram: (p: Program) => void;
  deleteProgram: (id: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      onboarding: defaultOnboarding,
      updateOnboarding: (key, value) =>
        set(s => ({ onboarding: { ...s.onboarding, [key]: value } })),
      resetOnboarding: () => set({ onboarding: defaultOnboarding }),

      currentProgram: null,
      setCurrentProgram: (p) => set({ currentProgram: p }),

      savedPrograms: [],
      saveProgram: (p) =>
        set(s => ({
          savedPrograms: [p, ...s.savedPrograms.filter(sp => sp.id !== p.id)],
        })),
      deleteProgram: (id) =>
        set(s => ({ savedPrograms: s.savedPrograms.filter(p => p.id !== id) })),
    }),
    {
      name: 'a-forge-store',
      partialize: (state) => ({
        savedPrograms: state.savedPrograms,
        currentProgram: state.currentProgram,
      }),
    }
  )
);
