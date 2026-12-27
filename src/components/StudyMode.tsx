import React, { useState } from 'react';
import { Volume2, Eye, EyeOff, Check, RotateCcw, List, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import { VocabEntry, WordStatus } from '../types';
import { speakJapanese } from '../utils/speech';

interface StudyModeProps {
  entries: VocabEntry[];
  lessonTitle: string;
  wordStatus: Record<string, WordStatus>;
  onSetStatus: (wordId: string, status: WordStatus) => void;
  onGoPractice: () => void;
}

export const StudyMode: React.FC<StudyModeProps> = ({
  entries,
  lessonTitle,
  wordStatus,
  onSetStatus,
  onGoPractice,
}) => {
  const [view, setView] = useState<'list' | 'flashcard'>('list');
  const [hideReading, setHideReading] = useState(false);
  const [hideMeaning, setHideMeaning] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  const knownCount = entries.filter((e) => wordStatus[e.id] === 'known').length;
  const reviseCount = entries.filter((e) => wordStatus[e.id] === 'revise').length;
  const currentCard = entries[cardIndex];

  return (
    <div>
      <div className="controls-bar">
        <div>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{lessonTitle}</h2>
          <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: '0.88rem' }}>
            {entries.length} words · {knownCount} known · {reviseCount} to revise
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${view === 'list' ? 'btn-primary' : ''}`}
            onClick={() => setView('list')}
          >
            <List size={15} /> List
          </button>
          <button
            className={`btn btn-sm ${view === 'flashcard' ? 'btn-primary' : ''}`}
            onClick={() => setView('flashcard')}
          >
            <Layers size={15} /> Flashcards
          </button>
          <button className="btn btn-sm btn-primary" onClick={onGoPractice}>
            Practice Quiz
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <button className="btn btn-sm" onClick={() => setHideReading((v) => !v)}>
          {hideReading ? <Eye size={14} /> : <EyeOff size={14} />}
          {hideReading ? 'Show Reading' : 'Hide Reading'}
        </button>
        <button className="btn btn-sm" onClick={() => setHideMeaning((v) => !v)}>
          {hideMeaning ? <Eye size={14} /> : <EyeOff size={14} />}
          {hideMeaning ? 'Show Meaning' : 'Hide Meaning'}
        </button>
      </div>

      {view === 'list' ? (
        <div>
          {entries.map((item) => {
            const status = wordStatus[item.id] ?? 'unseen';
            return (
              <div key={item.id} className="word-row">
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                    {item.kanji && (
                      <span className="jp" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                        {item.kanji}
                      </span>
                    )}
                    <span
                      className="jp"
                      style={{
                        fontSize: item.kanji ? '0.98rem' : '1.15rem',
                        fontWeight: item.kanji ? 500 : 700,
                        color: hideReading ? 'transparent' : 'var(--primary)',
                        background: hideReading ? 'var(--surface-2)' : 'transparent',
                        borderRadius: 6,
                        padding: hideReading ? '0 6px' : 0,
                        userSelect: hideReading ? 'none' : 'auto',
                      }}
                    >
                      {item.reading}
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontSize: '0.95rem',
                      color: hideMeaning ? 'transparent' : 'var(--text)',
                      background: hideMeaning ? 'var(--surface-2)' : 'transparent',
                      borderRadius: 6,
                      display: 'inline-block',
                      padding: hideMeaning ? '0 8px' : 0,
                      userSelect: hideMeaning ? 'none' : 'auto',
                    }}
                  >
                    {item.meaning}
                    {item.meaningAdded && (
                      <span
                        className="pill"
                        style={{
                          marginLeft: 8,
                          padding: '1px 7px',
                          fontSize: '0.72rem',
                          background: '#eef2ff',
                          color: '#4338ca',
                          borderColor: '#c7d2fe',
                        }}
                      >
                        Added
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-sm"
                    onClick={() => speakJapanese(item.reading)}
                    title="Hear pronunciation"
                  >
                    <Volume2 size={15} />
                  </button>
                  <button
                    className={`btn btn-sm ${status === 'known' ? 'btn-success' : ''}`}
                    onClick={() => onSetStatus(item.id, status === 'known' ? 'unseen' : 'known')}
                  >
                    <Check size={14} /> Known
                  </button>
                  <button
                    className={`btn btn-sm ${status === 'revise' ? 'btn-warning' : ''}`}
                    onClick={() => onSetStatus(item.id, status === 'revise' ? 'unseen' : 'revise')}
                  >
                    <RotateCcw size={14} /> Revise
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        currentCard && (
          <div>
            <div className="flashcard">
              <div style={{ fontSize: '0.82rem', color: 'var(--muted)', fontWeight: 600 }}>
                Card {cardIndex + 1} of {entries.length}
              </div>

              {currentCard.kanji && (
                <div className="jp" style={{ fontSize: '2rem', fontWeight: 700 }}>
                  {currentCard.kanji}
                </div>
              )}

              <div
                className="jp"
                style={{
                  fontSize: currentCard.kanji ? '1.35rem' : '1.85rem',
                  fontWeight: 700,
                  color: hideReading ? 'transparent' : 'var(--primary)',
                  background: hideReading ? 'var(--surface-2)' : 'transparent',
                  borderRadius: 8,
                  padding: '2px 12px',
                }}
              >
                {currentCard.reading}
              </div>

              <div
                style={{
                  fontSize: '1.1rem',
                  maxWidth: 520,
                  color: hideMeaning ? 'transparent' : 'var(--text)',
                  background: hideMeaning ? 'var(--surface-2)' : 'transparent',
                  borderRadius: 8,
                  padding: '4px 12px',
                }}
              >
                {currentCard.meaning}
                {currentCard.meaningAdded && (
                  <span
                    className="pill"
                    style={{
                      marginLeft: 8,
                      padding: '2px 8px',
                      fontSize: '0.75rem',
                      background: '#eef2ff',
                      color: '#4338ca',
                      borderColor: '#c7d2fe',
                    }}
                  >
                    Added
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <button className="btn btn-sm" onClick={() => speakJapanese(currentCard.reading)}>
                  <Volume2 size={15} /> Pronounce
                </button>
                <button
                  className={`btn btn-sm ${wordStatus[currentCard.id] === 'known' ? 'btn-success' : ''}`}
                  onClick={() =>
                    onSetStatus(
                      currentCard.id,
                      wordStatus[currentCard.id] === 'known' ? 'unseen' : 'known'
                    )
                  }
                >
                  <Check size={14} /> Known
                </button>
                <button
                  className={`btn btn-sm ${wordStatus[currentCard.id] === 'revise' ? 'btn-warning' : ''}`}
                  onClick={() =>
                    onSetStatus(
                      currentCard.id,
                      wordStatus[currentCard.id] === 'revise' ? 'unseen' : 'revise'
                    )
                  }
                >
                  <RotateCcw size={14} /> Revise Again
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
              <button
                className="btn"
                disabled={cardIndex === 0}
                onClick={() => setCardIndex((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <button
                className="btn"
                disabled={cardIndex === entries.length - 1}
                onClick={() => setCardIndex((i) => Math.min(entries.length - 1, i + 1))}
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
