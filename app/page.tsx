import Link from 'next/link';
import Navbar from '@/components/Navbar';

const tools = [
  { href: '/table', icon: '📋', title: 'Table Generator', desc: 'Kisi bhi number ki table generate karo. Range set karo, print karo!', color: '#f7971e' },
  { href: '/squares', icon: '🟦', title: 'Squares & Cubes', desc: 'n² aur n³ dono ek saath dekho. Range table bhi available hai.', color: '#21d4fd' },
  { href: '/quiz', icon: '🧠', title: 'Quiz Mode', desc: 'Tables ka practice karo quiz se. Score track karo aur improve karo!', color: '#b721ff' },
  { href: '/lcm-hcf', icon: '🔢', title: 'LCM & HCF', desc: 'Do ya zyada numbers ka LCM aur HCF calculate karo instantly.', color: '#00f5a0' },
  { href: '/prime', icon: '✨', title: 'Prime Numbers', desc: 'Kisi bhi range mein prime numbers find karo easily.', color: '#ffd200' },
  { href: '/factorial', icon: '❗', title: 'Factorial Calculator', desc: 'n! calculate karo. Step by step breakdown ke saath.', color: '#ff416c' },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🧮</div>
          <h1 style={{
            fontFamily: "'Baloo 2', cursive",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #f7971e, #ffd200, #21d4fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0 0 16px'
          }}>MathTools</h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.15rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
            Student ka sabse bada dost! Tables, Squares, Quiz, LCM HCF — sab kuch ek jagah. 🎯
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {tools.map(t => (
            <Link key={t.href} href={t.href} style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '20px', padding: '28px', cursor: 'pointer', transition: 'all 0.25s',
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>{t.icon}</div>
                <h3 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.3rem', fontWeight: 700, color: t.color, margin: '0 0 10px' }}>{t.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{t.desc}</p>
                <div style={{ marginTop: '20px', display: 'inline-block', background: `${t.color}20`, border: `1px solid ${t.color}50`, color: t.color, borderRadius: '8px', padding: '6px 16px', fontSize: '0.85rem', fontWeight: 700, fontFamily: "'Baloo 2', cursive" }}>
                  Open →
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '60px', color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>
          Made with ❤️ for students by Arbaaz Chouhan
        </div>
      </div>
    </>
  );
}
