'use client';

import Link from 'next/link';
import { Badge, Button, Counter, ForgeLogo, Icon, PageShell, Reveal } from '@/components/ui';

const stats = [
  { value: 1000, suffix: '+', label: 'Egzersiz', sub: 'kütüphanede hazır' },
  { value: 15, suffix: '+', label: 'Şablon', sub: 'her hedef için' },
  { value: 6, suffix: '', label: 'Spor Dalı', sub: 'spesifik program' },
  { value: 24, suffix: '/7', label: 'Erişim', sub: 'her cihazdan' },
];

const features = [
  {
    icon: 'target',
    kicker: '01 / Kişisel',
    title: 'Sana Özel Program',
    desc: 'Yaşın, cinsiyetin, hedefin ve sporuna göre kurallarla şekillenen — hesaplanmış, bilimsel antrenman.',
    tags: ['Yaş Bazlı', 'Hedef Filtreli', 'Kural Motoru'],
  },
  {
    icon: 'layers',
    kicker: '02 / Bilim',
    title: 'NSCA / ACSM Tabanlı',
    desc: 'Her program, 2026 NSCA ve ACSM kılavuzlarına dayanan periodizasyon ve yüklenme prensipleri ile oluşturulur.',
    tags: ['Periodizasyon', 'Kanıta Dayalı', 'Bilimsel Gerekçe'],
  },
  {
    icon: 'chart',
    kicker: '03 / Erişim',
    title: 'Hesap Gerektirmez',
    desc: 'Verilerini gir, programını al, çık. Hiçbir hesap, şifre veya kayıt yok. Sıfır sürtünme.',
    tags: ['Hesapsız', 'Anında', 'Gizliliğe Saygılı'],
  },
];

const steps = [
  { n: '01', t: 'Bilgilerini Gir', d: '6 kısa adımda yaşın, hedefin ve sporunu belirle.', icon: 'target' },
  { n: '02', t: 'Programını Al', d: 'Bilimsel motor, saniyeler içinde optimize haftalık programı çıkarır.', icon: 'spark' },
  { n: '03', t: 'Antrenmana Başla', d: 'Programını indir ya da kaydet, egzersizleri uygula.', icon: 'bolt' },
];

const sports = [
  { i: 'fist', l: 'MMA / Dövüş' },
  { i: 'ball', l: 'Futbol' },
  { i: 'basketball', l: 'Basketbol' },
  { i: 'run', l: 'Atletizm' },
  { i: 'swim', l: 'Yüzme' },
  { i: 'dumbbell', l: 'Genel Fitness' },
];

const footerCols = [
  { h: 'UYGULAMA', l: ['Program Oluştur', 'Egzersizler'] },
  { h: 'ŞİRKET', l: ['Hakkımızda', 'İletişim'] },
  { h: 'HUKUK', l: ['Gizlilik', 'Kullanım'] },
];

export default function LandingPage() {
  return (
    <PageShell>
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        minHeight: 'calc(100vh - 64px)',
        display: 'grid',
        placeItems: 'center',
        padding: '60px 24px 80px',
        overflow: 'hidden',
      }}>
        <div className="mesh-bg" />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 1100, width: '100%' }}>
          <Reveal>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 28, flexWrap: 'wrap' }}>
              <Badge accent dot>KURAL TABANLI MOTOR · v1.0</Badge>
              <Badge>NSCA / ACSM 2026</Badge>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="font-display" style={{
              fontSize: 'clamp(48px, 9vw, 140px)',
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: '-0.04em',
              margin: 0,
            }}>
              Forge Edilen<br />
              <span style={{
                background: 'linear-gradient(120deg, var(--accent) 0%, var(--accent-2) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontStyle: 'italic',
                fontWeight: 600,
              }}>antrenman.</span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="font-display" style={{
              fontSize: 'clamp(16px, 1.8vw, 22px)',
              color: 'var(--text-2)',
              maxWidth: 600,
              margin: '28px auto 0',
              lineHeight: 1.5,
              fontWeight: 400,
            }}>
              <span style={{ color: 'var(--text)' }}>Senin İçin Tasarlandı.</span> Yapay zekâ değil — bilim.
              Tahminlere değil, kanıta dayalı formüle güveniyoruz.
            </p>
          </Reveal>

          {/* ahme7 branding */}
          <Reveal delay={310}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 10,
              marginTop: 20,
            }}>
              <Ahme7Logo size={28} />
              <span style={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontSize: 13,
                color: 'var(--text-3)',
                letterSpacing: '0.06em',
              }}>
                by <span style={{ color: 'var(--text-2)' }}>ahme7 solution</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 40, flexWrap: 'wrap' }}>
              <Link href="/onboarding" style={{ textDecoration: 'none' }}>
                <Button variant="primary" glow iconAfter="arrowRight">
                  Programını Oluştur
                </Button>
              </Link>
              <Link href="/library" style={{ textDecoration: 'none' }}>
                <Button variant="ghost" icon="play">
                  Egzersizleri Keşfet
                </Button>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={520}>
            <div className="hero-stats" style={{
              marginTop: 72,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 0,
              borderTop: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
            }}>
              {stats.map((s, i) => (
                <div key={i} style={{
                  padding: '24px 16px',
                  borderLeft: i ? '1px solid var(--border)' : 'none',
                  textAlign: 'left',
                }}>
                  <div className="font-display tabular" style={{ fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 600, lineHeight: 1, letterSpacing: '-0.02em' }}>
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="uppercase-sm" style={{ marginTop: 8 }}>{s.label}</div>
                  <div style={{ color: 'var(--text-3)', fontSize: 11, marginTop: 4 }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── FEATURES ─────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, gap: 24, flexWrap: 'wrap' }}>
              <div style={{ maxWidth: 560 }}>
                <div className="uppercase-sm" style={{ marginBottom: 14 }}>— Özellikler</div>
                <h2 className="font-display" style={{
                  fontSize: 'clamp(30px, 5vw, 60px)',
                  fontWeight: 600,
                  lineHeight: 1,
                  margin: 0,
                  letterSpacing: '-0.03em',
                }}>
                  Üç parça,<br />tek mekanik.
                </h2>
              </div>
              <p style={{ color: 'var(--text-2)', fontSize: 16, maxWidth: 380, lineHeight: 1.6 }}>
                A·FORGE üç temel sistemden oluşur: profili okuyan motor, kuralları uygulayan jeneratör, bilimsel gerekçe üreteci.
              </p>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {features.map((f, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="glass hover-glow" style={{
                  padding: 28,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                  minHeight: 320,
                  height: '100%',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#04140C',
                      boxShadow: '0 12px 32px -12px var(--accent-glow)',
                    }}>
                      <Icon name={f.icon} size={24} stroke={2} />
                    </div>
                    <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 11, letterSpacing: '0.1em' }}>
                      {f.kicker}
                    </div>
                  </div>

                  <div style={{ flex: 1 }}>
                    <h3 className="font-display" style={{
                      fontSize: 24,
                      fontWeight: 600,
                      margin: '0 0 10px',
                      letterSpacing: '-0.015em',
                    }}>{f.title}</h3>
                    <p style={{ color: 'var(--text-2)', lineHeight: 1.6, margin: 0, fontSize: 14 }}>{f.desc}</p>
                  </div>

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {f.tags.map((t) => <Badge key={t}>{t}</Badge>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section style={{
        padding: '80px 24px',
        background: 'var(--bg-1)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <div className="uppercase-sm" style={{ marginBottom: 14 }}>— Süreç</div>
              <h2 className="font-display" style={{
                fontSize: 'clamp(30px, 5vw, 60px)',
                fontWeight: 600,
                lineHeight: 1,
                margin: 0,
                letterSpacing: '-0.03em',
              }}>
                Nasıl Çalışır?
              </h2>
              <p style={{ color: 'var(--text-2)', fontSize: 16, maxWidth: 500, margin: '18px auto 0', lineHeight: 1.6 }}>
                Üç adım. Hesaplanmış kararlar. Anlık çıktı.
              </p>
            </div>
          </Reveal>

          <div className="how-it-works-grid" style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 28,
          }}>
            <div style={{
              position: 'absolute',
              top: 52,
              left: '16%',
              right: '16%',
              height: 1,
              background: 'linear-gradient(90deg, transparent, var(--accent) 20%, var(--accent-2) 80%, transparent)',
              opacity: 0.4,
              zIndex: 0,
            }} />

            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 160}>
                <div style={{ position: 'relative', textAlign: 'center', zIndex: 1 }}>
                  <div style={{
                    width: 96,
                    height: 96,
                    margin: '0 auto 24px',
                    borderRadius: '50%',
                    background: 'var(--bg-2)',
                    border: '1px solid var(--border-strong)',
                    display: 'grid',
                    placeItems: 'center',
                    position: 'relative',
                  }}>
                    <div style={{
                      position: 'absolute',
                      inset: 8,
                      borderRadius: '50%',
                      border: '1px dashed var(--accent)',
                      opacity: 0.4,
                      animation: `spin ${20 + i * 4}s linear infinite`,
                    }} />
                    <div style={{ color: 'var(--accent)' }}>
                      <Icon name={s.icon} size={32} stroke={1.6} />
                    </div>
                    <div className="font-mono" style={{
                      position: 'absolute',
                      top: -8,
                      right: -8,
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: 'var(--accent)',
                      color: '#04140C',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 700,
                      fontSize: 11,
                    }}>{s.n}</div>
                  </div>
                  <h3 className="font-display" style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>{s.t}</h3>
                  <p style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.6, margin: 0, maxWidth: 260, marginInline: 'auto' }}>
                    {s.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={500}>
            <div style={{ textAlign: 'center', marginTop: 64 }}>
              <Link href="/onboarding" style={{ textDecoration: 'none' }}>
                <Button variant="primary" iconAfter="arrowRight">
                  Hadi Başlayalım
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── SPORTS ───────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal>
            <div style={{ marginBottom: 40 }}>
              <div className="uppercase-sm" style={{ marginBottom: 14 }}>— Spor Dalları</div>
              <h2 className="font-display" style={{
                fontSize: 'clamp(26px, 4vw, 52px)',
                fontWeight: 600,
                lineHeight: 1,
                margin: 0,
                letterSpacing: '-0.03em',
                maxWidth: 700,
              }}>
                Yaptığın spora özel — <span style={{ color: 'var(--text-3)' }}>generic değil, spesifik.</span>
              </h2>
            </div>
          </Reveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 1,
            background: 'var(--border)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            overflow: 'hidden',
          }}>
            {sports.map((s, i) => (
              <Reveal key={s.l} delay={i * 70}>
                <SportTile icon={s.i} label={s.l} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA STRIP ────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 50% 60% at 50% 50%, var(--accent-glow) 0%, transparent 70%)',
          opacity: 0.35,
        }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', textAlign: 'center' }}>
          <Reveal>
            <h2 className="font-display" style={{
              fontSize: 'clamp(36px, 7vw, 96px)',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              margin: 0,
            }}>
              İlk programın<br />
              <span style={{ color: 'var(--accent)' }}>2 dakikada.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ marginTop: 40 }}>
              <Link href="/onboarding" style={{ textDecoration: 'none' }}>
                <Button variant="primary" glow iconAfter="arrowRight">
                  Şimdi Başla
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '48px 24px 32px',
        background: 'var(--bg-1)',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="footer-grid" style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: 32,
            marginBottom: 40,
          }}>
            {/* Brand */}
            <div>
              <ForgeLogo size={32} />
              {/* ahme7 solution branding */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 10,
                marginBottom: 14,
              }}>
                <Ahme7Logo size={20} />
                <span style={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontSize: 12,
                  color: 'var(--text-3)',
                  letterSpacing: '0.04em',
                }}>
                  ahme7 solution
                </span>
              </div>
              <p style={{ color: 'var(--text-2)', fontSize: 13, maxWidth: 300, lineHeight: 1.6, margin: 0 }}>
                Kurallarla çalışan kişisel antrenman jeneratörü. Hesap gerektirmez. Türkiye&apos;de geliştirildi.
              </p>
            </div>
            {footerCols.map((c) => (
              <div key={c.h}>
                <div className="uppercase-sm" style={{ marginBottom: 14 }}>{c.h}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {c.l.map((x) => (
                    <li key={x}>
                      <a href="#" style={{ color: 'var(--text-2)', fontSize: 13, textDecoration: 'none' }}>
                        {x}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: 28,
            borderTop: '1px solid var(--border)',
            color: 'var(--text-3)',
            fontSize: 12,
            flexWrap: 'wrap',
            gap: 10,
          }}>
            <div className="font-mono">© 2026 A·FORGE — TÜM HAKLARI SAKLIDIR.</div>
            <div className="font-mono">
              SİSTEM DURUMU: <span style={{ color: 'var(--accent)' }}>● TÜM SİSTEMLER ÇALIŞIYOR</span>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </PageShell>
  );
}

/* ─── AHME7 LOGO SVG COMPONENT ────────────────────────────────────────────── */
function Ahme7Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="ahme7Bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0C1835" />
          <stop offset="100%" stopColor="#081022" />
        </linearGradient>
        <linearGradient id="ahme7Star" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="30%" stopColor="#F8FAFC" />
          <stop offset="70%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="ahme7StarB" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="50%" stopColor="#B4C0CC" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <radialGradient id="ahme7Glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#E2E8F0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#94A3B8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Background circle */}
      <circle cx="50" cy="50" r="50" fill="url(#ahme7Bg)" />
      {/* Outer subtle ring */}
      <circle cx="50" cy="50" r="46" stroke="#1E2D4A" strokeWidth="1" fill="none" />
      {/* 8-pointed star: first 4-pointed rotated square */}
      <polygon
        points="50,12 56,44 88,50 56,56 50,88 44,56 12,50 44,44"
        fill="url(#ahme7Star)"
        opacity="0.95"
      />
      {/* Second rotated 4-pointed */}
      <polygon
        points="50,18 61,39 82,50 61,61 50,82 39,61 18,50 39,39"
        fill="url(#ahme7StarB)"
        opacity="0.5"
      />
      {/* Center highlight */}
      <circle cx="50" cy="50" r="7" fill="url(#ahme7Glow)" />
      {/* Subtle cross lines */}
      <line x1="50" y1="18" x2="50" y2="82" stroke="#F8FAFC" strokeWidth="0.5" opacity="0.3" />
      <line x1="18" y1="50" x2="82" y2="50" stroke="#F8FAFC" strokeWidth="0.5" opacity="0.3" />
      <line x1="26" y1="26" x2="74" y2="74" stroke="#F8FAFC" strokeWidth="0.5" opacity="0.2" />
      <line x1="74" y1="26" x2="26" y2="74" stroke="#F8FAFC" strokeWidth="0.5" opacity="0.2" />
    </svg>
  );
}

/* ─── SPORT TILE (client-interactive hover) ───────────────────────────────── */
function SportTile({ icon, label, index }: { icon: string; label: string; index: number }) {
  return (
    <div style={{
      background: 'var(--bg-1)',
      padding: '28px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      alignItems: 'flex-start',
      minHeight: 160,
      transition: 'background var(--dur-fast)',
      cursor: 'pointer',
      height: '100%',
    }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-2)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--bg-1)')}
    >
      <div style={{ color: 'var(--accent)' }}>
        <Icon name={icon} size={28} stroke={1.5} />
      </div>
      <div className="font-display" style={{ fontSize: 18, fontWeight: 600 }}>{label}</div>
      <div className="font-mono" style={{ color: 'var(--text-3)', fontSize: 10, marginTop: 'auto' }}>
        0{index + 1} / 06
      </div>
    </div>
  );
}
