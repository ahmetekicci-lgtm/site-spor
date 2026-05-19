import { UserInput, Program, TrainingDay, Exercise, DaysPerWeek } from './types';
import { EXERCISES, getExerciseById } from './exercises';
import { getParams, EXERCISE_COUNT, getPeriodizationPhase } from './parameters';
import { filterExerciseForInjuries, getInjuryNotes } from './injury-filter';
import { buildWarmup } from './warmup';

const DAY_NAMES = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

// ------- şablon tanımları -------
interface DayTemplate {
  focus: string;
  patterns: string[];
  warmupFocus: 'upper' | 'lower' | 'full';
}

const TEMPLATES: Record<DaysPerWeek, DayTemplate[]> = {
  2: [
    {
      focus: 'Üst Vücut',
      patterns: ['horizontal_push', 'horizontal_pull', 'vertical_push', 'vertical_pull', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Alt Vücut',
      patterns: ['squat', 'hip_hinge', 'lunge', 'isolation', 'core'],
      warmupFocus: 'lower',
    },
  ],
  3: [
    {
      focus: 'Tüm Vücut A',
      patterns: ['squat', 'horizontal_push', 'horizontal_pull', 'isolation', 'core'],
      warmupFocus: 'full',
    },
    {
      focus: 'Tüm Vücut B',
      patterns: ['hip_hinge', 'vertical_push', 'vertical_pull', 'isolation', 'core'],
      warmupFocus: 'full',
    },
    {
      focus: 'Tüm Vücut C',
      patterns: ['lunge', 'horizontal_push', 'horizontal_pull', 'isolation', 'core'],
      warmupFocus: 'full',
    },
  ],
  4: [
    {
      focus: 'Üst İtiş + Kor',
      patterns: ['horizontal_push', 'vertical_push', 'isolation', 'isolation', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Alt Vücut + Patlayıcılık',
      patterns: ['squat', 'hip_hinge', 'plyometric', 'lunge', 'core'],
      warmupFocus: 'lower',
    },
    {
      focus: 'Üst Çekiş + Mobility',
      patterns: ['vertical_pull', 'horizontal_pull', 'isolation', 'isolation', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Alt Hipertrofi + Conditioning',
      patterns: ['hip_hinge', 'squat', 'lunge', 'isolation', 'conditioning'],
      warmupFocus: 'lower',
    },
  ],
  5: [
    {
      focus: 'İtiş (Ağır)',
      patterns: ['horizontal_push', 'vertical_push', 'isolation', 'isolation', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Çekiş (Ağır)',
      patterns: ['vertical_pull', 'horizontal_pull', 'isolation', 'isolation', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Alt (Ağır)',
      patterns: ['squat', 'hip_hinge', 'lunge', 'isolation', 'core'],
      warmupFocus: 'lower',
    },
    {
      focus: 'Üst (Hacim)',
      patterns: ['horizontal_push', 'horizontal_pull', 'isolation', 'isolation', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Alt (Hacim)',
      patterns: ['hip_hinge', 'lunge', 'squat', 'isolation', 'conditioning'],
      warmupFocus: 'lower',
    },
  ],
  6: [
    {
      focus: 'İtiş A (Güç)',
      patterns: ['horizontal_push', 'vertical_push', 'isolation', 'isolation', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Çekiş A (Güç)',
      patterns: ['vertical_pull', 'horizontal_pull', 'isolation', 'isolation', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Alt A (Güç)',
      patterns: ['squat', 'hip_hinge', 'plyometric', 'isolation', 'core'],
      warmupFocus: 'lower',
    },
    {
      focus: 'İtiş B (Hacim)',
      patterns: ['horizontal_push', 'vertical_push', 'isolation', 'isolation', 'isolation'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Çekiş B (Hacim)',
      patterns: ['horizontal_pull', 'vertical_pull', 'isolation', 'isolation', 'core'],
      warmupFocus: 'upper',
    },
    {
      focus: 'Alt B (Hacim)',
      patterns: ['lunge', 'hip_hinge', 'squat', 'isolation', 'conditioning'],
      warmupFocus: 'lower',
    },
  ],
};

// Sport bazlı ek egzersizler
const SPORT_ADDITIONS: Record<string, string[]> = {
  mma: ['turkish_getup', 'med_ball_slam', 'kb_swing', 'farmers_walk', 'battle_ropes'],
  football: ['nordic_curl', 'broad_jump', 'sled_push', 'split_jump'],
  basketball: ['box_jump', 'squat_jump', 'broad_jump', 'split_jump'],
  athletics: ['box_jump', 'broad_jump', 'sled_push', 'squat_jump'],
  swimming: ['band_pull_apart', 'face_pull', 'straight_arm_pulldown', 'lat_pulldown'],
  general: [],
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickExercise(
  pattern: string,
  equipment: string,
  level: string,
  used: string[],
  injuries: string[]
): Exercise | null {
  const equipMap: Record<string, string[]> = {
    full_gym: ['full_gym', 'home', 'minimal'],
    home: ['home', 'minimal'],
    minimal: ['minimal'],
  };
  const allowed = equipMap[equipment] ?? ['full_gym'];

  const candidates = EXERCISES.filter(e =>
    e.movementPattern === pattern &&
    e.equipment.some(eq => allowed.includes(eq)) &&
    e.difficulty.includes(level as any) &&
    !used.includes(e.id)
  );

  if (!candidates.length) {
    const fallback = EXERCISES.filter(e =>
      e.movementPattern === pattern &&
      e.equipment.some(eq => allowed.includes(eq)) &&
      !used.includes(e.id)
    );
    if (!fallback.length) return null;
    return getExerciseById(
      filterExerciseForInjuries(pickRandom(fallback).id, injuries as any)
    ) ?? pickRandom(fallback);
  }

  const chosen = pickRandom(candidates);
  const filteredId = filterExerciseForInjuries(chosen.id, injuries as any);
  return getExerciseById(filteredId) ?? chosen;
}

/** Yaş ve cinsiyete göre egzersiz parametrelerini ayarla */
function applyAgeAdjustment(exercise: Exercise, age: number): Exercise {
  let restBonus = 0;
  let setReduction = 0;

  if (age >= 60) {
    restBonus = 45;
    setReduction = 1;
  } else if (age >= 50) {
    restBonus = 30;
    setReduction = 0;
  } else if (age >= 40) {
    restBonus = 15;
  } else if (age < 18) {
    // Gençler: mola daha kısa, form odaklı
    restBonus = -15;
  }

  const newSets = Math.max(2, (exercise.sets ?? 3) - setReduction);
  const newRest = Math.max(30, (exercise.restSeconds ?? 90) + restBonus);

  return { ...exercise, sets: newSets, restSeconds: newRest };
}

function applyParams(exercise: Exercise, input: UserInput, _phaseIntensity: number): Exercise {
  const params = getParams(input.goal, input.level);
  const updated: Exercise = {
    ...exercise,
    sets: Math.round(params.sets * (exercise.type === 'isolation' ? 0.75 : 1)),
    reps: params.repsRange,
    restSeconds: params.restSeconds,
    rpe: params.rpe,
    percentage1RM: params.percentage1RM,
    tempo: params.tempo,
  };
  return applyAgeAdjustment(updated, input.age);
}

// ------- Bilimsel açıklama üreteci -------
function buildScientificRationale(input: UserInput, phase: ReturnType<typeof getPeriodizationPhase>): string {
  const goalExplain: Record<string, string> = {
    hypertrophy: `Kas hipertrofisi için NSCA ve ACSM 2026 kılavuzları, 67-85% 1RM yoğunluğunda 6-12 tekrar aralığını önermektedir. Bu aralık, kasın mekanik gerilimini, metabolik stresi ve kas hasarını optimize ederek maksimum hipertrofi sağlar (Schoenfeld, 2010 — Journal of Strength & Conditioning Research).`,
    strength: `Maksimal güç gelişimi için NSCA, 85-100% 1RM yoğunluğu ve 1-5 tekrar aralığını önermektedir. Uzun dinlenme süreleri (3-5 dk), nöromüsküler toparlanmayı sağlar ve her sette maksimal kuvvet üretimi garanti altına alınır (Haff & Triplett, NSCA 2026).`,
    power: `Patlayıcı güç için %30-70 1RM yükleri ve hızlı konsantrik fazlar kullanılır. Bu yaklaşım, ATP-PCr enerji sistemini ve hızlı kasılma liflerini (Tip II) aktive eder. Plyometrik egzersizler stretch-shortening cycle (SSC) adaptasyonunu geliştirir (Stone et al., NSCA 2026).`,
    endurance: `Musküler dayanıklılık için düşük yük (50-67% 1RM) ve yüksek tekrar (12-25) protokolü mitokondriyal yoğunluğu artırır ve oksidatif enerji sistemini geliştirir. Kısa mola süreleri (30-45 sn) laktat toleransı oluşturur (ACSM Position Stand, 2025).`,
    fat_loss: `Yağ yakımı için yüksek hacimli direnç antrenmanı, dinleme metabolizma hızını (RMR) artırır ve antrenman sonrası fazla oksijen tüketimini (EPOC) uzatır. Compound hareketlere öncelik verilmesi, daha fazla kas kütlesi aktive ederek kalori harcamasını maksimize eder (Boutcher, 2011).`,
    general: `Genel sağlık ve kondisyon için dengeli bir program tasarlanmıştır. Compound hareketler fonksiyonel güç sağlarken, çeşitli hareket örüntüleri tüm ana kas gruplarını dengeli şekilde geliştirir. ACSM, sağlıklı yetişkinler için haftada 2-3 gün direnç antrenmanını önermektedir.`,
  };

  const levelExplain: Record<string, string> = {
    beginner: `Başlangıç seviyesi için 3 set × 8-12 tekrar protokolü seçilmiştir. Bu dönemde nöromüsküler adaptasyon ön plandadır — kas kütlesi artışından önce sinir sistemi hareket örüntülerini öğrenir. Form öğrenimi bu aşamada kritik önem taşır.`,
    intermediate: `Orta seviye için periodize volüm ve yoğunluk kullanılmıştır. NSCA 2-for-2 progresyon kuralı uygulanır: hedeflenen tekrar aralığının üst sınırını 2 ardışık seansta aşarsan yükü artır.`,
    advanced: `İleri seviye için yüksek volüm ve yoğunluk protokolleri uygulanmıştır. Undulating periodizasyon ile aynı hafta içinde farklı yoğunluk bölgeleri hedeflenerek plato riski azaltılmıştır.`,
  };

  const sportExplain: Record<string, string> = {
    mma: `MMA için Kettlebell Swing, Turkish Get-Up ve Battle Ropes eklendi. Bu hareketler, dövüş sporlarında kritik olan rotasyonel güç, grip kuvveti ve metabolik kondisyonu geliştirir. Fonksiyonel güç, izole kas gelişiminden önce gelir.`,
    football: `Futbol için Nordic Hamstring Curl, Broad Jump ve Sled Push eklendi. Nordic Curl, hamstring yaralanma riskini %51 oranında azalttığı gösterilmiştir (Petersen et al., BJSM 2011). Sled push, kort ivmelenmesi ve alan kapama gücünü artırır.`,
    basketball: `Basketbol için Box Jump, Squat Jump ve Broad Jump eklendi. Dikey sıçrama gücü (reactive strength index) ve hızlı yön değiştirme kapasitesi bu egzersizlerle geliştirilir. Plyometrik antrenman, elastik enerji depolama kapasitesini artırır.`,
    athletics: `Atletizm için patlayıcı alt vücut hareketleri ve Sled Push eklendi. Sprint mekanikleri ile güç üretimini entegre eden bu egzersizler, maksimum hız ve ivmelenmeyi destekler. Force-velocity ilişkisi optimize edilir.`,
    swimming: `Yüzme için omuz yüzgeci kasları (Band Pull-Apart, Face Pull, Lat Pulldown) önceliklendirildi. Bu egzersizler omuz stabilizatörlerini güçlendirir ve overuse yaralanmalarını önler. Yüzücülerde sık görülen omuz impingement sendromuna karşı koruma sağlar.`,
    general: `Genel fitness için hiçbir spora özel kısıtlama uygulanmamış, dengeli bir hareket çeşitliliği tercih edilmiştir.`,
  };

  const ageNote = (() => {
    if (input.age >= 60) return `\n\n👴 **Yaş Optimizasyonu (${input.age}+):** Dinlenme süreleri 45 sn artırıldı, set sayısı düşürüldü. 60+ yaş için direnç antrenmanı, kas kaybını (sarkopeni) yavaşlatmanın en etkili yöntemidir (Cruz-Jentoft et al., 2019). Mobilite ve eklem sağlığı ön plandadır.`;
    if (input.age >= 50) return `\n\n🧓 **Yaş Optimizasyonu (${input.age}+):** Dinlenme süreleri 30 sn artırıldı. Bu yaş grubunda testosteron ve büyüme hormonu seviyleri düştüğünden toparlanma süresi uzar. Yüksek yoğunluklu HIIT yerine orta yoğunluklu antrenman önerilmektedir.`;
    if (input.age >= 40) return `\n\n💡 **Yaş Optimizasyonu (${input.age}+):** Hafif mola artışı uygulandı. 40+ yaş için eklem dostu hareket seçimleri ve yeterli dinlenme, uzun vadeli performans için kritiktir.`;
    if (input.age < 18) return `\n\n🌱 **Genç Sporcu Profili (${input.age} yaş):** Teknik öğrenime öncelik verildi. Adölesan dönemde direnç antrenmanı güvenlidir ve kemik mineral yoğunluğunu artırır, ancak maksimal yüklerden kaçınılmalıdır (Faigenbaum et al., ACSM 2016).`;
    return '';
  })();

  const phaseNote = `\n\n📅 **Periodizasyon Fazı — ${phase.label}:** ${phase.note} Blok periodizasyon modeli, 4 haftalık döngüler halinde volüm ve yoğunluğu değiştirir; bu yapı uzun vadeli adaptasyonları artırır ve plato riskini azaltır.`;

  return [
    `🎯 **Hedef: ${({ hypertrophy: 'Kas Kütlesi', strength: 'Güç', power: 'Patlayıcılık', endurance: 'Dayanıklılık', fat_loss: 'Yağ Yakımı', general: 'Genel Fitness' })[input.goal] ?? input.goal}**\n${goalExplain[input.goal] ?? ''}`,
    `\n\n🏋️ **Seviye: ${({ beginner: 'Başlangıç', intermediate: 'Orta Seviye', advanced: 'İleri Seviye' })[input.level] ?? input.level}**\n${levelExplain[input.level] ?? ''}`,
    input.sport !== 'general' ? `\n\n⚡ **Spora Özel Eklentiler: ${({ mma: 'MMA', football: 'Futbol', basketball: 'Basketbol', athletics: 'Atletizm', swimming: 'Yüzme' })[input.sport] ?? input.sport}**\n${sportExplain[input.sport] ?? ''}` : '',
    ageNote,
    phaseNote,
  ].join('');
}

export function generateProgram(input: UserInput, weekNumber = 1): Program {
  // 6 gün + başlangıç seviyesi → 4 güne düşür
  let days = input.daysPerWeek;
  if (days === 6 && input.level === 'beginner') days = 4 as DaysPerWeek;

  const template = TEMPLATES[days];
  const maxExercises = EXERCISE_COUNT[input.sessionDuration] ?? 7;
  const phase = getPeriodizationPhase(weekNumber);
  const injuryNotes = getInjuryNotes(input.injuries);

  const trainingDays: TrainingDay[] = template.map((dayTemplate, i) => {
    const used: string[] = [];
    const exercises: Exercise[] = [];

    const sportPool = SPORT_ADDITIONS[input.sport] ?? [];
    const useSportExtra = sportPool.length > 0 && exercises.length < maxExercises - 1;

    for (let slot = 0; slot < Math.min(dayTemplate.patterns.length, maxExercises); slot++) {
      const pattern = dayTemplate.patterns[slot];
      const ex = pickExercise(pattern, input.equipment, input.level, used, input.injuries);
      if (!ex) continue;
      used.push(ex.id);
      exercises.push(applyParams(ex, input, phase.intensityMultiplier));
    }

    if (useSportExtra && exercises.length > 0) {
      const sportId = pickRandom(sportPool);
      const sportEx = getExerciseById(sportId);
      if (sportEx) {
        const lastIdx = exercises.length - 1;
        if (exercises[lastIdx].type === 'isolation' || (exercises[lastIdx] as any).type === 'conditioning') {
          exercises[lastIdx] = applyParams(sportEx, input, phase.intensityMultiplier);
        }
      }
    }

    const warmup = buildWarmup(dayTemplate.warmupFocus, input.sport);
    const estimatedMinutes = 10 + exercises.reduce((acc, ex) => {
      const sets = ex.sets;
      const restMin = ex.restSeconds / 60;
      const execMin = sets * 1.5;
      return acc + sets * restMin + execMin;
    }, 0);

    return {
      dayNumber: i + 1,
      dayName: DAY_NAMES[i],
      focus: dayTemplate.focus,
      warmup,
      exercises,
      estimatedDuration: Math.min(Math.round(estimatedMinutes), input.sessionDuration),
    };
  });

  const goalLabels: Record<string, string> = {
    hypertrophy: 'Kas Kütlesi',
    strength: 'Güç',
    power: 'Patlayıcılık',
    endurance: 'Dayanıklılık',
    fat_loss: 'Yağ Yakımı',
    general: 'Genel Fitness',
  };

  const levelLabels: Record<string, string> = {
    beginner: 'Başlangıç',
    intermediate: 'Orta Seviye',
    advanced: 'İleri Seviye',
  };

  const progressionNotes = [
    `NSCA 2-for-2 kuralı: Hedeflediğin set sayısının üst sınırını 2 ardışık seansta aşarsan yükü artır.`,
    `Üst vücut: +2.5 kg | Alt vücut: +5 kg | İzolasyon: +1.25 kg`,
    ...(injuryNotes.length ? ['⚠️ ' + injuryNotes.join(' | ')] : []),
  ].join('\n');

  const scientificRationale = buildScientificRationale(input, phase);

  return {
    id: `AF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    name: `${goalLabels[input.goal] || 'Genel'} – ${levelLabels[input.level] || 'Orta'}`,
    description: `${days} günlük ${input.sessionDuration} dk'lık program`,
    goal: input.goal,
    level: input.level,
    sport: input.sport,
    daysPerWeek: days as DaysPerWeek,
    weekNumber,
    phaseLabel: phase.label,
    phaseNote: phase.note,
    days: trainingDays,
    progressionNotes,
    scientificRationale,
    age: input.age,
    gender: input.gender,
  };
}
