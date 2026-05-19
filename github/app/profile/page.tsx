'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Badge, Button, Counter, Icon, MGBadge, PageShell, Reveal } from '@/components/ui';
import { useStore } from '@/lib/store';
import type { Program } from '@/lib/engine/types';

const GOAL_LABELS: Record<string, string> = {
  hypertrophy: 'Kas Kütlesi',
  strength: 'Güç',
  power: 'Patlayıcılık',
  endurance: 'Dayanıklılık',
  fat_loss: 'Yağ Yakımı',
  general: 'Genel Fitness',
};
const SPORT_LABELS: Record<string, string> = {
  mma: 'MMA / Dövüş',
  football: 'Futbol',
  basketball: 'Basketbol',
  athletics: 'Atletizm',
  swimming: 'Yüzme',
  general: 'Genel',
};

const WEEKS_DATA = [
  { label: '4 hafta önce', days: [1, 0, 1, 0, 1, 1, 0], total: 4 },
  { label: '3 hafta önce', days: [1, 1, 0, 1, 1, 1, 0], total: 5 },
  { label: '2 hafta önce', days: [1, 1, 1, 0, 1, 1, 1], total: 6 },
  { label: 'Bu hafta', days: [1, 1, 1, 0, 1, 0, 0], total: 4 },
];

const ACTIVITY = [
  { d: 'Bugün, 07:42', t: 'Alt Vücut + Patlayıcılık', c: '5 egzersiz · 62 dk', g: 'quads' },
  { d: 'Dün, 18:15', t: 'Üst İtiş + Kor', c: '5 egzersiz · 58 dk', g: 'chest' },
  { d: '2 gün önce, 07:38', t: 'Üst Çekiş + Mobility', c: '5 egzersiz · 55 dk', g: 'back' },
  { d: '4 gün önce, 19:02', t: 'Alt Hipertrofi', c: '5 egzersiz · 71 dk', g: 'quads' },
  { d: '5 gün önce, 07:30', t: 'Üst İtiş + Kor', c: '5 egzersiz · 60 dk', g: 'chest' },
];

const GOALS_PROGRESS = [
  { t: 'Haftalık 4 Antrenman', c: 4, n: 4, p: 100, u: 'tamamlandı' },
  { t: 'Aylık 16 Seans', c: 12, n: 16, p: 75, u: '/ 16' },
  { t: 'Streak Hedefi: 21 gün', c: 14, n: 21, p: 67, u: '/ 21 gün' },
];

export default function ProfilePage() {
  const { savedPrograms, currentProgram, setCurrentProgram, deleteProgram } = useStore();

  return (
    <PageShell>
      <div style={{ padding: '40px 32px 80px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>

          {/* USER HERO CARD */}
          <Reveal>
            <div className="glass" style={{
              padding: 32,
              marginBottom: 32,
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse 60% 80% at 90% 50%, var(--accent-glow) 0%, transparent 60%)',
                opacity: 0.4,
                pointerEvents: 'none',
              }} />
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 24,
                flexWrap: 'wrap',
                position: 'relative',
              }}>
                {/* Avatar + info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  <div style={{
                    width: 88,
                    height: 88,
                    borderRadius: 20,
                    background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: 'Space Grotesk',
                    fontWeight: 700,
                    fontSize: 32,
                    color: '#04140C',
                    boxShadow: '0 12px 32px -8px var(--accent-glow)',
                    position: 'relative',
                    flexShrink: 0,
                  }}>
                    MY
                    <div style={{
                      position: 'absolute',
                      bottom: -2,
                      right: -2,
                      width: 22,
                      height: 22,
                      background: 'var(--accent)',
                      border: '3px solid var(--bg-base)',
                      borderRadius: '50%',
                    }} />
                  </div>
                  <div>
                    <div className="font-mono" style={{ color: 'var(--accent)', fontSize: 11, letterSpacing: '0.1em', marginBottom: 6 }}>
                      ● AKTİF ÜYE · PREMIUM
                    </div>
                    <h1 className="font-display" style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', margin: 0, lineHeight: 1 }}>
                      Mehmet Yılmaz
                    </h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10, color: 'var(--text-2)', fontSize: 13, flexWrap: 'wrap' }}>
                      <span>📍 İstanbul</span>
                      <span>·</span>
                      <span>Mart 2025&apos;ten beri üye</span>
                      <span>·</span>
                      <span>Seviye: <span style={{ color: 'var(--text)' }}>Orta</span></span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    height: 44,
                    padding: '0 20px',
                    background: 'var(--bg-1)',
                    border: '1px solid var(--border)',
                    borderRadius: 999,
                    color: 'var(--text-2)',
                    fontFamily: 'Space Grotesk',
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: 'pointer',
                  }}>
                    <Icon name="settings" size={16} /> Ayarlar
                  </button>
                  <Link href="/onboarding" style={{ textDecoration: 'none' }}>
                    <Button variant="primary" icon="plus">
                      Yeni Program
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Stats strip */}
              <div style={{
                marginTop: 32,
                paddingTop: 24,
                borderTop: '1px solid var(--border)',
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 32,
                position: 'relative',
              }}>
                {[
                  { l: 'Toplam Antrenman', v: 87, s: '+12 bu ay', c: 'var(--accent)' },
                  { l: 'Streak', v: 14, u: 'gün', s: '🔥 kişisel rekor', c: 'var(--warn)' },
                  { l: 'Toplam Süre', v: 92, u: 'saat', s: '5512 dk', c: 'var(--text)' },
                  { l: 'Aktif Program', v: Math.max(1, savedPrograms.filter(p => p).length), s: currentProgram?.name ?? 'Program oluştur', c: 'var(--text)' },
                ].map((s, i) => (
                  <div key={i}>
                    <div className="uppercase-sm" style={{ marginBottom: 8 }}>{s.l}</div>
                    <div className="font-display tabular" style={{ fontSize: 36, fontWeight: 600, lineHeight: 1, color: s.c }}>
                      <Counter to={s.v} />
                      {(s as any).u && <span style={{ color: 'var(--text-3)', fontSize: 14, fontWeight: 400, marginLeft: 4 }}>{(s as any).u}</span>}
                    </div>
                    <div style={{ color: 'var(--text-3)', fontSize: 12, marginTop: 4 }}>{s.s}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* SAVED PROGRAMS */}
          <Reveal delay={100}>
            <div style={{ marginBottom: 48 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <div>
                  <div className="uppercase-sm" style={{ marginBottom: 6 }}>— Kayıtlı Programlar</div>
                  <h2 className="font-display" style={{ fontSize: 28, fontWeight: 600, margin: 0 }}>Programların</h2>
                </div>
                <button style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 40,
                  padding: '0 16px',
                  background: 'none',
                  border: '1px solid var(--border)',
                  borderRadius: 999,
                  color: 'var(--text-2)',
                  fontFamily: 'Space Grotesk',
                  fontSize: 13,
                  cursor: 'pointer',
                }}>
                  Tümünü Gör <Icon name="arrowRight" size={14} />
                </button>
              </div>

              {savedPrograms.length === 0 && !currentProgram ? (
                <div style={{
                  padding: '48px 32px',
                  border: '1px dashed var(--border)',
                  borderRadius: 16,
                  textAlign: 'center',
                  color: 'var(--text-2)',
                }}>
                  <div className="font-display" style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>
                    Henüz kayıtlı program yok
                  </div>
                  <p style={{ fontSize: 14, marginBottom: 24 }}>
                    İlk programını oluştur ve kaydet.
                  </p>
                  <Link href="/onboarding" style={{ textDecoration: 'none' }}>
                    <Button variant="primary" icon="plus">Program Oluştur</Button>
                  </Link>
                </div>
              ) : (
                <div className="h-scroll">
                  {currentProgram && (
                    <ProgramCard
                      program={currentProgram}
                      active
                      onContinue={() => {}}
                    />
                  )}
                  {savedPrograms
                    .filter((p) => p.id !== currentProgram?.id)
                    .map((p) => (
                      <ProgramCard
                        key={p.id}
                        program={p}
                        active={false}
                        onContinue={() => setCurrentProgram(p)}
                      />
                    ))}
                </div>
              )}
            </div>
          </Reveal>

          {/* CHART + ACTIVITY */}
          <div className="prof-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
            {/* Frequency chart */}
            <Reveal delay={200}>
              <div className="glass" style={{ padding: 32, height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32 }}>
                  <div>
                    <div className="uppercase-sm" style={{ marginBottom: 6 }}>— Antrenman Sıklığı</div>
                    <h3 className="font-display" style={{ fontSize: 22, fontWeight: 600, margin: 0 }}>Son 4 Hafta</h3>
                  </div>
                  <Badge accent dot>HAFTALIK</Badge>
                </div>
                <ChartFreq weeks={WEEKS_DATA} />
              </div>
            </Reveal>

            {/* Recent activity */}
            <Reveal delay={300}>
              <div className="glass" style={{ padding: 32, height: '100%' }}>
                <div style={{ marginBottom: 24 }}>
                  <div className="uppercase-sm" style={{ marginBottom: 6 }}>— Son Aktivite</div>
                  <h3 className="font-display" style={{ fontSize: 22, fontWeight: 600, margin: 0 }}>Son 5 Seans</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {ACTIVITY.map((a, i) => (
                    <ActivityRow key={i} a={a} last={i === ACTIVITY.length - 1} />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* GOAL PROGRESS */}
          <Reveal delay={400}>
            <div style={{ marginTop: 48 }}>
              <div className="uppercase-sm" style={{ marginBottom: 16 }}>— Hedef İlerlemesi</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
                {GOALS_PROGRESS.map((g) => (
                  <div key={g.t} className="card" style={{ padding: 24 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                      <div className="font-display" style={{ fontSize: 15, fontWeight: 600 }}>{g.t}</div>
                      <div className="font-mono tabular" style={{ color: 'var(--accent)', fontSize: 13 }}>{g.p}%</div>
                    </div>
                    <div style={{ height: 4, background: 'var(--bg-2)', borderRadius: 999, overflow: 'hidden', marginBottom: 12 }}>
                      <div style={{
                        height: '100%',
                        width: `${g.p}%`,
                        background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
                        borderRadius: 999,
                        boxShadow: '0 0 12px var(--accent-glow)',
                      }} />
                    </div>
                    <div className="font-mono" style={{ fontSize: 12, color: 'var(--text-2)' }}>
                      <span style={{ color: 'var(--text)' }}>{g.c}</span> {g.u}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .prof-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageShell>
  );
}

/* ─── PROGRAM CARD ───────────────────────────────────────────────────────────── */
function ProgramCard({
  program,
  active,
  onContinue,
}: {
  program: Program;
  active: boolean;
  onContinue: () => void;
}) {
  return (
    <div
      className="card hover-glow"
      style={{
        minWidth: 340,
        maxWidth: 360,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        borderColor: active ? 'var(--accent)' : 'var(--border)',
        boxShadow: active ? '0 0 0 1px var(--accent), 0 16px 48px -16px var(--accent-glow)' : 'none',
        flexShrink: 0,
      }}
    >
      {/* Decorative grid */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: 200,
        height: 200,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        maskImage: 'radial-gradient(circle at top right, #000 0%, transparent 70%)',
        WebkitMaskImage: 'radial-gradient(circle at top right, #000 0%, transparent 70%)',
        opacity: 0.4,
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, position: 'relative' }}>
        {active ? <Badge accent dot>AKTİF</Badge> : <Badge>KAYITLI</Badge>}
        <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 11 }}>
          {program.id}
        </div>
      </div>

      <h3 className="font-display" style={{
        fontSize: 24,
        fontWeight: 600,
        lineHeight: 1.1,
        letterSpacing: '-0.015em',
        margin: '0 0 8px',
        position: 'relative',
      }}>
        {program.name}
      </h3>

      <div style={{ color: 'var(--text-3)', fontSize: 12, marginBottom: 20, position: 'relative' }}>
        {program.description}
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24, position: 'relative' }}>
        <Badge>{GOAL_LABELS[program.goal] ?? program.goal}</Badge>
        <Badge>{SPORT_LABELS[program.sport] ?? program.sport}</Badge>
        <Badge>{program.daysPerWeek}g/h</Badge>
      </div>

      {/* Progress bar */}
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <div className="uppercase-sm" style={{ fontSize: 10 }}>İlerleme</div>
          <div className="font-mono tabular" style={{ color: 'var(--accent)', fontSize: 12 }}>
            {program.weekNumber * 12}%
          </div>
        </div>
        <div style={{ height: 4, background: 'var(--bg-2)', borderRadius: 999, marginBottom: 24 }}>
          <div style={{
            height: '100%',
            width: `${Math.min(program.weekNumber * 12, 100)}%`,
            background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
            borderRadius: 999,
            boxShadow: '0 0 8px var(--accent-glow)',
          }} />
        </div>
      </div>

      <Link href="/program" style={{ textDecoration: 'none', display: 'block' }}>
        <button
          onClick={onContinue}
          className={active ? 'btn btn-primary' : 'btn btn-ghost'}
          style={{
            width: '100%',
            height: 44,
            fontSize: 13,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          {active ? 'Devam Et' : 'Yeniden Başla'}
          <Icon name="arrowRight" size={14} />
        </button>
      </Link>
    </div>
  );
}

/* ─── CHART ───────────────────────────────────────────────────────────────────── */
function ChartFreq({ weeks }: { weeks: typeof WEEKS_DATA }) {
  const dayLabels = ['P', 'S', 'Ç', 'P', 'C', 'C', 'P'];
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setAnimate(true); io.disconnect(); }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ display: 'flex', gap: 16, height: 240, alignItems: 'flex-end' }}>
      {weeks.map((w, wi) => (
        <div key={wi} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, height: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, flex: 1 }}>
            {w.days.map((on, i) => {
              const height = on ? 40 + (Math.sin(wi * 1.5 + i) + 1) * 30 : 8;
              return (
                <div key={i} style={{
                  flex: 1,
                  height: animate ? `${height}%` : 0,
                  background: on
                    ? 'linear-gradient(180deg, var(--accent), var(--accent-dim))'
                    : 'var(--bg-2)',
                  borderRadius: '4px 4px 2px 2px',
                  transition: `height 800ms var(--ease) ${(wi * 7 + i) * 30}ms`,
                  boxShadow: on ? '0 0 12px -4px var(--accent-glow)' : 'none',
                  minHeight: 6,
                }} />
              );
            })}
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              {dayLabels.map((d, i) => (
                <div key={i} style={{
                  flex: 1,
                  textAlign: 'center',
                  color: w.days[i] ? 'var(--text-2)' : 'var(--text-3)',
                  fontSize: 10,
                  fontFamily: 'JetBrains Mono',
                }}>
                  {d}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="font-display" style={{ fontSize: 11, color: 'var(--text-2)' }}>{w.label}</div>
              <div className="font-mono tabular" style={{
                fontSize: 12,
                color: wi === weeks.length - 1 ? 'var(--accent)' : 'var(--text-2)',
              }}>
                {w.total}/7
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── ACTIVITY ROW ────────────────────────────────────────────────────────────── */
function ActivityRow({
  a,
  last,
}: {
  a: { d: string; t: string; c: string; g: string };
  last: boolean;
}) {
  return (
    <div style={{
      display: 'flex',
      gap: 16,
      paddingBottom: last ? 0 : 16,
      marginBottom: last ? 0 : 16,
      borderBottom: last ? 'none' : '1px solid var(--border)',
      alignItems: 'flex-start',
    }}>
      <div
        className={`mg-${a.g}`}
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: 'var(--bg-2)',
          border: '1px solid var(--border)',
          color: 'var(--mg, var(--accent))',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <Icon name="check" size={16} stroke={2.5} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="font-display" style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{a.t}</div>
        <div style={{ color: 'var(--text-2)', fontSize: 12 }}>{a.c}</div>
      </div>
      <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 11, whiteSpace: 'nowrap', marginTop: 2 }}>
        {a.d}
      </div>
    </div>
  );
}
