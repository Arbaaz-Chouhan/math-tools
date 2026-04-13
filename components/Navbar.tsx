'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: '🏠 Home' },
  { href: '/table', label: '📋 Tables' },
  { href: '/squares', label: '🟦 Squares & Cubes' },
  { href: '/quiz', label: '🧠 Quiz Mode' },
  { href: '/lcm-hcf', label: '🔢 LCM & HCF' },
  { href: '/prime', label: '✨ Prime Numbers' },
  { href: '/factorial', label: '❗ Factorial' },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(15,12,41,0.85)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      padding: '0 24px', height: '68px',
      display: 'flex', alignItems: 'center', gap: '8px',
      overflowX: 'auto'
    }}>
      <span style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: '1.3rem', color: '#ffd200', marginRight: '16px', whiteSpace: 'nowrap' }}>
        🧮 MathTools
      </span>
      {links.map(l => (
        <Link key={l.href} href={l.href} style={{
          padding: '6px 14px', borderRadius: '10px', textDecoration: 'none',
          fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap',
          fontFamily: "'Nunito', sans-serif",
          background: pathname === l.href ? 'linear-gradient(135deg,#f7971e,#ffd200)' : 'rgba(255,255,255,0.06)',
          color: pathname === l.href ? '#1a1000' : 'rgba(255,255,255,0.8)',
          border: pathname === l.href ? 'none' : '1px solid rgba(255,255,255,0.1)',
          transition: 'all 0.2s'
        }}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
