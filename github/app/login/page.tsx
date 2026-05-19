'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Badge, Button, ForgeLogo, Icon, PageShell, Reveal } from '@/components/ui';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const onChange = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/profile');
  };

  return (
    <PageShell>
      <div className="auth-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1.05fr 1fr',
        minHeight: 'calc(100vh - 64px)',
      }}>
        {/* LEFT — Brand panel */}
        <div style={{
          position: 'relative',
          overflow: 'hidden',
          background: 'var(--bg-1)',
          padding: '64px 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          borderRight: '1px solid var(--border)',
        }}>
          {/* Mesh bg */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 30% 50%, #000 0%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 30% 50%, #000 0%, transparent 75%)',
            opacity: 0.5,
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute',
            top: '30%',
            left: '20%',
            width: 600,
            height: 600,
            background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 60%)',
            opacity: 0.5,
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }} />

          {/* Top — Logo */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ForgeLogo size={42} />
            </Link>
          </div>

          {/* Middle — Headline */}
          <div style={{ position: 'relative', zIndex: 1, maxWidth: 540 }}>
            <Reveal>
              <div className="uppercase-sm" style={{ marginBottom: 16 }}>— Welcome to the forge</div>
              <h1 className="font-display" style={{
                fontSize: 'clamp(48px, 6vw, 80px)',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                margin: 0,
              }}>
                Dönüşümün<br />
                <span style={{
                  background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontStyle: 'italic',
                  fontWeight: 600,
                }}>burada başlıyor.</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p style={{ color: 'var(--text-2)', fontSize: 18, lineHeight: 1.6, marginTop: 28, maxWidth: 440 }}>
                Hesabını oluştur, kişisel programını sakla, ilerlemeni takip et.
                Her şey senin için forge edildi.
              </p>
            </Reveal>

            {/* Mini stats */}
            <Reveal delay={400}>
              <div style={{
                marginTop: 56,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, auto)',
                gap: 32,
                paddingTop: 32,
                borderTop: '1px solid var(--border)',
              }}>
                {[
                  { v: '12K+', l: 'Aktif Kullanıcı' },
                  { v: '98%', l: 'Memnuniyet' },
                  { v: '5.0★', l: 'App Store' },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-display tabular" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1 }}>{s.v}</div>
                    <div className="uppercase-sm" style={{ fontSize: 10, marginTop: 4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Bottom — meta */}
          <div style={{
            position: 'relative',
            zIndex: 1,
            color: 'var(--text-3)',
            fontFamily: 'JetBrains Mono',
            fontSize: 11,
            letterSpacing: '0.08em',
          }}>
            v1.0.0 / TR-2026 / RULES-ENGINE
          </div>
        </div>

        {/* RIGHT — Form panel */}
        <div style={{
          padding: '64px 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <div style={{ maxWidth: 420, width: '100%', margin: '0 auto' }}>
            <Reveal>
              <div className="uppercase-sm" style={{ marginBottom: 16 }}>
                — {mode === 'login' ? 'Hoş Geldin' : 'Kayıt Ol'}
              </div>
              <h2 className="font-display" style={{
                fontSize: 42,
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                margin: 0,
              }}>
                {mode === 'login' ? 'Tekrar hoş geldin.' : 'Hesap oluştur.'}
              </h2>
              <p style={{ color: 'var(--text-2)', marginTop: 12, fontSize: 15 }}>
                {mode === 'login' ? 'Programına devam et.' : '30 saniyede başla.'}
              </p>
            </Reveal>

            {/* Mode toggle */}
            <Reveal delay={100}>
              <div style={{
                marginTop: 32,
                background: 'var(--bg-1)',
                border: '1px solid var(--border)',
                borderRadius: 999,
                padding: 4,
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 2,
              }}>
                {[
                  { v: 'login', l: 'Giriş Yap' },
                  { v: 'register', l: 'Kayıt Ol' },
                ].map((o) => (
                  <button
                    key={o.v}
                    onClick={() => setMode(o.v as 'login' | 'register')}
                    style={{
                      padding: '10px 0',
                      borderRadius: 999,
                      border: 0,
                      background: mode === o.v ? 'var(--accent)' : 'transparent',
                      color: mode === o.v ? '#04140C' : 'var(--text-2)',
                      fontFamily: 'Space Grotesk',
                      fontWeight: 600,
                      fontSize: 13,
                      cursor: 'pointer',
                      transition: 'all var(--dur-fast)',
                      boxShadow: mode === o.v ? '0 0 16px -2px var(--accent-glow)' : 'none',
                    }}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </Reveal>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              key={mode}
              className="anim-page-in"
              style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              {mode === 'register' && (
                <FormField label="Ad Soyad">
                  <input
                    className="input"
                    placeholder="Mehmet Yılmaz"
                    value={form.name}
                    onChange={(e) => onChange('name', e.target.value)}
                  />
                </FormField>
              )}

              <FormField label="E-posta">
                <input
                  className="input"
                  type="email"
                  placeholder="sen@aforge.com"
                  value={form.email}
                  onChange={(e) => onChange('email', e.target.value)}
                />
              </FormField>

              <FormField
                label="Şifre"
                action={
                  mode === 'login' ? (
                    <a href="#" style={{ color: 'var(--accent)', fontSize: 12, textDecoration: 'none', fontFamily: 'Space Grotesk', fontWeight: 600 }}>
                      Unuttun mu?
                    </a>
                  ) : null
                }
              >
                <div style={{ position: 'relative' }}>
                  <input
                    className="input"
                    type={showPw ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => onChange('password', e.target.value)}
                    style={{ paddingRight: 56 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 0,
                      color: 'var(--text-3)',
                      cursor: 'pointer',
                      padding: 8,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon name={showPw ? 'eyeOff' : 'eye'} size={18} />
                  </button>
                </div>
              </FormField>

              <Button
                variant="primary"
                glow
                type="submit"
                iconAfter="arrowRight"
                style={{ width: '100%', marginTop: 12, justifyContent: 'center' }}
              >
                {mode === 'login' ? 'Giriş Yap' : 'Hesap Oluştur'}
              </Button>

              {/* Divider */}
              <div className="div-label" style={{ margin: '4px 0' }}>VEYA</div>

              <button
                type="button"
                onClick={() => router.push('/profile')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  width: '100%',
                  padding: '14px 24px',
                  borderRadius: 999,
                  border: '1px solid var(--border)',
                  background: 'var(--bg-1)',
                  color: 'var(--text)',
                  fontFamily: 'Space Grotesk',
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: 'pointer',
                  transition: 'all var(--dur-fast)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--border-strong)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                <Icon name="google" size={18} stroke={0} />
                Google ile {mode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
              </button>
            </form>

            {/* Switch mode */}
            <div style={{ marginTop: 32, color: 'var(--text-2)', fontSize: 13, textAlign: 'center' }}>
              {mode === 'login' ? 'Hesabın yok mu?' : 'Zaten üye misin?'}{' '}
              <button
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                style={{
                  background: 'none',
                  border: 0,
                  color: 'var(--accent)',
                  fontFamily: 'Space Grotesk',
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {mode === 'login' ? 'Kayıt Ol' : 'Giriş Yap'}
              </button>
            </div>

            <div style={{ marginTop: 40, color: 'var(--text-3)', fontSize: 11, textAlign: 'center', lineHeight: 1.6 }}>
              Devam ederek{' '}
              <a href="#" style={{ color: 'var(--text-2)' }}>Kullanım Şartları</a>
              {' '}ve{' '}
              <a href="#" style={{ color: 'var(--text-2)' }}>Gizlilik Politikası</a>
              &apos;nı kabul etmiş olursun.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .auth-grid { grid-template-columns: 1fr !important; }
          .auth-grid > div:first-child { min-height: 360px; padding: 40px 32px !important; }
          .auth-grid > div:last-child { padding: 40px 32px !important; }
        }
      `}</style>
    </PageShell>
  );
}

/* ─── FORM FIELD ─────────────────────────────────────────────────────────────── */
function FormField({
  label,
  children,
  action,
}: {
  label: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <label className="uppercase-sm" style={{ fontSize: 10 }}>— {label}</label>
        {action}
      </div>
      {children}
    </div>
  );
}
