'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Badge, Button, Icon, PageShell } from '@/components/ui';
import { useStore } from '@/lib/store';
import { generateProgram } from '@/lib/engine/generator';
import type { UserInput, Goal, Level, Sport, Equipment, SessionDuration, DaysPerWeek, Gender } from '@/lib/engine/types';

const STEPS = [
  { num: '01', title: 'Seni Tanıyalım', sub: 'Yaşın ve cinsiyetin program parametrelerini optimize eder.' },
  { num: '02', title: 'Hedefin Ne?', sub: 'Programın çekirdek mantığını bu seçer.' },
  { num: '03', title: 'Deneyim Seviyen?', sub: 'Volüm ve zorluk buna göre kalibre edilir.' },
  { num: '04', title: 'Spesifik Spor?', sub: 'Spora özel atletik hareketler eklenir.' },
  { num: '05', title: 'Antrenman Detayları', sub: 'Haftalık ritmini ve ekipmanını belirle.' },
  { num: '06', title: 'Kısıtlamalar', sub: 'Sakatlık ve özel notlar — güvenlik filtresi.' },
];

const GOALS = [
  { id: 'hypertrophy', icon: 'dumbbell', t: 'Kas Kütlesi', d: 'Hipertrofi odaklı, yüksek volüm' },
  { id: 'fat_loss', icon: 'flame', t: 'Yağ Yakımı', d: 'Yüksek yoğunluk, kompozisyon' },
  { id: 'strength', icon: 'bolt', t: 'Güç & Patlayıcılık', d: 'Düşük tekrar, yüksek yük' },
  { id: 'endurance', icon: 'heart', t: 'Dayanıklılık', d: 'Kardio + metabolik' },
  { id: 'general', icon: 'target', t: 'Genel Fitness', d: 'Dengeli, sürdürülebilir' },
];

const LEVELS = [
  { id: 'beginner', t: 'Başlangıç', r: '0–6 ay', d: 'Temel hareket öğrenimi, hafif yük, yüksek frekans.', bars: [1, 0, 0] },
  { id: 'intermediate', t: 'Orta Seviye', r: '6 ay – 2 yıl', d: 'Periodizasyon, hareket çeşitliliği, dengeli volüm.', bars: [1, 1, 0] },
  { id: 'advanced', t: 'İleri Seviye', r: '2+ yıl', d: 'Yüksek volüm, ileri teknikler, spesifik hipertrofi.', bars: [1, 1, 1] },
];

const SPORTS = [
  { id: 'mma', icon: 'fist', t: 'MMA / Dövüş', d: 'Patlayıcılık, kor, mobility' },
  { id: 'football', icon: 'ball', t: 'Futbol', d: 'Sprint, alt vücut, denge' },
  { id: 'basketball', icon: 'basketball', t: 'Basketbol', d: 'Sıçrama, çeviklik, üst kuvvet' },
  { id: 'athletics', icon: 'run', t: 'Atletizm', d: 'Hız, kondisyon, plyometri' },
  { id: 'swimming', icon: 'swim', t: 'Yüzme', d: 'Kürek, sırt, omuz mobility' },
  { id: 'general', icon: 'spark', t: 'Yok / Genel', d: 'Spora özel ek hareket yok' },
];

const DURATIONS = [
  { v: 30, t: '30 dk', d: 'Hızlı seans' },
  { v: 45, t: '45 dk', d: 'Standart' },
  { v: 60, t: '60 dk', d: 'Önerilen' },
  { v: 90, t: '90 dk', d: 'Yoğun' },
];

const EQUIPMENTS = [
  { id: 'full_gym', icon: 'building', t: 'Tam Salon', d: 'Tüm makineler, serbest ağırlık, kablolu' },
  { id: 'home', icon: 'home', t: 'Ev Setup', d: 'Dumbbell + bench + kettlebell' },
  { id: 'minimal', icon: 'tools', t: 'Minimal Ekipman', d: 'Bant, vücut ağırlığı, hafif dumbbell' },
];

const INJURY_REGIONS = [
  { id: 'shoulder', t: 'Omuz' },
  { id: 'knee', t: 'Diz' },
  { id: 'lower_back', t: 'Bel' },
  { id: 'wrist', t: 'Bilek' },
  { id: 'neck', t: 'Boyun' },
  { id: 'ankle', t: 'Ayak Bileği' },
];

const GENDERS = [
  { id: 'male', t: 'Erkek', icon: '♂' },
  { id: 'female', t: 'Kadın', icon: '♀' },
  { id: 'other', t: 'Belirtmek İstemiyorum', icon: '—' },
];

const GOAL_LABELS: Record<string, string> = {
  hypertrophy: 'Kas Kütlesi',
  fat_loss: 'Yağ Yakımı',
  strength: 'Güç & Patlayıcılık',
  endurance: 'Dayanıklılık',
  general: 'Genel Fitness',
};
const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Başlangıç',
  intermediate: 'Orta Seviye',
  advanced: 'İleri Seviye',
};
const SPORT_LABELS: Record<string, string> = {
  mma: 'MMA',
  football: 'Futbol',
  basketball: 'Basketbol',
  athletics: 'Atletizm',
  swimming: 'Yüzme',
  general: 'Genel',
};
const EQUIP_LABELS: Record<string, string> = {
  full_gym: 'Tam Salon',
  home: 'Ev Setup',
  minimal: 'Minimal',
};
const GENDER_LABELS: Record<string, string> = {
  male: 'Erkek',
  female: 'Kadın',
  other: 'Belirtilmedi',
};

const DAY_LABELS = ['Az', '', 'Orta', '', 'Yoğun'];
const TOTAL_STEPS = 6;

export default function OnboardingPage() {
  const router = useRouter();
  const { onboarding, updateOnboarding, setCurrentProgram } = useStore();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<'right' | 'left'>('right');

  const canNext = () => {
    if (step === 0) return onboarding.gender !== null && onboarding.age >= 10 && onboarding.age <= 100;
    if (step === 1) return onboarding.goal != null;
    if (step === 2) return onboarding.level != null;
    if (step === 3) return onboarding.sport != null;
    if (step === 4) return onboarding.equipment != null;
    return true;
  };

  const next = () => {
    if (step === TOTAL_STEPS - 1) {
      const input: UserInput = {
        goal: (onboarding.goal ?? 'general') as Goal,
        level: (onboarding.level ?? 'beginner') as Level,
        sport: (onboarding.sport ?? 'general') as Sport,
        daysPerWeek: onboarding.days as DaysPerWeek,
        sessionDuration: onboarding.duration as SessionDuration,
        equipment: (onboarding.equipment ?? 'full_gym') as Equipment,
        injuries: onboarding.injuryRegions as any[],
        age: onboarding.age,
        gender: (onboarding.gender ?? 'other') as Gender,
      };
      const program = generateProgram(input);
      setCurrentProgram(program);
      router.push('/program');
      return;
    }
    setDir('right');
    setStep((s) => s + 1);
  };

  const prev = () => {
    if (step === 0) {
      router.push('/');
      return;
    }
    setDir('left');
    setStep((s) => s - 1);
  };

  const toggleRegion = (r: string) => {
    const current = onboarding.injuryRegions;
    if (current.includes(r)) {
      updateOnboarding('injuryRegions', current.filter((x) => x !== r));
    } else {
      updateOnboarding('injuryRegions', [...current, r]);
    }
  };

  return (
    <PageShell>
      <div style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Ambient bg */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          width: 800,
          height: 800,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 60%)',
          opacity: 0.18,
          pointerEvents: 'none',
        }} />

        {/* Progress bar */}
        <div style={{ position: 'relative', zIndex: 2, padding: '24px 24px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div className="font-mono" style={{ fontSize: 12, color: 'var(--text-2)', letterSpacing: '0.1em' }}>
              ADIM <span style={{ color: 'var(--accent)' }}>{STEPS[step].num}</span> / {String(TOTAL_STEPS).padStart(2, '0')}
            </div>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'none',
                border: 0,
                color: 'var(--text-3)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'Space Grotesk',
                fontSize: 13,
              }}>
                <Icon name="close" size={16} />
                Vazgeç
              </button>
            </Link>
          </div>

          <div style={{
            height: 4,
            background: 'var(--bg-2)',
            borderRadius: 999,
            overflow: 'hidden',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              width: `${((step + 1) / TOTAL_STEPS) * 100}%`,
              background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
              borderRadius: 999,
              transition: 'width 600ms var(--ease)',
              boxShadow: '0 0 20px var(--accent-glow)',
            }} />
          </div>

          {/* Step labels – hidden on very small screens */}
          <div className="onboard-step-labels" style={{ display: 'flex', marginTop: 10, gap: 8 }}>
            {STEPS.map((s, i) => (
              <div key={i} style={{
                flex: 1,
                fontFamily: 'Space Grotesk',
                fontSize: 10,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: i <= step ? 'var(--text)' : 'var(--text-3)',
                transition: 'color var(--dur)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}>
                {s.title}
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '32px 24px 24px',
          position: 'relative',
          zIndex: 2,
        }}>
          <div
            key={step}
            className={dir === 'right' ? 'anim-slide-r' : 'anim-slide-l'}
            style={{ maxWidth: 1240, width: '100%', margin: '0 auto' }}
          >
            <div style={{ marginBottom: 32 }}>
              <h1 className="font-display" style={{
                fontSize: 'clamp(32px, 6vw, 72px)',
                fontWeight: 600,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                margin: 0,
              }}>
                {STEPS[step].title}
              </h1>
              <p style={{
                color: 'var(--text-2)',
                fontSize: 16,
                marginTop: 12,
                marginBottom: 0,
                maxWidth: 560,
              }}>
                {STEPS[step].sub}
              </p>
            </div>

            {step === 0 && <StepPersonal />}
            {step === 1 && <StepGoal />}
            {step === 2 && <StepLevel />}
            {step === 3 && <StepSport />}
            {step === 4 && <StepDetails />}
            {step === 5 && <StepConstraints toggleRegion={toggleRegion} />}
          </div>
        </div>

        {/* Bottom nav */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid var(--border)',
          background: 'rgba(10,10,11,0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          position: 'relative',
          zIndex: 2,
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            maxWidth: 1240,
            margin: '0 auto',
            gap: 12,
          }}>
            <Button variant="ghost" icon="arrowLeft" onClick={prev}>
              {step === 0 ? 'Anasayfa' : 'Geri'}
            </Button>
            <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 12, alignSelf: 'center' }}>
              {step + 1} / {TOTAL_STEPS}
            </div>
            <Button
              variant="primary"
              iconAfter="arrowRight"
              glow={canNext()}
              onClick={next}
              disabled={!canNext()}
              style={{ opacity: canNext() ? 1 : 0.4, pointerEvents: canNext() ? 'auto' : 'none' }}
            >
              {step === TOTAL_STEPS - 1 ? 'Programı Oluştur' : 'Devam'}
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

/* ─── STEP 0: PERSONAL INFO ─────────────────────────────────────────────────── */
function StepPersonal() {
  const { onboarding, updateOnboarding } = useStore();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 720 }}>
      {/* Gender */}
      <div>
        <div className="uppercase-sm" style={{ marginBottom: 16 }}>— Cinsiyet</div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {GENDERS.map((g) => {
            const on = onboarding.gender === g.id;
            return (
              <button
                key={g.id}
                onClick={() => updateOnboarding('gender', g.id)}
                className={`card card-select ${on ? 'selected' : ''}`}
                style={{
                  padding: '20px 28px',
                  textAlign: 'left',
                  color: 'var(--text)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  minWidth: 160,
                  border: 'none',
                  flex: '1 1 140px',
                }}
              >
                <span style={{ fontSize: 20, color: on ? 'var(--accent)' : 'var(--text-2)' }}>{g.icon}</span>
                <div className="font-display" style={{ fontSize: 18, fontWeight: 600 }}>{g.t}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Age */}
      <div className="glass" style={{ padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <div className="uppercase-sm">— Yaş</div>
            <div className="font-display" style={{ fontSize: 32, fontWeight: 600, marginTop: 6 }}>
              <span className="tabular" style={{ color: 'var(--accent)' }}>{onboarding.age}</span>
              <span style={{ color: 'var(--text-2)', fontSize: 18, marginLeft: 8 }}>yaşında</span>
            </div>
          </div>
          <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 12 }}>10–80</div>
        </div>
        <input
          type="range"
          min={10}
          max={80}
          step={1}
          value={onboarding.age}
          onChange={(e) => updateOnboarding('age', parseInt(e.target.value))}
          className="r-slider"
          style={{ width: '100%' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, color: 'var(--text-3)' }}>
          {/* Age group hints */}
          {[
            { age: 10, label: 'Genç' },
            { age: 25, label: 'Genç Yetişkin' },
            { age: 40, label: 'Yetişkin' },
            { age: 60, label: '60+' },
            { age: 80, label: '80' },
          ].map(({ age, label }) => (
            <div key={age} style={{
              fontSize: 11,
              fontFamily: 'Space Grotesk',
              color: 'var(--text-3)',
              textAlign: 'center',
            }}>
              {label}
            </div>
          ))}
        </div>
        {onboarding.age >= 50 && (
          <div style={{
            marginTop: 16,
            padding: '10px 14px',
            background: 'rgba(0,229,160,0.06)',
            border: '1px solid rgba(0,229,160,0.2)',
            borderRadius: 8,
            fontSize: 13,
            color: 'var(--accent)',
            display: 'flex',
            gap: 8,
            alignItems: 'center',
          }}>
            <Icon name="check" size={14} />
            50+ yaş için mola süreleri ve hacim otomatik optimize edilir.
          </div>
        )}
        {onboarding.age < 18 && (
          <div style={{
            marginTop: 16,
            padding: '10px 14px',
            background: 'rgba(0,229,160,0.06)',
            border: '1px solid rgba(0,229,160,0.2)',
            borderRadius: 8,
            fontSize: 13,
            color: 'var(--accent)',
            display: 'flex',
            gap: 8,
            alignItems: 'center',
          }}>
            <Icon name="check" size={14} />
            Genç sporcu profili — teknik öğrenimi ve güvenli yüklenme önceliklidir.
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── STEP 1: GOAL ─────────────────────────────────────────────────────────── */
function StepGoal() {
  const { onboarding, updateOnboarding } = useStore();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
      {GOALS.map((g) => (
        <button
          key={g.id}
          onClick={() => updateOnboarding('goal', g.id)}
          className={`card card-select ${onboarding.goal === g.id ? 'selected' : ''}`}
          style={{
            padding: 24,
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            minHeight: 180,
            color: 'var(--text)',
            cursor: 'pointer',
            fontFamily: 'inherit',
            border: 'none',
          }}
        >
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: onboarding.goal === g.id ? 'var(--accent)' : 'var(--bg-2)',
            color: onboarding.goal === g.id ? '#04140C' : 'var(--accent)',
            display: 'grid',
            placeItems: 'center',
            transition: 'all var(--dur)',
          }}>
            <Icon name={g.icon} size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="font-display" style={{ fontSize: 19, fontWeight: 600, marginBottom: 6 }}>{g.t}</div>
            <div style={{ color: 'var(--text-2)', fontSize: 12, lineHeight: 1.5 }}>{g.d}</div>
          </div>
        </button>
      ))}
    </div>
  );
}

/* ─── STEP 2: LEVEL ────────────────────────────────────────────────────────── */
function StepLevel() {
  const { onboarding, updateOnboarding } = useStore();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
      {LEVELS.map((l, i) => (
        <button
          key={l.id}
          onClick={() => updateOnboarding('level', l.id)}
          className={`card card-select ${onboarding.level === l.id ? 'selected' : ''}`}
          style={{
            padding: 28,
            textAlign: 'left',
            color: 'var(--text)',
            cursor: 'pointer',
            fontFamily: 'inherit',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            minHeight: 240,
            border: 'none',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 11, letterSpacing: '0.1em' }}>
              SEVİYE 0{i + 1}
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}>
              {l.bars.map((b, j) => (
                <div key={j} style={{
                  width: 4,
                  height: 14 + j * 5,
                  background: b ? 'var(--accent)' : 'var(--bg-3)',
                  borderRadius: 2,
                  boxShadow: b ? '0 0 12px var(--accent-glow)' : 'none',
                }} />
              ))}
            </div>
          </div>
          <div>
            <div className="font-display" style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em' }}>{l.t}</div>
            <div className="font-mono" style={{ color: 'var(--accent)', fontSize: 12, marginTop: 4 }}>{l.r}</div>
          </div>
          <div style={{ color: 'var(--text-2)', fontSize: 13, lineHeight: 1.6, flex: 1 }}>{l.d}</div>
        </button>
      ))}
    </div>
  );
}

/* ─── STEP 3: SPORT ────────────────────────────────────────────────────────── */
function StepSport() {
  const { onboarding, updateOnboarding } = useStore();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
      {SPORTS.map((s) => (
        <button
          key={s.id}
          onClick={() => updateOnboarding('sport', s.id)}
          className={`card card-select ${onboarding.sport === s.id ? 'selected' : ''}`}
          style={{
            padding: 20,
            textAlign: 'left',
            color: 'var(--text)',
            cursor: 'pointer',
            fontFamily: 'inherit',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            minHeight: 160,
            border: 'none',
          }}
        >
          <div style={{
            color: onboarding.sport === s.id ? 'var(--accent)' : 'var(--text-2)',
            transition: 'color var(--dur)',
          }}>
            <Icon name={s.icon} size={28} stroke={1.5} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="font-display" style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>{s.t}</div>
            <div style={{ color: 'var(--text-2)', fontSize: 12, lineHeight: 1.5 }}>{s.d}</div>
          </div>
        </button>
      ))}
    </div>
  );
}

/* ─── STEP 4: DETAILS ──────────────────────────────────────────────────────── */
function StepDetails() {
  const { onboarding, updateOnboarding } = useStore();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {/* Days slider */}
      <div className="glass" style={{ padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div className="uppercase-sm">— Haftalık Sıklık</div>
            <div className="font-display" style={{ fontSize: 28, fontWeight: 600, marginTop: 6 }}>
              <span className="tabular" style={{ color: 'var(--accent)' }}>{onboarding.days}</span> gün
            </div>
          </div>
          <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 12, alignSelf: 'flex-end' }}>
            2–6 GÜN / HAFTA
          </div>
        </div>
        <input
          type="range"
          min={2}
          max={6}
          step={1}
          value={onboarding.days}
          onChange={(e) => updateOnboarding('days', parseInt(e.target.value))}
          className="r-slider"
          style={{ width: '100%' }}
        />
        <div style={{ display: 'flex', marginTop: 12, justifyContent: 'space-between', color: 'var(--text-3)' }}>
          {[2, 3, 4, 5, 6].map((n, i) => (
            <div key={n} style={{
              fontFamily: 'Space Grotesk',
              fontSize: 12,
              color: n === onboarding.days ? 'var(--accent)' : 'var(--text-3)',
              fontWeight: n === onboarding.days ? 600 : 400,
            }}>
              {n}g · {DAY_LABELS[i]}
            </div>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div>
        <div className="uppercase-sm" style={{ marginBottom: 14 }}>— Seans Süresi</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
          {DURATIONS.map((d) => (
            <button
              key={d.v}
              onClick={() => updateOnboarding('duration', d.v)}
              className={`card card-select ${onboarding.duration === d.v ? 'selected' : ''}`}
              style={{
                padding: 18,
                color: 'var(--text)',
                textAlign: 'left',
                cursor: 'pointer',
                fontFamily: 'inherit',
                border: 'none',
              }}
            >
              <div className="font-display" style={{ fontSize: 20, fontWeight: 600 }}>{d.t}</div>
              <div style={{ color: 'var(--text-2)', fontSize: 12, marginTop: 4 }}>{d.d}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Equipment */}
      <div>
        <div className="uppercase-sm" style={{ marginBottom: 14 }}>— Ekipman</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          {EQUIPMENTS.map((e) => (
            <button
              key={e.id}
              onClick={() => updateOnboarding('equipment', e.id)}
              className={`card card-select ${onboarding.equipment === e.id ? 'selected' : ''}`}
              style={{
                padding: 20,
                color: 'var(--text)',
                textAlign: 'left',
                cursor: 'pointer',
                fontFamily: 'inherit',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                border: 'none',
              }}
            >
              <div style={{
                color: onboarding.equipment === e.id ? 'var(--accent)' : 'var(--text-2)',
                transition: 'color var(--dur)',
              }}>
                <Icon name={e.icon} size={26} stroke={1.5} />
              </div>
              <div>
                <div className="font-display" style={{ fontSize: 18, fontWeight: 600 }}>{e.t}</div>
                <div style={{ color: 'var(--text-2)', fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>{e.d}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── STEP 5: CONSTRAINTS ──────────────────────────────────────────────────── */
function StepConstraints({ toggleRegion }: { toggleRegion: (r: string) => void }) {
  const { onboarding, updateOnboarding } = useStore();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Injury toggle */}
      <div className="glass" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div className="font-display" style={{ fontSize: 22, fontWeight: 600 }}>Sakatlığın var mı?</div>
            <div style={{ color: 'var(--text-2)', fontSize: 13, marginTop: 4 }}>
              Riskli hareketler programdan otomatik filtrelenir.
            </div>
          </div>
          <div style={{
            display: 'flex',
            gap: 4,
            background: 'var(--bg-2)',
            padding: 4,
            borderRadius: 999,
            border: '1px solid var(--border)',
          }}>
            {[{ v: false, l: 'Yok' }, { v: true, l: 'Var' }].map((o) => (
              <button
                key={o.l}
                onClick={() => updateOnboarding('injury', o.v)}
                style={{
                  padding: '10px 24px',
                  borderRadius: 999,
                  border: 0,
                  background: onboarding.injury === o.v ? 'var(--accent)' : 'transparent',
                  color: onboarding.injury === o.v ? '#04140C' : 'var(--text-2)',
                  fontFamily: 'Space Grotesk',
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  transition: 'all var(--dur-fast)',
                  boxShadow: onboarding.injury === o.v ? '0 0 16px -2px var(--accent-glow)' : 'none',
                  minWidth: 72,
                }}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>

        {onboarding.injury && (
          <div style={{
            marginTop: 24,
            paddingTop: 24,
            borderTop: '1px solid var(--border)',
            animation: 'pageIn 380ms var(--ease) both',
          }}>
            <div className="uppercase-sm" style={{ marginBottom: 14 }}>— Etkilenen Bölgeler</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {INJURY_REGIONS.map((r) => {
                const on = onboarding.injuryRegions.includes(r.id);
                return (
                  <button
                    key={r.id}
                    onClick={() => toggleRegion(r.id)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 999,
                      border: `1px solid ${on ? 'var(--warn)' : 'var(--border-strong)'}`,
                      background: on ? 'rgba(240,160,32,0.1)' : 'var(--bg-2)',
                      color: on ? 'var(--warn)' : 'var(--text-2)',
                      fontFamily: 'Space Grotesk',
                      fontWeight: 600,
                      fontSize: 13,
                      cursor: 'pointer',
                      transition: 'all var(--dur-fast)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    {on && <Icon name="alert" size={14} />}
                    {r.t}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Notes */}
      <div>
        <div className="uppercase-sm" style={{ marginBottom: 12 }}>— Özel Notlar (Opsiyonel)</div>
        <textarea
          value={onboarding.notes}
          onChange={(e) => updateOnboarding('notes', e.target.value)}
          placeholder="Eklemek istediğin bir şey var mı? (Örn: sırt ağrım var, sabah 6'da antrenman yapıyorum…)"
          rows={3}
          className="input"
          style={{ height: 'auto', padding: 16, resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.6 }}
        />
      </div>

      {/* Summary */}
      <div className="glass" style={{
        padding: 20,
        background: 'linear-gradient(135deg, rgba(0,229,160,0.05), rgba(0,184,212,0.03))',
      }}>
        <div className="uppercase-sm" style={{ marginBottom: 12 }}>— Program Özeti</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Badge>{onboarding.age} yaş · {GENDER_LABELS[onboarding.gender ?? ''] ?? '—'}</Badge>
          <Badge accent>{GOAL_LABELS[onboarding.goal ?? ''] ?? 'Hedef seçilmedi'}</Badge>
          <Badge>{LEVEL_LABELS[onboarding.level ?? ''] ?? '—'}</Badge>
          <Badge>{SPORT_LABELS[onboarding.sport ?? ''] ?? '—'}</Badge>
          <Badge>{onboarding.days} gün/hafta</Badge>
          <Badge>{onboarding.duration} dk seans</Badge>
          <Badge>{EQUIP_LABELS[onboarding.equipment ?? ''] ?? '—'}</Badge>
          {onboarding.injury && onboarding.injuryRegions.length > 0 && (
            <Badge>⚠ {onboarding.injuryRegions.length} sakatlık bölgesi</Badge>
          )}
        </div>
      </div>
    </div>
  );
}
