'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

/* ─── BUTTON ──────────────────────────────────────────────────────────────── */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  glow?: boolean;
  icon?: string;
  iconAfter?: string;
  as?: 'button' | 'a';
  href?: string;
}

export function Button({
  children,
  variant = 'primary',
  glow = false,
  icon,
  iconAfter,
  className = '',
  style,
  ...rest
}: ButtonProps) {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: variant === 'primary' ? '14px 28px' : '12px 24px',
    borderRadius: 999,
    border: variant === 'primary' ? 'none' : '1px solid var(--border)',
    background: variant === 'primary'
      ? 'linear-gradient(135deg, var(--accent), var(--accent-dim))'
      : 'var(--bg-1)',
    color: variant === 'primary' ? '#04140C' : 'var(--text)',
    fontFamily: '"Space Grotesk", sans-serif',
    fontWeight: 600,
    fontSize: 15,
    cursor: 'pointer',
    transition: 'all var(--dur) var(--ease)',
    textDecoration: 'none',
    whiteSpace: 'nowrap' as const,
    ...style,
  };

  return (
    <button
      className={`${glow ? 'btn-pulse-glow' : ''} ${className}`}
      style={baseStyle}
      {...rest}
    >
      {icon && <Icon name={icon} size={18} />}
      {children}
      {iconAfter && <Icon name={iconAfter} size={18} />}
    </button>
  );
}

/* ─── BADGE ───────────────────────────────────────────────────────────────── */
interface BadgeProps {
  children: React.ReactNode;
  accent?: boolean;
  dot?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Badge({ children, accent = false, dot = false, className = '', style }: BadgeProps) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 12px',
        borderRadius: 999,
        fontSize: 11,
        fontFamily: '"Space Grotesk", sans-serif',
        fontWeight: 600,
        letterSpacing: '0.06em',
        background: accent ? 'rgba(0,229,160,0.1)' : 'var(--bg-2)',
        color: accent ? 'var(--accent)' : 'var(--text-2)',
        border: `1px solid ${accent ? 'rgba(0,229,160,0.3)' : 'var(--border)'}`,
        ...style,
      }}
    >
      {dot && (
        <span style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: accent ? 'var(--accent)' : 'var(--text-2)',
          boxShadow: accent ? '0 0 8px var(--accent)' : 'none',
          flexShrink: 0,
        }} />
      )}
      {children}
    </span>
  );
}

/* ─── MGBADGE ─────────────────────────────────────────────────────────────── */
const MG_CLASS_MAP: Record<string, string> = {
  chest: 'mg-chest',
  back: 'mg-back',
  shoulders: 'mg-shoulder',
  shoulder: 'mg-shoulder',
  quads: 'mg-leg',
  hamstrings: 'mg-leg',
  glutes: 'mg-leg',
  leg: 'mg-leg',
  biceps: 'mg-arm',
  triceps: 'mg-arm',
  arm: 'mg-arm',
  core: 'mg-core',
  calves: 'mg-leg',
  full_body: 'mg-full',
  full: 'mg-full',
  cardio: 'mg-cardio',
};

interface MGBadgeProps {
  group: string;
  label: string;
}

export function MGBadge({ group, label }: MGBadgeProps) {
  const cls = MG_CLASS_MAP[group] ?? 'mg-full';
  return <span className={`mg-badge ${cls}`}>{label}</span>;
}

/* ─── ICON ────────────────────────────────────────────────────────────────── */
interface IconProps {
  name: string;
  size?: number;
  stroke?: number;
  style?: React.CSSProperties;
  className?: string;
}

const ICON_PATHS: Record<string, React.ReactNode> = {
  arrowRight: <><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></>,
  arrowLeft: <><path d="M19 12H5" /><path d="M11 18l-6-6 6-6" /></>,
  check: <path d="M5 12l5 5L20 7" />,
  close: <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>,
  dumbbell: <><path d="M6 4v16" /><path d="M2 8v8" /><path d="M18 4v16" /><path d="M22 8v8" /><path d="M6 12h12" /></>,
  flame: <path d="M12 2s4 4 4 8a4 4 0 1 1-8 0c0-2 1-3 1-3s-2 1-3 4a6 6 0 1 0 12 0c0-5-6-9-6-9z" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.5-4.5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-7 8-7s8 3 8 7" /></>,
  eye: <><path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  eyeOff: <><path d="M3 3l18 18" /><path d="M10.6 6.1A10 10 0 0 1 12 6c6 0 10 8 10 8a17 17 0 0 1-3.8 4.6" /><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2" /><path d="M9.9 4.4A10 10 0 0 0 2 12s4 8 10 8c1.6 0 3-.4 4.3-1" /></>,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  chart: <><path d="M3 3v18h18" /><rect x="7" y="12" width="3" height="6" /><rect x="12" y="8" width="3" height="10" /><rect x="17" y="4" width="3" height="14" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4" /><path d="M8 3v4" /><path d="M3 10h18" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  fist: <><path d="M7 11V8a2 2 0 0 1 4 0v3" /><path d="M11 11V7a2 2 0 0 1 4 0v4" /><path d="M15 11V9a2 2 0 0 1 4 0v5a7 7 0 0 1-14 0v-2a2 2 0 0 1 2-2h8z" /></>,
  ball: <><circle cx="12" cy="12" r="9" /><path d="M12 3v18" /><path d="M3 12h18" /><path d="M5 6.5C7 9 10 10 12 10s5-1 7-3.5" /><path d="M5 17.5C7 15 10 14 12 14s5 1 7 3.5" /></>,
  run: <><circle cx="13" cy="4" r="2" /><path d="M5 22l4-7-3-5 5-3 3 4 4-1" /><path d="M9 15l-3 4" /></>,
  swim: <><circle cx="17" cy="6" r="2" /><path d="M2 14c2 1 3 1 5 0s3-1 5 0 3 1 5 0 3-1 5 0" /><path d="M2 19c2 1 3 1 5 0s3-1 5 0 3 1 5 0 3-1 5 0" /><path d="M6 11l4-3 3 2 4-3" /></>,
  basketball: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3v18" /><path d="M6 6c2 2 3 4 3 6s-1 4-3 6" /><path d="M18 6c-2 2-3 4-3 6s1 4 3 6" /></>,
  home: <><path d="M3 12l9-9 9 9" /><path d="M5 10v10h14V10" /></>,
  building: <><rect x="4" y="3" width="16" height="18" /><path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1" /></>,
  tools: <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-7 7 2.5 2.5 7-7a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.5-2.5 2.6-2.6z" /></>,
  alert: <><path d="M12 2L1 21h22L12 2z" /><path d="M12 9v4" /><circle cx="12" cy="17" r="1" fill="currentColor" /></>,
  play: <path d="M6 4l14 8-14 8V4z" />,
  bookmark: <path d="M6 3h12v18l-6-4-6 4V3z" />,
  layers: <><path d="M12 2l10 5-10 5L2 7l10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></>,
  spark: <><path d="M12 3v3" /><path d="M12 18v3" /><path d="M3 12h3" /><path d="M18 12h3" /><path d="M5.6 5.6l2.1 2.1" /><path d="M16.3 16.3l2.1 2.1" /><path d="M5.6 18.4l2.1-2.1" /><path d="M16.3 7.7l2.1-2.1" /></>,
  refresh: <><path d="M3 12a9 9 0 0 1 15-6.7l3 2.7" /><path d="M21 12a9 9 0 0 1-15 6.7L3 16" /><path d="M21 3v6h-6" /><path d="M3 21v-6h6" /></>,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
  google: (
    <>
      <path d="M22 12c0-1-.1-1.9-.3-2.8H12v5.4h5.6c-.2 1.3-1 2.5-2.2 3.2v2.6h3.5c2.1-1.9 3.1-4.7 3.1-8.4z" fill="#4285F4" stroke="none" />
      <path d="M12 22c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.2 1-3.8 1-2.9 0-5.4-2-6.3-4.6H2.1v2.9C3.9 19.5 7.6 22 12 22z" fill="#34A853" stroke="none" />
      <path d="M5.7 13c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V5.5H2.1A10 10 0 0 0 1 12c0 1.6.4 3.1 1.1 4.5l3.6-3.5z" fill="#FBBC04" stroke="none" />
      <path d="M12 4.8c1.6 0 3.1.6 4.2 1.7l3.1-3.1C17.5 1.7 15 1 12 1 7.6 1 3.9 3.5 2.1 7l3.6 2.8C6.6 6.8 9.1 4.8 12 4.8z" fill="#EA4335" stroke="none" />
    </>
  ),
};

export function Icon({ name, size = 20, stroke = 1.7, style, className }: IconProps) {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
    >
      {paths}
    </svg>
  );
}

/* ─── FORGE LOGO ──────────────────────────────────────────────────────────── */
interface ForgeLogoProps {
  size?: number;
}

export function ForgeLogo({ size = 40 }: ForgeLogoProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: size, height: size, position: 'relative', display: 'grid', placeItems: 'center' }}>
        <svg viewBox="0 0 40 40" width={size} height={size}>
          <defs>
            <linearGradient id="lg-mark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--accent-2)" />
            </linearGradient>
          </defs>
          <path d="M20 3 L36 12 L36 28 L20 37 L4 28 L4 12 Z" fill="none" stroke="url(#lg-mark)" strokeWidth="2" />
          <path d="M20 11 L28 15.5 L28 24.5 L20 29 L12 24.5 L12 15.5 Z" fill="var(--accent)" opacity="0.18" />
          <path d="M14 18 L20 14 L26 18 L26 24 L20 28 L14 24 Z" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
      </div>
      <div className="font-display" style={{
        fontWeight: 700,
        fontSize: size * 0.42,
        letterSpacing: '0.18em',
        lineHeight: 1,
      }}>
        A·FORGE
      </div>
    </div>
  );
}

/* ─── REVEAL ──────────────────────────────────────────────────────────────── */
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: keyof React.JSX.IntrinsicElements;
}

export function Reveal({ children, delay = 0, className = '', style = {}, as: As = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = As as any;

  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

/* ─── COUNTER ─────────────────────────────────────────────────────────────── */
interface CounterProps {
  to: number;
  suffix?: string;
  duration?: number;
}

export function Counter({ to, suffix = '', duration = 1400 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        const t0 = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - t0) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setV(Math.round(to * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular">
      {v}{suffix}
    </span>
  );
}

/* ─── PAGE SHELL ──────────────────────────────────────────────────────────── */
interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function PageShell({ children, className = '', style }: PageShellProps) {
  return (
    <div className={`anim-page-in ${className}`} style={style}>
      {children}
    </div>
  );
}
