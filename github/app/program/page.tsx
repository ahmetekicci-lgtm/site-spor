'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Badge, Button, Icon, MGBadge, PageShell } from '@/components/ui';
import { useStore } from '@/lib/store';
import type { Exercise, TrainingDay } from '@/lib/engine/types';

const MG_LABELS: Record<string, string> = {
  chest: 'Göğüs',
  back: 'Sırt',
  shoulders: 'Omuz',
  shoulder: 'Omuz',
  quads: 'Bacak',
  hamstrings: 'Bacak',
  glutes: 'Kalça',
  leg: 'Bacak',
  biceps: 'Kol',
  triceps: 'Kol',
  arm: 'Kol',
  core: 'Kor',
  calves: 'Baldır',
  full_body: 'Tüm Vücut',
  cardio: 'Kardio',
};

const GOAL_LABELS: Record<string, string> = {
  hypertrophy: 'Kas Kütlesi',
  strength: 'Güç & Patlayıcılık',
  power: 'Patlayıcılık',
  endurance: 'Dayanıklılık',
  fat_loss: 'Yağ Yakımı',
  general: 'Genel Fitness',
};
const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Başlangıç',
  intermediate: 'Orta Seviye',
  advanced: 'İleri Seviye',
};
const SPORT_LABELS: Record<string, string> = {
  mma: 'MMA / Dövüş',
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

export default function ProgramPage() {
  const { currentProgram, saveProgram } = useStore();
  const [activeDay, setActiveDay] = useState(0);
  const [expandedEx, setExpandedEx] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [sciOpen, setSciOpen] = useState(false);

  if (!currentProgram) {
    return (
      <PageShell>
        <div style={{ display: 'grid', placeItems: 'center', minHeight: 'calc(100vh - 64px)', textAlign: 'center', padding: 32 }}>
          <div>
            <div className="font-display" style={{ fontSize: 28, fontWeight: 600, marginBottom: 16 }}>
              Henüz bir program oluşturulmadı.
            </div>
            <p style={{ color: 'var(--text-2)', marginBottom: 32 }}>
              Program oluşturmak için onboarding sihirbazını tamamla.
            </p>
            <Link href="/onboarding" style={{ textDecoration: 'none' }}>
              <Button variant="primary" iconAfter="arrowRight">
                Program Oluştur
              </Button>
            </Link>
          </div>
        </div>
      </PageShell>
    );
  }

  const totalExercises = currentProgram.days.reduce((n, d) => n + d.exercises.length, 0);
  const weeklyMinutes = currentProgram.daysPerWeek * (currentProgram.days[0]?.estimatedDuration ?? 60);

  const handleSave = () => {
    saveProgram(currentProgram);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const activeTrainingDay: TrainingDay = currentProgram.days[activeDay] ?? currentProgram.days[0];

  return (
    <PageShell>
      {/* Banner */}
      <section style={{
        position: 'relative',
        padding: '40px 24px 32px',
        background: 'linear-gradient(180deg, rgba(0,229,160,0.06), transparent 70%)',
        borderBottom: '1px solid var(--border)',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.25,
          maskImage: 'radial-gradient(ellipse 60% 80% at 80% 50%, #000 0%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 80% at 80% 50%, #000 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 400px' }}>
              <div style={{ display: 'flex', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
                <Badge accent dot>PROGRAM HAZIR</Badge>
                <span className="font-mono" style={{ color: 'var(--text-3)', fontSize: 12, alignSelf: 'center' }}>
                  ID — {currentProgram.id}
                </span>
              </div>
              <h1 className="font-display" style={{
                fontSize: 'clamp(32px, 5vw, 64px)',
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: '-0.03em',
                margin: 0,
              }}>
                {GOAL_LABELS[currentProgram.goal] ?? 'Program'}{' '}
                <span style={{ color: 'var(--text-3)' }}>{LEVEL_LABELS[currentProgram.level] ?? ''}</span>
              </h1>
              <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
                <Badge accent>{GOAL_LABELS[currentProgram.goal]}</Badge>
                <Badge>{LEVEL_LABELS[currentProgram.level]}</Badge>
                <Badge>{SPORT_LABELS[currentProgram.sport]}</Badge>
                <Badge>{currentProgram.daysPerWeek} gün/hafta</Badge>
                <Badge>{currentProgram.phaseLabel}</Badge>
                {currentProgram.age && <Badge>{currentProgram.age} yaş</Badge>}
              </div>
            </div>

            {/* Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 1,
              background: 'var(--border)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              overflow: 'hidden',
              minWidth: 280,
            }}>
              {[
                { l: 'Toplam', v: totalExercises, u: 'egzersiz' },
                { l: 'Haftalık', v: weeklyMinutes, u: 'dk' },
                { l: 'Tahmini', v: '8', u: 'hafta' },
              ].map((s) => (
                <div key={s.l} style={{ background: 'var(--bg-1)', padding: '16px 14px', textAlign: 'left' }}>
                  <div className="uppercase-sm">{s.l}</div>
                  <div className="font-display tabular" style={{ fontSize: 26, fontWeight: 600, lineHeight: 1, marginTop: 6 }}>
                    {s.v} <span style={{ color: 'var(--text-3)', fontSize: 12, fontWeight: 400 }}>{s.u}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scientific Rationale Panel */}
      {currentProgram.scientificRationale && (
        <section style={{ padding: '0 24px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <button
              onClick={() => setSciOpen(!sciOpen)}
              style={{
                width: '100%',
                padding: '16px 0',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                color: 'var(--text)',
                fontFamily: 'inherit',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#04140C',
                  flexShrink: 0,
                }}>
                  <Icon name="chart" size={14} stroke={2} />
                </div>
                <span className="font-display" style={{ fontSize: 15, fontWeight: 600 }}>
                  Bilimsel Açıklama — Bu program neden sana uygun?
                </span>
                <Badge accent>NSCA / ACSM 2026</Badge>
              </div>
              <div style={{
                color: 'var(--text-3)',
                transition: 'transform var(--dur)',
                transform: sciOpen ? 'rotate(180deg)' : 'rotate(0)',
                flexShrink: 0,
              }}>
                <Icon name="chevronDown" size={18} />
              </div>
            </button>

            {sciOpen && (
              <div style={{
                paddingBottom: 24,
                animation: 'pageIn 320ms var(--ease) both',
              }}>
                <div style={{
                  padding: 24,
                  background: 'linear-gradient(135deg, rgba(0,229,160,0.04), rgba(0,184,212,0.03))',
                  border: '1px solid rgba(0,229,160,0.15)',
                  borderRadius: 12,
                }}>
                  <ScientificText text={currentProgram.scientificRationale} />
                  {currentProgram.progressionNotes && (
                    <div style={{
                      marginTop: 20,
                      paddingTop: 20,
                      borderTop: '1px solid var(--border)',
                    }}>
                      <div className="uppercase-sm" style={{ marginBottom: 10 }}>— İlerleme Protokolü</div>
                      <div style={{ color: 'var(--text-2)', fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                        {currentProgram.progressionNotes}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Day tabs */}
      <section style={{ padding: '24px 24px 0', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="uppercase-sm" style={{ marginBottom: 14 }}>— Haftalık Plan</div>
          <div className="h-scroll" style={{ paddingBottom: 20 }}>
            {currentProgram.days.map((day, i) => (
              <button
                key={i}
                onClick={() => { setActiveDay(i); setExpandedEx(null); }}
                className={`tab-pill ${activeDay === i ? 'active' : ''}`}
              >
                <span className="font-mono" style={{ fontSize: 11, opacity: 0.7 }}>0{i + 1}</span>
                <span>{day.dayName}</span>
                <span style={{
                  fontFamily: 'JetBrains Mono',
                  fontSize: 10,
                  opacity: 0.6,
                  padding: '1px 6px',
                  borderRadius: 4,
                  background: activeDay === i ? 'rgba(4,20,12,0.2)' : 'var(--bg-2)',
                }}>
                  {day.exercises.length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Workout list */}
      <section style={{ padding: '32px 24px 160px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20, gap: 12, flexWrap: 'wrap' }}>
            <div>
              <h2 className="font-display" style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>
                {activeTrainingDay.focus}
              </h2>
              <div style={{ color: 'var(--text-2)', fontSize: 13, marginTop: 6 }}>
                {activeTrainingDay.dayName} · {activeTrainingDay.exercises.length} egzersiz · ~{activeTrainingDay.estimatedDuration} dk
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Badge dot>ISINIŞ DAHİL</Badge>
              <Badge>SOĞUMA 5 DK</Badge>
            </div>
          </div>

          <div key={activeDay} className="anim-page-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {activeTrainingDay.exercises.map((ex, i) => (
              <ExerciseCard
                key={i}
                ex={ex}
                idx={i}
                open={expandedEx === i}
                onToggle={() => setExpandedEx(expandedEx === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky bottom bar */}
      <div style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        padding: '14px 20px',
        background: 'rgba(10,10,11,0.96)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border)',
        zIndex: 30,
      }}>
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          <div style={{ fontSize: 13, color: 'var(--text-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: 'var(--accent)' }}>●</span>
            <span>Programını kaydet ve dilediğinde tekrar aç.</span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link href="/onboarding" style={{ textDecoration: 'none' }}>
              <Button variant="ghost" icon="refresh">
                Yeniden Oluştur
              </Button>
            </Link>
            <Button
              variant="primary"
              glow
              icon={saved ? 'check' : 'bookmark'}
              onClick={handleSave}
            >
              {saved ? 'Kaydedildi!' : 'Programı Kaydet'}
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

/* ─── Scientific text renderer ──────────────────────────────────────────────── */
function ScientificText({ text }: { text: string }) {
  return (
    <div style={{ fontSize: 13, lineHeight: 1.8, color: 'var(--text-2)' }}>
      {text.split('\n\n').map((paragraph, pi) => {
        const segs = paragraph.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={pi} style={{ margin: pi === 0 ? 0 : '14px 0 0' }}>
            {segs.map((seg, si) => {
              if (seg.startsWith('**') && seg.endsWith('**')) {
                return <strong key={si} style={{ color: 'var(--text)', fontWeight: 600 }}>{seg.slice(2, -2)}</strong>;
              }
              return <span key={si}>{seg}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

/* ─── EXERCISE CARD ─────────────────────────────────────────────────────────── */
function ExerciseCard({
  ex,
  idx,
  open,
  onToggle,
}: {
  ex: Exercise;
  idx: number;
  open: boolean;
  onToggle: () => void;
}) {
  const mgLabel = MG_LABELS[ex.muscleGroup] ?? ex.muscleGroup;

  return (
    <div className="card" style={{
      overflow: 'hidden',
      borderColor: open ? 'var(--accent)' : 'var(--border)',
      boxShadow: open ? '0 0 0 1px var(--accent), 0 8px 32px -16px var(--accent-glow)' : 'none',
      transition: 'all var(--dur)',
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          padding: '16px 20px',
          background: 'none',
          border: 0,
          color: 'var(--text)',
          cursor: 'pointer',
          fontFamily: 'inherit',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 11, minWidth: 24, flexShrink: 0 }}>
          0{idx + 1}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* English name as primary */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div className="font-display" style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>
              {ex.name}
            </div>
            <MGBadge group={ex.muscleGroup} label={mgLabel} />
            <Badge>{ex.type}</Badge>
          </div>
          {/* Turkish name as subtitle */}
          {ex.nameTr && ex.nameTr !== ex.name && (
            <div style={{ color: 'var(--text-3)', fontSize: 12, marginTop: 2 }}>{ex.nameTr}</div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
          <div style={{ textAlign: 'right', minWidth: 60 }}>
            <div className="uppercase-sm" style={{ fontSize: 9 }}>Set × Tek</div>
            <div className="font-mono" style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent)', marginTop: 2 }}>
              {ex.sets} × {ex.reps}
            </div>
          </div>
          <div style={{ textAlign: 'right', minWidth: 50 }}>
            <div className="uppercase-sm" style={{ fontSize: 9 }}>Mola</div>
            <div className="font-mono" style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>
              {ex.restSeconds}sn
            </div>
          </div>
          <div style={{
            color: 'var(--text-3)',
            transition: 'transform var(--dur)',
            transform: open ? 'rotate(180deg)' : 'rotate(0)',
          }}>
            <Icon name="chevronDown" size={16} />
          </div>
        </div>
      </button>

      {open && (
        <div style={{
          padding: '0 20px 20px',
          borderTop: '1px solid var(--border)',
          animation: 'pageIn 320ms var(--ease) both',
        }}>
          <div style={{
            paddingTop: 20,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 24,
          }}>
            <div>
              <div className="uppercase-sm" style={{ marginBottom: 10 }}>— Teknik İpuçları</div>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {ex.tips.map((t, i) => (
                  <li key={i} style={{
                    color: 'var(--text-2)',
                    fontSize: 13,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                  }}>
                    <span style={{ color: 'var(--accent)', marginTop: 2, flexShrink: 0 }}>
                      <Icon name="check" size={14} stroke={2} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              {ex.tempo && (
                <div style={{ marginTop: 14 }}>
                  <div className="uppercase-sm" style={{ fontSize: 10, marginBottom: 4 }}>Tempo</div>
                  <div className="font-mono" style={{ color: 'var(--accent)', fontSize: 14 }}>{ex.tempo}</div>
                </div>
              )}
            </div>
            <div>
              <div className="uppercase-sm" style={{ marginBottom: 10 }}>— Alternatifler (İnternette Ara)</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {ex.alternatives.slice(0, 3).map((a) => (
                  <div key={a} style={{
                    padding: '9px 12px',
                    background: 'var(--bg-2)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    fontSize: 13,
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <span style={{ color: 'var(--text)' }}>{a.replace(/_/g, ' ')}</span>
                    <Icon name="chevronRight" size={12} />
                  </div>
                ))}
              </div>
              {ex.rpe && (
                <div style={{ marginTop: 14 }}>
                  <div className="uppercase-sm" style={{ fontSize: 10, marginBottom: 4 }}>Hedef RPE</div>
                  <div className="font-mono" style={{ color: 'var(--warn)', fontSize: 18, fontWeight: 600 }}>
                    RPE {ex.rpe}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
