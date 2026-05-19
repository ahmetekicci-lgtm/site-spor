export type Goal = 'hypertrophy' | 'strength' | 'endurance' | 'fat_loss' | 'power' | 'general';
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Sport = 'mma' | 'football' | 'basketball' | 'athletics' | 'swimming' | 'general';
export type Equipment = 'full_gym' | 'home' | 'minimal';
export type DaysPerWeek = 2 | 3 | 4 | 5 | 6;
export type SessionDuration = 30 | 45 | 60 | 90;
export type InjuryZone = 'shoulder' | 'knee' | 'lower_back' | 'wrist' | 'neck' | 'ankle';
export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'quads' | 'hamstrings' | 'glutes' | 'biceps' | 'triceps' | 'core' | 'calves' | 'full_body';
export type MovementPattern = 'horizontal_push' | 'horizontal_pull' | 'vertical_push' | 'vertical_pull' | 'hip_hinge' | 'squat' | 'lunge' | 'carry' | 'rotation' | 'plyometric' | 'isolation' | 'core' | 'conditioning';
export type ExerciseType = 'compound' | 'isolation' | 'plyometric' | 'cardio' | 'mobility' | 'sport_specific';
export type Gender = 'male' | 'female' | 'other';

export interface UserInput {
  goal: Goal;
  level: Level;
  sport: Sport;
  daysPerWeek: DaysPerWeek;
  sessionDuration: SessionDuration;
  equipment: Equipment;
  injuries: InjuryZone[];
  age: number;
  gender: Gender;
}

export interface Exercise {
  id: string;
  name: string;
  nameTr: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  movementPattern: MovementPattern;
  type: ExerciseType;
  equipment: Equipment[];
  difficulty: Level[];
  sets: number;
  reps: string;
  restSeconds: number;
  tempo?: string;
  rpe?: number;
  percentage1RM?: string;
  tips: string[];
  alternatives: string[];
}

export interface WarmupProtocol {
  general: string[];
  specific: string[];
}

export interface TrainingDay {
  dayNumber: number;
  dayName: string;
  focus: string;
  warmup: WarmupProtocol;
  exercises: Exercise[];
  estimatedDuration: number;
}

export interface Program {
  id: string;
  name: string;
  description: string;
  goal: Goal;
  level: Level;
  sport: Sport;
  daysPerWeek: DaysPerWeek;
  weekNumber: number;
  phaseLabel: string;
  phaseNote: string;
  days: TrainingDay[];
  progressionNotes: string;
  scientificRationale: string;
  age?: number;
  gender?: Gender;
}
