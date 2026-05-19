'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ForgeLogo } from '@/components/ui';

const NAV_LINKS = [
  { href: '/', label: 'Anasayfa' },
  { href: '/onboarding', label: 'Program Oluştur' },
  { href: '/library', label: 'Egzersizler' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          height: 64,
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          background: 'rgba(10,10,11,0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', color: 'inherit', flexShrink: 0 }}>
          <ForgeLogo size={30} />
        </Link>

        {/* Nav links — desktop */}
        <div className="nav-links-desktop" style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1, justifyContent: 'center' }}>
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: '8px 16px',
                  borderRadius: 999,
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 500,
                  fontSize: 14,
                  textDecoration: 'none',
                  color: isActive ? 'var(--accent)' : 'var(--text-2)',
                  background: isActive ? 'rgba(0,229,160,0.08)' : 'transparent',
                  border: `1px solid ${isActive ? 'rgba(0,229,160,0.2)' : 'transparent'}`,
                  transition: 'all var(--dur-fast) var(--ease)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'var(--text)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'var(--text-2)';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, marginLeft: 'auto' }}>
          <span className="font-mono nav-status" style={{ color: 'var(--accent)', fontSize: 12, letterSpacing: '0.06em' }}>
            ● ONLINE
          </span>
          {/* Hamburger — mobile only */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü"
            style={{
              background: 'none',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '6px 10px',
              cursor: 'pointer',
              color: 'var(--text-2)',
              display: 'none',
              flexDirection: 'column',
              gap: 4,
              lineHeight: 0,
            }}
          >
            <span style={{ display: 'block', width: 18, height: 2, background: 'currentColor', borderRadius: 999, transition: `transform var(--dur-fast), opacity var(--dur-fast)`, transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }} />
            <span style={{ display: 'block', width: 18, height: 2, background: 'currentColor', borderRadius: 999, transition: `opacity var(--dur-fast)`, opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: 'block', width: 18, height: 2, background: 'currentColor', borderRadius: 999, transition: `transform var(--dur-fast), opacity var(--dur-fast)`, transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          className="nav-mobile-menu"
          style={{
            position: 'fixed',
            top: 64,
            left: 0,
            right: 0,
            zIndex: 49,
            background: 'rgba(10,10,11,0.97)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--border)',
            padding: '16px 24px 24px',
            animation: 'pageIn 200ms var(--ease) both',
          }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block',
                  padding: '14px 0',
                  borderBottom: '1px solid var(--border)',
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 600,
                  fontSize: 16,
                  textDecoration: 'none',
                  color: isActive ? 'var(--accent)' : 'var(--text)',
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
