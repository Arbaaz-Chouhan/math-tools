'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

export default function TablePage() {
  const [number, setNumber] = useState('');
  const [from, setFrom] = useState('1');
  const [to, setTo] = useState('20');
  const [multiRange, setMultiRange] = useState(false);
  const [numFrom, setNumFrom] = useState('2');
  const [numTo, setNumTo] = useState('10');
  const [result, setResult] = useState<number[][]>([]);
  const [singleResult, setSingleResult] = useState<number[]>([]);

  const generateSingle = () => {
    const n = parseInt(number);
    const f = parseInt(from);
    const t = parseInt(to);
    if (!n || isNaN(n) || isNaN(f) || isNaN(t)) return;
    const rows = [];
    for (let i = f; i <= t; i++) rows.push(i);
    setSingleResult(rows);
    setResult([]);
  };

  const generateMulti = () => {
    const nf = parseInt(numFrom);
    const nt = parseInt(numTo);
    const f = parseInt(from);
    const t = parseInt(to);
    if (isNaN(nf) || isNaN(nt) || isNaN(f) || isNaN(t)) return;
    const tables = [];
    for (let n = nf; n <= nt; n++) {
      const rows = [];
      for (let i = f; i <= t; i++) rows.push(i);
      tables.push([n, ...rows]);
    }
    setResult(tables);
    setSingleResult([]);
  };

  const handlePrint = () => window.print();

  const n = parseInt(number);

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '100px 24px 60px' }}>
        <h1 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2.2rem', fontWeight: 800, color: '#f7971e', marginBottom: '8px' }}>
          📋 Table Generator
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>Kisi bhi number ki multiplication table generate karo!</p>

        {/* Mode Toggle */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '28px' }}>
          <button className="btn-primary" style={{ background: !multiRange ? 'linear-gradient(135deg,#f7971e,#ffd200)' : 'rgba(255,255,255,0.08)', color: !multiRange ? '#1a1000' : '#fff', border: multiRange ? '1px solid rgba(255,255,255,0.2)' : 'none' }} onClick={() => setMultiRange(false)}>
            Single Table
          </button>
          <button className="btn-primary" style={{ background: multiRange ? 'linear-gradient(135deg,#f7971e,#ffd200)' : 'rgba(255,255,255,0.08)', color: multiRange ? '#1a1000' : '#fff', border: !multiRange ? '1px solid rgba(255,255,255,0.2)' : 'none' }} onClick={() => setMultiRange(true)}>
            Range Tables (2 to 20)
          </button>
        </div>

        {/* Input Section */}
        <div className="glass" style={{ padding: '28px', marginBottom: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
            {!multiRange ? (
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Number</label>
                <input type="number" placeholder="e.g. 7" value={number} onChange={e => setNumber(e.target.value)} />
              </div>
            ) : (
              <>
                <div>
                  <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Tables From</label>
                  <input type="number" placeholder="2" value={numFrom} onChange={e => setNumFrom(e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Tables To</label>
                  <input type="number" placeholder="10" value={numTo} onChange={e => setNumTo(e.target.value)} />
                </div>
              </>
            )}
            <div>
              <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Multiply From</label>
              <input type="number" placeholder="1" value={from} onChange={e => setFrom(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Multiply To</label>
              <input type="number" placeholder="20" value={to} onChange={e => setTo(e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={multiRange ? generateMulti : generateSingle}>
              🚀 Generate Table
            </button>
            {(singleResult.length > 0 || result.length > 0) && (
              <button className="btn-outline" onClick={handlePrint}>🖨️ Print</button>
            )}
          </div>
        </div>

        {/* Single Table Result */}
        {singleResult.length > 0 && !isNaN(n) && (
          <div className="glass" style={{ padding: '28px' }}>
            <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.5rem', color: '#ffd200', marginBottom: '20px' }}>
              Table of {n}
            </h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '300px' }}>
                <thead>
                  <tr>
                    <th className="table-cell table-header">Multiplication</th>
                    <th className="table-cell table-header">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {singleResult.map((i, idx) => (
                    <tr key={i} className={idx % 2 === 0 ? 'table-row-even' : 'table-row-odd'}>
                      <td className="table-cell" style={{ color: 'rgba(255,255,255,0.7)' }}>{n} × {i}</td>
                      <td className="table-cell" style={{ fontWeight: 700, fontSize: '1.1rem', color: '#21d4fd' }}>{n * i}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Multi Table Result */}
        {result.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {result.map(tableData => {
              const tableNum = tableData[0];
              const multipliers = tableData.slice(1);
              return (
                <div key={tableNum} className="glass" style={{ padding: '20px' }}>
                  <h3 style={{ fontFamily: "'Baloo 2', cursive", color: '#ffd200', marginBottom: '14px', fontSize: '1.1rem' }}>
                    Table of {tableNum}
                  </h3>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                      {multipliers.map((i, idx) => (
                        <tr key={i} className={idx % 2 === 0 ? 'table-row-even' : 'table-row-odd'}>
                          <td className="table-cell" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>{tableNum} × {i}</td>
                          <td className="table-cell" style={{ fontWeight: 700, color: '#21d4fd', fontSize: '0.9rem' }}>{tableNum * i}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
