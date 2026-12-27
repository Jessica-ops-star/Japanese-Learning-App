import React, { useRef, useState } from 'react';
import { Download, Upload, Flame, BookOpen, Trophy } from 'lucide-react';
import { UserProgress, VocabEntry } from '../types';
import { exportProgressJson, importProgressJson } from '../utils/storage';

interface ProgressViewProps {
  progress: UserProgress;
  allEntries: VocabEntry[];
  onImport: (next: UserProgress) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ progress, allEntries, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const knownCount = Object.values(progress.wordStatus).filter((s) => s === 'known').length;
  const reviseCount = Object.values(progress.wordStatus).filter((s) => s === 'revise').length;
  const weakList = Object.values(progress.weakWords)
    .sort((a, b) => b.misses - a.misses)
    .map((w) => ({
      ...w,
      entry: allEntries.find((e) => e.id === w.id),
    }))
    .filter((w) => w.entry);

  const handleExport = () => {
    const data = exportProgressJson(progress);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nihongo-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = importProgressJson(String(reader.result ?? ''));
      if (parsed) {
        onImport(parsed);
        setImportMsg('Backup imported successfully!');
      } else {
        setImportMsg('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="grid-cards">
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#c2410c', fontWeight: 700 }}>
            <Flame size={18} /> Daily Streak
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 6 }}>
            {progress.streakDays} {progress.streakDays === 1 ? 'day' : 'days'}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--primary)', fontWeight: 700 }}>
            <BookOpen size={18} /> Words Studied
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 6 }}>
            {knownCount} <span style={{ fontSize: '0.95rem', color: 'var(--muted)' }}>known · {reviseCount} revise</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Trophy size={18} /> Lesson Stats
        </h3>
        {Object.keys(progress.lessons).length === 0 ? (
          <p style={{ color: 'var(--muted)', margin: 0 }}>No quizzes completed yet.</p>
        ) : (
          Object.entries(progress.lessons).map(([key, stat]) => {
            const acc =
              stat.totalQuestions > 0
                ? Math.round((stat.totalCorrect / stat.totalQuestions) * 100)
                : 0;
            return (
              <div
                key={key}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border)',
                  flexWrap: 'wrap',
                  gap: 8,
                }}
              >
                <strong>{key.toUpperCase()}</strong>
                <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                  Best: {stat.bestScore} pts · Attempts: {stat.attempts} · Accuracy: {acc}%
                </span>
              </div>
            );
          })
        )}
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Weak Words (Most Missed)</h3>
        {weakList.length === 0 ? (
          <p style={{ color: 'var(--muted)', margin: 0 }}>No missed words recorded yet.</p>
        ) : (
          weakList.slice(0, 15).map((w) => (
            <div
              key={w.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid var(--border)',
                gap: 12,
              }}
            >
              <div>
                <span className="jp" style={{ fontWeight: 700 }}>
                  {w.entry!.kanji || w.entry!.reading}
                </span>{' '}
                {w.entry!.kanji && (
                  <span className="jp" style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>
                    ({w.entry!.reading})
                  </span>
                )}
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{w.entry!.meaning}</div>
              </div>
              <span className="pill">{w.misses}× missed</span>
            </div>
          ))
        )}
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Backup & Restore</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn" onClick={handleExport}>
            <Download size={16} /> Export Backup
          </button>
          <button className="btn" onClick={() => fileInputRef.current?.click()}>
            <Upload size={16} /> Import Backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>
        {importMsg && <p style={{ marginTop: 10, marginBottom: 0, fontWeight: 600 }}>{importMsg}</p>}
      </div>
    </div>
  );
};
