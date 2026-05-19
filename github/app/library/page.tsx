'use client';

import { useState, useMemo, useEffect } from 'react';
import { Badge, Button, Icon, MGBadge, PageShell } from '@/components/ui';
import { EXERCISES } from '@/lib/engine/exercises';
import type { Exercise, MuscleGroup } from '@/lib/engine/types';

const MG_OPTIONS = [
  { id: 'chest', label: 'Göğüs' },
  { id: 'back', label: 'Sırt' },
  { id: 'shoulders', label: 'Omuz' },
  { id: 'quads', label: 'Quad' },
  { id: 'hamstrings', label: 'Hamstring' },
  { id: 'glutes', label: 'Kalça' },
  { id: 'biceps', label: 'Biseps' },
  { id: 'triceps', label: 'Triseps' },
  { id: 'core', label: 'Kor' },
  { id: 'full_body', label: 'Tüm Vücut' },
];

const EQ_OPTIONS = [
  { id: 'full_gym', label: 'Tam Salon', icon: 'building' },
  { id: 'home', label: 'Ev Setup', icon: 'home' },
  { id: 'minimal', label: 'Minimal', icon: 'tools' },
];

const LVL_OPTIONS = [
  { id: 'beginner', label: 'Başlangıç' },
  { id: 'intermediate', label: 'Orta' },
  { id: 'advanced', label: 'İleri' },
];

const TYPE_OPTIONS = [
  { id: 'compound', label: 'Compound' },
  { id: 'isolation', label: 'İzolasyon' },
  { id: 'plyometric', label: 'Plyometri' },
  { id: 'cardio', label: 'Kardio' },
  { id: 'mobility', label: 'Mobility' },
];

const MG_LABELS: Record<string, string> = {
  chest: 'Göğüs',
  back: 'Sırt',
  shoulders: 'Omuz',
  quads: 'Quad',
  hamstrings: 'Hamstring',
  glutes: 'Kalça',
  biceps: 'Biseps',
  triceps: 'Triseps',
  core: 'Kor',
  calves: 'Baldır',
  full_body: 'Tüm Vücut',
};

const MG_ICON_MAP: Record<string, string> = {
  chest: 'dumbbell',
  back: 'layers',
  shoulders: 'spark',
  quads: 'bolt',
  hamstrings: 'bolt',
  glutes: 'bolt',
  biceps: 'dumbbell',
  triceps: 'dumbbell',
  core: 'target',
  full_body: 'dumbbell',
};

interface Filters {
  mg: string[];
  eq: string[];
  lvl: string[];
  type: string[];
}

export default function LibraryPage() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>({ mg: [], eq: [], lvl: [], type: [] });
  const [modal, setModal] = useState<Exercise | null>(null);

  const toggle = (key: keyof Filters, val: string) => {
    setFilters((f) => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter((x) => x !== val) : [...f[key], val],
    }));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXERCISES.filter((e) => {
      if (q && !e.name.toLowerCase().includes(q) && !(e.nameTr ?? '').toLowerCase().includes(q)) return false;
      if (filters.mg.length && !filters.mg.includes(e.muscleGroup)) return false;
      if (filters.eq.length && !e.equipment.some((eq) => filters.eq.includes(eq))) return false;
      if (filters.lvl.length && !e.difficulty.some((d) => filters.lvl.includes(d))) return false;
      if (filters.type.length && !filters.type.includes(e.type)) return false;
      return true;
    });
  }, [query, filters]);

  const clearAll = () => {
    setFilters({ mg: [], eq: [], lvl: [], type: [] });
    setQuery('');
  };

  const activeCount = filters.mg.length + filters.eq.length + filters.lvl.length + filters.type.length;

  // Close modal on Escape
  useEffect(() => {
    if (!modal) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [modal]);

  return (
    <PageShell>
      <div style={{ padding: '40px 32px 80px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <div className="uppercase-sm" style={{ marginBottom: 12 }}>— Egzersiz Kütüphanesi</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
              <h1 className="font-display" style={{
                fontSize: 'clamp(40px, 5vw, 64px)',
                fontWeight: 600,
                lineHeight: 1,
                margin: 0,
                letterSpacing: '-0.03em',
              }}>
                {EXERCISES.length}+ <span style={{ color: 'var(--text-3)' }}>hareket havuzu.</span>
              </h1>
              <div className="font-mono tabular" style={{ color: 'var(--text-2)', fontSize: 14 }}>
                {String(filtered.length).padStart(3, '0')} sonuç gösteriliyor
              </div>
            </div>
          </div>

          {/* Search */}
          <div style={{ position: 'relative', marginBottom: 32 }}>
            <div style={{
              position: 'absolute',
              left: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-3)',
              pointerEvents: 'none',
            }}>
              <Icon name="search" size={20} />
            </div>
            <input
              className="input"
              style={{ paddingLeft: 56, height: 60, fontSize: 16 }}
              placeholder="Egzersiz ara — squat, bench, pull-up..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                style={{
                  position: 'absolute',
                  right: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'var(--bg-2)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-2)',
                  borderRadius: 8,
                  width: 32,
                  height: 32,
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Icon name="close" size={14} />
              </button>
            )}
          </div>

          {/* Layout */}
          <div className="lib-grid" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 32 }}>
            {/* Sidebar */}
            <aside style={{ position: 'sticky', top: 80, alignSelf: 'flex-start', maxHeight: 'calc(100vh - 100px)', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <div className="font-display" style={{ fontSize: 18, fontWeight: 600 }}>Filtrele</div>
                {activeCount > 0 && (
                  <button onClick={clearAll} style={{
                    background: 'none',
                    border: 0,
                    color: 'var(--accent)',
                    fontFamily: 'Space Grotesk',
                    fontSize: 12,
                    cursor: 'pointer',
                  }}>
                    Temizle ({activeCount})
                  </button>
                )}
              </div>

              <FilterGroup
                title="Kas Grubu"
                options={MG_OPTIONS}
                values={filters.mg}
                onToggle={(v) => toggle('mg', v)}
                renderOption={(o) => (
                  <>
                    <span className={`mg-${o.id}`} style={{
                      width: 10,
                      height: 10,
                      borderRadius: 3,
                      background: 'var(--mg, currentColor)',
                      display: 'inline-block',
                      flexShrink: 0,
                    }} />
                    {o.label}
                  </>
                )}
              />
              <FilterGroup
                title="Ekipman"
                options={EQ_OPTIONS}
                values={filters.eq}
                onToggle={(v) => toggle('eq', v)}
                renderOption={(o) => (
                  <>
                    <Icon name={(o as any).icon ?? 'dumbbell'} size={14} />
                    {o.label}
                  </>
                )}
              />
              <FilterGroup
                title="Zorluk"
                options={LVL_OPTIONS}
                values={filters.lvl}
                onToggle={(v) => toggle('lvl', v)}
                renderOption={(o) => o.label}
              />
              <FilterGroup
                title="Tür"
                options={TYPE_OPTIONS}
                values={filters.type}
                onToggle={(v) => toggle('type', v)}
                renderOption={(o) => o.label}
              />
            </aside>

            {/* Grid */}
            <div>
              {filtered.length === 0 ? (
                <div style={{
                  padding: 64,
                  textAlign: 'center',
                  border: '1px dashed var(--border)',
                  borderRadius: 16,
                  color: 'var(--text-2)',
                }}>
                  <div className="font-display" style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>
                    Sonuç bulunamadı
                  </div>
                  <div style={{ fontSize: 14 }}>Filtreleri sıfırlamayı dene.</div>
                  <button onClick={clearAll} style={{
                    marginTop: 20,
                    background: 'none',
                    border: '1px solid var(--border)',
                    color: 'var(--text-2)',
                    padding: '8px 20px',
                    borderRadius: 999,
                    cursor: 'pointer',
                    fontFamily: 'Space Grotesk',
                    fontSize: 13,
                  }}>
                    Tümünü Göster
                  </button>
                </div>
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 16,
                }}>
                  {filtered.map((ex, i) => (
                    <ExerciseTile
                      key={ex.id}
                      ex={ex}
                      idx={i}
                      onOpen={() => setModal(ex)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && <ExerciseModal ex={modal} onClose={() => setModal(null)} />}

      <style>{`
        @media (max-width: 800px) {
          .lib-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageShell>
  );
}

/* ─── FILTER GROUP ──────────────────────────────────────────────────────────── */
function FilterGroup({
  title,
  options,
  values,
  onToggle,
  renderOption,
}: {
  title: string;
  options: { id: string; label: string; [key: string]: any }[];
  values: string[];
  onToggle: (v: string) => void;
  renderOption: (o: { id: string; label: string; [key: string]: any }, on: boolean) => React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div className="uppercase-sm" style={{ marginBottom: 12 }}>— {title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {options.map((o) => {
          const on = values.includes(o.id);
          return (
            <button
              key={o.id}
              onClick={() => onToggle(o.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                background: on ? 'rgba(0,229,160,0.06)' : 'transparent',
                border: `1px solid ${on ? 'var(--accent)' : 'transparent'}`,
                borderRadius: 8,
                color: on ? 'var(--accent)' : 'var(--text-2)',
                fontFamily: 'Space Grotesk',
                fontWeight: 500,
                fontSize: 13,
                cursor: 'pointer',
                transition: 'all var(--dur-fast)',
                textAlign: 'left',
              }}
            >
              <span style={{
                width: 16,
                height: 16,
                borderRadius: 4,
                border: `1px solid ${on ? 'var(--accent)' : 'var(--border-strong)'}`,
                background: on ? 'var(--accent)' : 'transparent',
                display: 'grid',
                placeItems: 'center',
                color: '#04140C',
                flexShrink: 0,
              }}>
                {on && <Icon name="check" size={10} stroke={3} />}
              </span>
              <span style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
                {renderOption(o, on)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── EXERCISE TILE ─────────────────────────────────────────────────────────── */
function ExerciseTile({ ex, idx, onOpen }: { ex: Exercise; idx: number; onOpen: () => void }) {
  const mgLabel = MG_LABELS[ex.muscleGroup] ?? ex.muscleGroup;
  const iconName = MG_ICON_MAP[ex.muscleGroup] ?? 'dumbbell';

  return (
    <button
      onClick={onOpen}
      className="card hover-glow"
      style={{
        padding: 20,
        textAlign: 'left',
        color: 'var(--text)',
        cursor: 'pointer',
        fontFamily: 'inherit',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        minHeight: 200,
        animation: 'pageIn 360ms var(--ease) both',
        animationDelay: `${Math.min(idx * 30, 600)}ms`,
        border: 'none',
      }}
    >
      {/* Visual header */}
      <div
        className={`mg-${ex.muscleGroup}`}
        style={{
          height: 80,
          borderRadius: 8,
          background: 'var(--bg-2)',
          border: '1px solid var(--border)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
          opacity: 0.4,
        }} />
        <div style={{
          position: 'absolute',
          bottom: 8,
          right: 10,
          fontFamily: 'JetBrains Mono',
          fontSize: 10,
          color: 'var(--mg)',
          opacity: 0.8,
        }}>
          {String((idx % 9) + 1).padStart(2, '0')}/09
        </div>
        <div style={{ position: 'absolute', top: 8, left: 10, color: 'var(--mg)', opacity: 0.85 }}>
          <Icon name={iconName} size={18} />
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <div className="font-display" style={{
          fontSize: 16,
          fontWeight: 600,
          lineHeight: 1.2,
          marginBottom: 10,
          letterSpacing: '-0.01em',
        }}>
          {ex.nameTr ?? ex.name}
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <MGBadge group={ex.muscleGroup} label={mgLabel} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
        <span className="font-mono" style={{ color: 'var(--text-3)', fontSize: 11 }}>
          {ex.equipment[0] ?? '—'}
        </span>
        <span style={{ color: 'var(--text-3)' }}>
          <Icon name="arrowRight" size={14} />
        </span>
      </div>
    </button>
  );
}

/* ─── EXERCISE MODAL ────────────────────────────────────────────────────────── */
function ExerciseModal({ ex, onClose }: { ex: Exercise; onClose: () => void }) {
  const mgLabel = MG_LABELS[ex.muscleGroup] ?? ex.muscleGroup;
  const lvlLabel = ex.difficulty.map((d) =>
    ({ beginner: 'Başlangıç', intermediate: 'Orta', advanced: 'İleri' }[d] ?? d)
  ).join(', ');

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'flex-end',
      animation: 'pageIn 220ms var(--ease) both',
    }}>
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      />
      <div
        className="glass-strong"
        style={{
          position: 'relative',
          width: 'min(560px, 100%)',
          height: '100%',
          overflowY: 'auto',
          padding: 40,
          borderRadius: 0,
          borderLeft: '1px solid var(--border)',
          animation: 'slideInR 320ms var(--ease) both',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 24,
            right: 24,
            width: 36,
            height: 36,
            background: 'var(--bg-2)',
            border: '1px solid var(--border)',
            color: 'var(--text-2)',
            borderRadius: 8,
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <Icon name="close" size={16} />
        </button>

        <div className="uppercase-sm" style={{ marginBottom: 12 }}>— Egzersiz Detayı</div>
        <h2 className="font-display" style={{
          fontSize: 38,
          fontWeight: 600,
          lineHeight: 1,
          letterSpacing: '-0.02em',
          margin: '0 0 16px',
        }}>
          {ex.nameTr ?? ex.name}
        </h2>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
          <MGBadge group={ex.muscleGroup} label={mgLabel} />
          <Badge>{lvlLabel}</Badge>
          <Badge>{ex.type}</Badge>
        </div>

        {/* Visual hero */}
        <div
          className={`mg-${ex.muscleGroup}`}
          style={{
            height: 200,
            borderRadius: 12,
            background: 'var(--bg-2)',
            border: '1px solid var(--border)',
            marginBottom: 32,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            opacity: 0.4,
          }} />
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            color: 'var(--mg)',
          }}>
            <div style={{ textAlign: 'center' }}>
              <Icon name="play" size={48} stroke={1.4} />
              <div className="font-mono" style={{ fontSize: 11, marginTop: 12, opacity: 0.7 }}>HAREKET ANİMASYONU</div>
            </div>
          </div>
        </div>

        <div className="uppercase-sm" style={{ marginBottom: 10 }}>— Teknik İpuçları</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
          {ex.tips.map((t, i) => (
            <li key={i} style={{ color: 'var(--text-2)', fontSize: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--accent)', marginTop: 2 }}>
                <Icon name="check" size={14} stroke={2.5} />
              </span>
              {t}
            </li>
          ))}
        </ul>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
          <div className="card" style={{ padding: 20 }}>
            <div className="uppercase-sm" style={{ fontSize: 10, marginBottom: 8 }}>Birincil Kas</div>
            <div className="font-display" style={{ fontSize: 18, fontWeight: 600 }}>{mgLabel}</div>
          </div>
          <div className="card" style={{ padding: 20 }}>
            <div className="uppercase-sm" style={{ fontSize: 10, marginBottom: 8 }}>Önerilen</div>
            <div className="font-display tabular" style={{ fontSize: 18, fontWeight: 600, color: 'var(--accent)' }}>
              {ex.sets} × {ex.reps}
            </div>
          </div>
        </div>

        {ex.alternatives.length > 0 && (
          <>
            <div className="uppercase-sm" style={{ marginBottom: 10 }}>— Alternatifler</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 32 }}>
              {ex.alternatives.slice(0, 4).map((a) => (
                <div key={a} style={{
                  padding: '10px 14px',
                  background: 'var(--bg-2)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  fontSize: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span>{a.replace(/_/g, ' ')}</span>
                  <Icon name="chevronRight" size={14} />
                </div>
              ))}
            </div>
          </>
        )}

        <Button variant="primary" iconAfter="plus" style={{ width: '100%' }}>
          Programa Ekle
        </Button>
      </div>
    </div>
  );
}
