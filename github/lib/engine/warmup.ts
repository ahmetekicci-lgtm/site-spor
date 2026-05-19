import { Sport } from './types';

export interface WarmupProtocol {
  general: string[];
  specific: string[];
}

const GENERAL_WARMUP = [
  '3-5 dk hafif kardio (jumping jacks, hafif koşu veya bisiklet)',
  'Bacak sallama – öne/arkaya × 10 her bacak',
  'Kol çemberleri – ileri/geri × 10',
  'Torso rotasyonları × 10 her yön',
  'İnchworm × 5',
  'Bant pull-apart × 15',
];

const LOWER_WARMUP = [
  'Vücut ağırlıklı squat × 10',
  'Yürüyen lunge × 8 her bacak',
  'Bacak sallama yanlara × 10 her bacak',
  'Kalça 90/90 streç',
  'Gluteus aktivasyon – clamshell × 12',
  'Rampa setleri: çalışma ağırlığına 2-3 sette çık',
];

const UPPER_WARMUP = [
  'Bant pull-apart × 15',
  'Bant dislocate × 10',
  'Şınav × 10',
  'Skapular şınav × 10',
  'Dış rotasyon bantla × 10 her kol',
  'Rampa setleri: çalışma ağırlığına 2-3 sette çık',
];

const SPORT_WARMUP: Record<Sport, string[]> = {
  mma: [
    'Gölge boks 2 raund (1 dk)',
    'Sprawl drili × 10',
    'Kalça kaçış drili × 10',
    'Boyun mobilite çemberleri',
  ],
  football: [
    'Dinamik sprint – 10m × 4',
    'Çeviklik merdiveni',
    'High knees + butt kicks × 20m',
    'Lateral shuffle × 10m',
  ],
  basketball: [
    'Atlama ipi 1-2 dk',
    'Lateral kayış × 10m',
    'Hızlı ayak drilleri',
    'Hafif sıçrama drili × 10',
  ],
  athletics: [
    'A-skip × 20m',
    'B-skip × 20m',
    'Butt kicks × 20m',
    'High knees × 20m',
    'Stride × 60m × 2',
  ],
  swimming: [
    'Bant pull-apart × 15',
    'Omuz çemberleri',
    'Torasik rotasyon × 10 her yön',
    'Streamline core – flutter kicks × 20',
  ],
  general: [],
};

export function buildWarmup(focus: 'upper' | 'lower' | 'full', sport: Sport): WarmupProtocol {
  const specific = focus === 'upper' ? UPPER_WARMUP : LOWER_WARMUP;
  const sportExtras = SPORT_WARMUP[sport] ?? [];
  return {
    general: GENERAL_WARMUP,
    specific: [...specific, ...sportExtras],
  };
}
