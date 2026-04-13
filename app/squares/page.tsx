'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

export default function SquaresPage() {
  const [from, setFrom] = useState('1');
  const [to, setTo] = useState('20');
  const [showSquares, setShowSquares] = useState(true);
  const [showCubes, setShowCubes] = useState(true);
  const [showRoot, setShowRoot] = useState(false);
  const [data, setData] = useState<number[]>([]);

  const generate = () => {
    const f = parseInt(from);
    const t = parseInt(to);
    if (isNaN(f) || isNaN(t) || f > t) return;
    const arr = [];
    for (let i = f; i <= t; i++) arr.push(i);
    setData(arr);
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '100px 24px 60px' }}>
        <h1 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2.2rem', fontWeight: 800, color: '#21d4fd', marginBottom: '8px' }}>
          🟦 Squares & Cubes
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>n², n³ aur √n ek saath dekho!</p>

        <div className="glass" style={{ padding: '28px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: 1, minWidth: '120px' }}>
              <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>From</label>
              <input type="number" placeholder="1" value={from} onChange={e => setFrom(e.target.value)} />
            </div>
            <div style={{ flex: 1, minWidth: '120px' }}>
              <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>To</label>
              <input type="number" placeholder="20" value={to} onChange={e => setTo(e.target.value)} />
            </div>
            <button className="btn-primary" onClick={generate}>🚀 Generate</button>
          </div>

          {/* Toggles */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
            {[
              { label: 'n² Squares', val: showSquares, set: setShowSquares, color: '#21d4fd' },
              { label: 'n³ Cubes', val: showCubes, set: setShowCubes, color: '#b721ff' },
              { label: '√n Root', val: showRoot, set: setShowRoot, color: '#00f5a0' },
            ].map(({ label, val, set, color }) => (
              <button key={label} onClick={() => set(!val)} style={{
                padding: '8px 18px', borderRadius: '10px', border: `2px solid ${color}`,
                background: val ? color : 'transparent', color: val ? '#000' : color,
                fontWeight: 700, fontFamily: "'Nunito', sans-serif", cursor: 'pointer', transition: 'all 0.2s'
              }}>
                {val ? '✓' : '○'} {label}
              </button>
            ))}
          </div>
        </div>

        {data.length > 0 && (
          <div className="glass" style={{ padding: '24px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '300px' }}>
              <thead>
                <tr>
                  <th className="table-cell table-header">n</th>
                  {showSquares && <th className="table-cell table-header">n² (Square)</th>}
                  {showCubes && <th className="table-cell table-header">n³ (Cube)</th>}
                  {showRoot && <th className="table-cell table-header">√n (Root)</th>}
                </tr>
              </thead>
              <tbody>
                {data.map((i, idx) => (
                  <tr key={i} className={idx % 2 === 0 ? 'table-row-even' : 'table-row-odd'}>
                    <td className="table-cell" style={{ fontWeight: 700, color: '#ffd200', fontSize: '1.05rem' }}>{i}</td>
                    {showSquares && <td className="table-cell" style={{ color: '#21d4fd', fontWeight: 600 }}>{i * i}</td>}
                    {showCubes && <td className="table-cell" style={{ color: '#b721ff', fontWeight: 600 }}>{i * i * i}</td>}
                    {showRoot && <td className="table-cell" style={{ color: '#00f5a0', fontWeight: 600 }}>{Math.sqrt(i).toFixed(4)}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
