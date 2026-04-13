'use client';
import { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';

type Question = { n: number; m: number; answer: number };
type Result = { question: string; correct: boolean; userAnswer: number; rightAnswer: number };

export default function QuizPage() {
  const [tableFrom, setTableFrom] = useState('2');
  const [tableTo, setTableTo] = useState('12');
  const [multFrom, setMultFrom] = useState('1');
  const [multTo, setMultTo] = useState('12');
  const [totalQ, setTotalQ] = useState('10');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(0);

  const generateQuestions = () => {
    const nf = parseInt(tableFrom), nt = parseInt(tableTo);
    const mf = parseInt(multFrom), mt = parseInt(multTo);
    const total = parseInt(totalQ);
    const qs: Question[] = [];
    for (let i = 0; i < total; i++) {
      const n = Math.floor(Math.random() * (nt - nf + 1)) + nf;
      const m = Math.floor(Math.random() * (mt - mf + 1)) + mf;
      qs.push({ n, m, answer: n * m });
    }
    return qs;
  };

  const start = () => {
    const qs = generateQuestions();
    setQuestions(qs);
    setCurrent(0);
    setResults([]);
    setScore(0);
    setUserAnswer('');
    setFeedback(null);
    setTimer(0);
    setStarted(true);
    setFinished(false);
  };

  useEffect(() => {
    if (!started || finished) return;
    const interval = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, [started, finished]);

  const submitAnswer = useCallback(() => {
    if (!userAnswer.trim() || feedback) return;
    const q = questions[current];
    const ua = parseInt(userAnswer);
    const correct = ua === q.answer;
    const fb = correct ? 'correct' : 'wrong';
    setFeedback(fb);
    if (correct) setScore(s => s + 1);
    setResults(prev => [...prev, {
      question: `${q.n} × ${q.m}`,
      correct,
      userAnswer: ua,
      rightAnswer: q.answer
    }]);
    setTimeout(() => {
      if (current + 1 >= questions.length) {
        setFinished(true);
        setStarted(false);
      } else {
        setCurrent(c => c + 1);
        setUserAnswer('');
        setFeedback(null);
      }
    }, 1000);
  }, [userAnswer, feedback, questions, current]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && started && !finished) submitAnswer();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [submitAnswer, started, finished]);

  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '100px 24px 60px' }}>
        <h1 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2.2rem', fontWeight: 800, color: '#b721ff', marginBottom: '8px' }}>
          🧠 Quiz Mode
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>Tables ka practice karo aur score improve karo!</p>

        {/* Setup */}
        {!started && !finished && (
          <div className="glass" style={{ padding: '28px' }}>
            <h2 style={{ fontFamily: "'Baloo 2', cursive", color: '#ffd200', marginBottom: '20px' }}>⚙️ Quiz Setup</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Tables From</label>
                <input type="number" value={tableFrom} onChange={e => setTableFrom(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Tables To</label>
                <input type="number" value={tableTo} onChange={e => setTableTo(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Multiply From</label>
                <input type="number" value={multFrom} onChange={e => setMultFrom(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Multiply To</label>
                <input type="number" value={multTo} onChange={e => setMultTo(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', display: 'block' }}>Total Questions</label>
                <input type="number" value={totalQ} onChange={e => setTotalQ(e.target.value)} />
              </div>
            </div>
            <button className="btn-primary" style={{ marginTop: '24px', width: '100%', fontSize: '1.1rem', padding: '14px' }} onClick={start}>
              🚀 Start Quiz
            </button>
          </div>
        )}

        {/* Quiz Active */}
        {started && !finished && questions.length > 0 && (
          <div>
            {/* Progress */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>
              <span>Question {current + 1} / {questions.length}</span>
              <span>⏱ {Math.floor(timer / 60).toString().padStart(2,'0')}:{(timer % 60).toString().padStart(2,'0')}</span>
              <span>Score: {score}</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginBottom: '32px' }}>
              <div style={{ height: '100%', width: `${((current) / questions.length) * 100}%`, background: 'linear-gradient(90deg,#b721ff,#21d4fd)', borderRadius: '3px', transition: 'width 0.3s' }} />
            </div>

            <div className="glass" style={{ padding: '40px', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '3rem', fontWeight: 800, color: '#ffd200', marginBottom: '8px' }}>
                {questions[current].n} × {questions[current].m} = ?
              </div>
              <div style={{ marginTop: '32px', position: 'relative' }}>
                <input
                  type="number"
                  placeholder="Type your answer..."
                  value={userAnswer}
                  onChange={e => setUserAnswer(e.target.value)}
                  disabled={!!feedback}
                  autoFocus
                  style={{
                    textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, padding: '16px',
                    border: `2px solid ${feedback === 'correct' ? '#00f5a0' : feedback === 'wrong' ? '#ff416c' : 'rgba(255,255,255,0.2)'}`,
                  }}
                />
              </div>
              {feedback && (
                <div className="pop" style={{ marginTop: '20px', fontSize: '1.5rem', fontWeight: 800, fontFamily: "'Baloo 2', cursive", color: feedback === 'correct' ? '#00f5a0' : '#ff416c' }}>
                  {feedback === 'correct' ? '✅ Sahi Jawab!' : `❌ Galat! Sahi tha: ${questions[current].answer}`}
                </div>
              )}
              {!feedback && (
                <button className="btn-primary" style={{ marginTop: '24px', padding: '14px 40px', fontSize: '1.1rem' }} onClick={submitAnswer}>
                  Submit (or press Enter)
                </button>
              )}
            </div>
          </div>
        )}

        {/* Results */}
        {finished && (
          <div>
            <div className="glass" style={{ padding: '36px', textAlign: 'center', marginBottom: '28px' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>
                {pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'}
              </div>
              <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2rem', color: '#ffd200', margin: '0 0 8px' }}>
                {score} / {questions.length} Score
              </h2>
              <div style={{ fontSize: '3rem', fontWeight: 800, fontFamily: "'Baloo 2', cursive", color: pct >= 80 ? '#00f5a0' : pct >= 50 ? '#ffd200' : '#ff416c' }}>
                {pct}%
              </div>
              <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '8px' }}>
                Time: {Math.floor(timer / 60)}m {timer % 60}s
              </p>
              <button className="btn-primary" style={{ marginTop: '20px' }} onClick={start}>
                🔄 Try Again
              </button>
              <button className="btn-outline" style={{ marginTop: '20px', marginLeft: '12px' }} onClick={() => { setFinished(false); setStarted(false); }}>
                ⚙️ Change Settings
              </button>
            </div>

            <div className="glass" style={{ padding: '24px' }}>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", color: '#21d4fd', marginBottom: '16px' }}>📊 Detailed Results</h3>
              {results.map((r, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.06)'
                }}>
                  <span style={{ fontWeight: 600 }}>Q{i + 1}: {r.question}</span>
                  <span style={{ color: r.correct ? '#00f5a0' : '#ff416c', fontWeight: 700 }}>
                    {r.correct ? `✅ ${r.userAnswer}` : `❌ ${r.userAnswer} (Sahi: ${r.rightAnswer})`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
