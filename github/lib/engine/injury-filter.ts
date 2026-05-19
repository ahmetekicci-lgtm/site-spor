import { InjuryZone } from './types';

// Sakatlık bölgesine göre yasaklı ve alternatif egzersiz eşleşmeleri
const INJURY_RULES: Record<InjuryZone, {
  remove: string[];
  replace: Record<string, string>;
  note: string;
}> = {
  shoulder: {
    remove: ['ohp', 'behind_neck_press', 'upright_row', 'dips'],
    replace: {
      ohp: 'landmine_press',
      dips: 'tricep_pushdown',
      incline_db_press: 'floor_press',
    },
    note: 'Omuz sakatlığın için bazı hareketler değiştirildi.',
  },
  knee: {
    remove: ['back_squat', 'squat_jump', 'box_jump', 'split_jump', 'walking_lunge'],
    replace: {
      back_squat: 'leg_press',
      squat_jump: 'glute_bridge',
      box_jump: 'hip_thrust',
      walking_lunge: 'step_up',
      split_jump: 'step_up',
    },
    note: 'Diz sakatlığın için atlama hareketleri çıkarıldı.',
  },
  lower_back: {
    remove: ['deadlift', 'good_morning', 'barbell_row'],
    replace: {
      deadlift: 'trap_bar_dl',
      good_morning: 'rdl',
      barbell_row: 'chest_supported_row',
    },
    note: 'Bel sakatlığın için aksiyel yüklenme azaltıldı.',
  },
  wrist: {
    remove: ['barbell_curl', 'ohp'],
    replace: {
      barbell_curl: 'hammer_curl',
      ohp: 'db_ohp',
      bench_press: 'db_bench',
    },
    note: 'Bilek için EZ bar ve nötr tutuş kullanıldı.',
  },
  neck: {
    remove: ['barbell_shrug', 'behind_neck_press'],
    replace: {
      barbell_shrug: 'db_ohp',
    },
    note: 'Boyun sakatlığın için boyun yüklenmeler çıkarıldı.',
  },
  ankle: {
    remove: ['box_jump', 'squat_jump', 'broad_jump', 'split_jump', 'standing_calf', 'walking_lunge'],
    replace: {
      box_jump: 'hip_thrust',
      squat_jump: 'glute_bridge',
      broad_jump: 'sled_push',
      standing_calf: 'seated_calf',
      walking_lunge: 'step_up',
    },
    note: 'Ayak bileği için atlama ve koşu bazlı hareketler değiştirildi.',
  },
};

// Egzersiz ID'sini sakatlık filtrelerinden geçir
export function filterExerciseForInjuries(
  exerciseId: string,
  injuries: InjuryZone[]
): string {
  let id = exerciseId;
  for (const zone of injuries) {
    const rule = INJURY_RULES[zone];
    if (!rule) continue;
    if (rule.remove.includes(id)) {
      id = rule.replace[id] ?? id;
    }
  }
  return id;
}

// Tüm sakatlık notlarını getir
export function getInjuryNotes(injuries: InjuryZone[]): string[] {
  return injuries
    .map(z => INJURY_RULES[z]?.note)
    .filter(Boolean) as string[];
}
