'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

function sieve(n: number): boolean[] {
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) isPrime[j] = false;
    }
  }
  return isPrime;
}

function isPrimeCheck(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

export default function PrimePage() {
  const [from, setFrom] = useState('1');
  const [to, setTo] = useState('100');
  const [primes, setPrimes] = useState<number[]>([]);
  const [singleNum, setSingleNum] = useState('');
  const [singleResult, setSingleResult] = useState<boolean | null>(null);

  const generate = () => {
    const f = parseInt(from), t = parseInt(to);
    if (isNaN(f) || isNaN(t) || t > 10000) return;
    const isPrime = sieve(t);
    const result = [];
    for (let i = Math.max(2, f); i <= t; i++) if (isPrime[i]) result.push(i);
    setPrimes(result);
  };

  const checkSingle = () => {
    const n = parseInt(singleNum);
    if (isNaN(n)) return;
    setSingleResult(isPrimeCheck(n));
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '100px 24px 60px' }}>
        <h1 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2.2rem', fontWeight: 800, color: '#ffd200', marginBottom: '8px' }}>
          ✨ Prime Numbers
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>Sieve of Eratosthenes se prime numbers dhundho!</p>

        {/* Single number check */}
        <div className="glass" style={{ padding: '24px', marginBottom: '24px' }}>
          <h3 style={{ fontFamily: "'Baloo 2', cursive", color: '#ffd200', marginBottom: '16px' }}>🔍 Check Single Number</h3>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '160px' }}>
              <input type="number" placeholder="e.g. 97" value={singleNum} onChange={e => setSingleNum(e.target.value)} />
            </div>
            <button className="btn-primary" onClick={checkSingle}>Check</button>
          </div>
          {singleResult !== null && (
            <div className="pop" style={{ marginTop: '16px', fontFamily: "'Baloo 2', cursive", fontSize: '1.3rem', fontWeight: 700, color: singleResult ? '#00f5a0' : '#ff416c' }}>
              {singleResult ? `✅ ${singleNum} ek Prime Number hai!` : `❌ ${singleNum} Prime Number nahi hai.`}
            </div>
          )}
        </div>

        {/* Range generator */}
        <div className="glass" style={{ padding: '24px', marginBottom: '28px' }}>
          <h3 style={{ fontFamily: "'Baloo 2', cursive", color: '#ffd200', marginBottom: '16px' }}>📋 Range Mein Dhundho (max 10,000)</h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: 1, minWidth: '120px' }}>
              <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>From</label>
              <input type="number" value={from} onChange={e => setFrom(e.target.value)} />
            </div>
            <div style={{ flex: 1, minWidth: '120px' }}>
              <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>To</label>
              <input type="number" value={to} onChange={e => setTo(e.target.value)} />
            </div>
            <button className="btn-primary" onClick={generate}>🚀 Find Primes</button>
          </div>
        </div>

        {primes.length > 0 && (
          <div className="glass" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", color: '#ffd200', margin: 0 }}>
                {primes.length} Prime Numbers Found
              </h3>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)' }}>{from} to {to}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {primes.map(p => (
                <div key={p} style={{
                  background: 'rgba(255,210,0,0.12)', border: '1px solid rgba(255,210,0,0.3)',
                  borderRadius: '10px', padding: '8px 16px', color: '#ffd200',
                  fontWeight: 700, fontSize: '0.95rem', fontFamily: "'Baloo 2', cursive"
                }}>
                  {p}
                </div>
              ))}
            </div>
            <div style={{ marginTop: '20px', padding: '14px', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
              💡 <strong style={{ color: '#ffd200' }}>Prime Number kya hai?</strong> Jo sirf 1 aur khud se divide ho, kisi aur se nahi!
            </div>
          </div>
        )}
      </div>
    </>
  );
}
