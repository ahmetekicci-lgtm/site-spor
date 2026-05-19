import { Goal, Level } from './types';

interface TrainingParams {
  sets: number;
  repsRange: string;
  restSeconds: number;
  rpe: number;
  percentage1RM: string;
  tempo?: string;
}

// NSCA & ACSM 2026 kılavuzlarına göre parametreler
const PARAMS: Record<Goal, Record<Level, TrainingParams>> = {
  hypertrophy: {
    beginner:     { sets: 3, repsRange: '8-12', restSeconds: 75,  rpe: 7, percentage1RM: '60-70%', tempo: '2-0-2-0' },
    intermediate: { sets: 4, repsRange: '6-12', restSeconds: 90,  rpe: 8, percentage1RM: '67-80%', tempo: '2-0-2-0' },
    advanced:     { sets: 5, repsRange: '6-12', restSeconds: 105, rpe: 9, percentage1RM: '67-85%', tempo: '2-0-2-0' },
  },
  strength: {
    beginner:     { sets: 3, repsRange: '8-12', restSeconds: 120, rpe: 7, percentage1RM: '60-70%', tempo: '2-0-1-0' },
    intermediate: { sets: 4, repsRange: '4-6',  restSeconds: 180, rpe: 8, percentage1RM: '80-85%', tempo: '2-0-1-0' },
    advanced:     { sets: 5, repsRange: '1-5',  restSeconds: 300, rpe: 9, percentage1RM: '85-100%', tempo: '2-0-1-0' },
  },
  power: {
    beginner:     { sets: 3, repsRange: '5-6', restSeconds: 120, rpe: 7, percentage1RM: '30-60%' },
    intermediate: { sets: 4, repsRange: '3-5', restSeconds: 150, rpe: 8, percentage1RM: '50-70%' },
    advanced:     { sets: 5, repsRange: '1-3', restSeconds: 240, rpe: 9, percentage1RM: '30-70%' },
  },
  endurance: {
    beginner:     { sets: 2, repsRange: '12-15', restSeconds: 45, rpe: 6, percentage1RM: '50-60%', tempo: '2-0-2-0' },
    intermediate: { sets: 3, repsRange: '15-20', restSeconds: 45, rpe: 7, percentage1RM: '50-67%', tempo: '2-0-2-0' },
    advanced:     { sets: 4, repsRange: '15-25', restSeconds: 30, rpe: 8, percentage1RM: '<67%',   tempo: '2-0-2-0' },
  },
  fat_loss: {
    beginner:     { sets: 3, repsRange: '10-15', restSeconds: 60, rpe: 7, percentage1RM: '55-65%' },
    intermediate: { sets: 4, repsRange: '8-15',  restSeconds: 45, rpe: 8, percentage1RM: '60-75%' },
    advanced:     { sets: 4, repsRange: '8-12',  restSeconds: 45, rpe: 9, percentage1RM: '65-80%' },
  },
  general: {
    beginner:     { sets: 3, repsRange: '10-12', restSeconds: 75, rpe: 6, percentage1RM: '60-70%' },
    intermediate: { sets: 3, repsRange: '8-12',  restSeconds: 90, rpe: 7, percentage1RM: '65-75%' },
    advanced:     { sets: 4, repsRange: '8-12',  restSeconds: 90, rpe: 8, percentage1RM: '70-80%' },
  },
};

// Seans süresine göre maksimum egzersiz sayısı
export const EXERCISE_COUNT: Record<number, number> = {
  30: 4,
  45: 6,
  60: 7,
  90: 9,
};

export function getParams(goal: Goal, level: Level): TrainingParams {
  return PARAMS[goal]?.[level] ?? PARAMS.general.intermediate;
}

// Periodizasyon fazı (hafta 1-4)
export function getPeriodizationPhase(week: number): {
  label: string;
  note: string;
  volumeMultiplier: number;
  intensityMultiplier: number;
} {
  switch (week % 4) {
    case 1:
      return {
        label: 'Alışma Haftası',
        note: 'Bu hafta yükleri hafif tut, forma odaklan.',
        volumeMultiplier: 1.0,
        intensityMultiplier: 0.88,
      };
    case 2:
      return {
        label: 'Yükleme I',
        note: 'Progresif aşırı yüklenme başlıyor.',
        volumeMultiplier: 1.0,
        intensityMultiplier: 0.95,
      };
    case 3:
      return {
        label: 'Yükleme II – Overreach',
        note: 'Bu hafta en zor haftan – kendini zorla.',
        volumeMultiplier: 1.1,
        intensityMultiplier: 1.0,
      };
    case 0:
    default:
      return {
        label: 'Deload – Dinlenme',
        note: 'Vücudun toparlanıyor – hafif tut, dinlen.',
        volumeMultiplier: 0.6,
        intensityMultiplier: 0.75,
      };
  }
}
