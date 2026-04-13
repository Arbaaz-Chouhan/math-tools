'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

function factorial(n: number): bigint {
  let result = BigInt(1);
  for (let i = 2; i <= n; i++) result *= BigInt(i);
  return result;
}

export default function FactorialPage() {
  const [num, setNum] = useState('');
  const [result, setResult] = useState<{ n: number; value: string; steps: string[] } | null>(null);

  const calculate = () => {
    const n = parseInt(num);
    if (isNaN(n) || n < 0 || n > 100) return;
    const value = factorial(n).toString();
    const steps: string[] = [];
    if (n === 0 || n === 1) {
      steps.push(`${n}! = 1 (by definition)`);
    } else {
      const parts = [];
      for (let i = n; i >= 1; i--) parts.push(i.toString());
      steps.push(`${n}! = ${parts.join(' × ')}`);
      // show partial results
      let running = BigInt(1);
      for (let i = 1; i <= Math.min(n, 10); i++) {
        running *= BigInt(i);
        if (i === n) steps.push(`= ${running.toString()}`);
        else steps.push(`${i}! = ${running.toString()}`);
      }
      if (n > 10) steps.push(`... aur ${n}! = ${value}`);
    }
    setResult({ n, value, steps });
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '100px 24px 60px' }}>
        <h1 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2.2rem', fontWeight: 800, color: '#ff416c', marginBottom: '8px' }}>
          ❗ Factorial Calculator
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>n! calculate karo step by step breakdown ke saath! (max: 100)</p>

        <div className="glass" style={{ padding: '28px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '160px' }}>
              <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Number (0 to 100)</label>
              <input type="number" placeholder="e.g. 10" value={num} onChange={e => setNum(e.target.value)} min="0" max="100" />
            </div>
            <button className="btn-primary" onClick={calculate}>Calculate {num ? `${num}!` : ''}</button>
          </div>
        </div>

        {/* Quick buttons */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
          {[5, 10, 12, 15, 20].map(n => (
            <button key={n} onClick={() => { setNum(n.toString()); }} style={{
              background: 'rgba(255,65,108,0.15)', border: '1px solid rgba(255,65,108,0.4)',
              color: '#ff416c', borderRadius: '10px', padding: '8px 16px', cursor: 'pointer',
              fontWeight: 700, fontFamily: "'Baloo 2', cursive"
            }}>
              {n}!
            </button>
          ))}
        </div>

        {result && (
          <div className="glass" style={{ padding: '28px' }}>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px' }}>
                {result.n}! =
              </div>
              <div style={{
                fontFamily: "'Baloo 2', cursive", fontSize: result.value.length > 20 ? '1.2rem' : '2.5rem',
                fontWeight: 800, color: '#ff416c', wordBreak: 'break-all', lineHeight: 1.3
              }}>
                {result.value}
              </div>
              {result.value.length > 10 && (
                <div style={{ marginTop: '8px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>
                  ({result.value.length} digits)
                </div>
              )}
            </div>

            <div>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", color: '#ffd200', marginBottom: '14px' }}>📖 Step by Step</h3>
              {result.steps.map((step, i) => (
                <div key={i} style={{
                  padding: '10px 14px', marginBottom: '8px',
                  background: i === 0 ? 'rgba(255,65,108,0.1)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${i === 0 ? 'rgba(255,65,108,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  borderRadius: '10px', fontSize: '0.9rem', color: i === 0 ? '#ff416c' : 'rgba(255,255,255,0.75)',
                  fontWeight: i === 0 ? 700 : 400, fontFamily: "'Nunito', sans-serif",
                  wordBreak: 'break-all'
                }}>
                  {step}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '16px', padding: '14px', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
              💡 <strong style={{ color: '#ffd200' }}>Factorial kya hai?</strong> n! = 1 × 2 × 3 × ... × n. Permutations aur Combinations mein use hota hai!
            </div>
          </div>
        )}
      </div>
    </>
  );
}
