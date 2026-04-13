'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

function gcd(a: number, b: number): number {
  while (b) { [a, b] = [b, a % b]; }
  return a;
}
function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}
function primeFactors(n: number): number[] {
  const factors: number[] = [];
  for (let d = 2; d * d <= n; d++) {
    while (n % d === 0) { factors.push(d); n = Math.floor(n / d); }
  }
  if (n > 1) factors.push(n);
  return factors;
}

export default function LcmHcfPage() {
  const [inputs, setInputs] = useState(['', '', '']);
  const [result, setResult] = useState<{ hcf: number; lcmVal: number; nums: number[] } | null>(null);

  const calculate = () => {
    const nums = inputs.map(v => parseInt(v)).filter(v => !isNaN(v) && v > 0);
    if (nums.length < 2) return;
    let h = nums[0], l = nums[0];
    for (let i = 1; i < nums.length; i++) {
      h = gcd(h, nums[i]);
      l = lcm(l, nums[i]);
    }
    setResult({ hcf: h, lcmVal: l, nums });
  };

  const addField = () => setInputs(prev => prev.length < 6 ? [...prev, ''] : prev);
  const removeField = (i: number) => setInputs(prev => prev.filter((_, idx) => idx !== i));

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '100px 24px 60px' }}>
        <h1 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2.2rem', fontWeight: 800, color: '#00f5a0', marginBottom: '8px' }}>
          🔢 LCM & HCF Calculator
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>Do ya zyada numbers ka LCM aur HCF nikalo instantly!</p>

        <div className="glass" style={{ padding: '28px', marginBottom: '28px' }}>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", color: '#ffd200', marginBottom: '20px' }}>Numbers Enter Karo</h2>
          {inputs.map((val, i) => (
            <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '12px', alignItems: 'center' }}>
              <input
                type="number"
                placeholder={`Number ${i + 1}`}
                value={val}
                onChange={e => {
                  const copy = [...inputs];
                  copy[i] = e.target.value;
                  setInputs(copy);
                }}
              />
              {inputs.length > 2 && (
                <button onClick={() => removeField(i)} style={{
                  background: '#ff416c20', border: '1px solid #ff416c50', color: '#ff416c',
                  borderRadius: '8px', padding: '10px 14px', cursor: 'pointer', fontWeight: 700, whiteSpace: 'nowrap'
                }}>✕</button>
              )}
            </div>
          ))}
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
            <button className="btn-outline" onClick={addField} style={{ borderColor: '#00f5a0', color: '#00f5a0' }}>
              + Add Number
            </button>
            <button className="btn-primary" onClick={calculate}>🔍 Calculate</button>
          </div>
        </div>

        {result && (
          <div>
            {/* Main Results */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div className="glass" style={{ padding: '28px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', fontWeight: 600 }}>HCF (Highest Common Factor)</div>
                <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '3rem', fontWeight: 800, color: '#00f5a0' }}>{result.hcf}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '8px' }}>sabse bada common factor</div>
              </div>
              <div className="glass" style={{ padding: '28px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', fontWeight: 600 }}>LCM (Least Common Multiple)</div>
                <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '3rem', fontWeight: 800, color: '#21d4fd' }}>{result.lcmVal}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '8px' }}>sabse chhota common multiple</div>
              </div>
            </div>

            {/* Prime Factorization */}
            <div className="glass" style={{ padding: '24px' }}>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", color: '#ffd200', marginBottom: '16px' }}>🔍 Prime Factorization</h3>
              {result.nums.map(n => {
                const factors = primeFactors(n);
                return (
                  <div key={n} style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, color: '#ffd200', minWidth: '50px' }}>{n} =</span>
                    <span style={{ color: '#21d4fd', fontWeight: 600 }}>
                      {factors.length > 0 ? factors.join(' × ') : n.toString()}
                    </span>
                    {factors.length === 0 && <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>(prime number)</span>}
                  </div>
                );
              })}
              <div style={{ marginTop: '16px', padding: '14px', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
                💡 <strong style={{ color: '#ffd200' }}>Yaad Rakho:</strong> HCM × LCM = Product of two numbers (jab sirf 2 numbers ho)
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
