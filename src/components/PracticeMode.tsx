import React, { useState, useEffect, useMemo } from 'react';
import { Timer, Flame, Trophy, RotateCcw, CheckCircle2, XCircle, Play } from 'lucide-react';
import { QuestionType, UserProgress, VocabEntry } from '../types';

interface PracticeModeProps {
  entries: VocabEntry[];
  levelPool: VocabEntry[];
  lessonKey: string;
  lessonTitle: string;
  progress: UserProgress;
  onFinishQuiz: (
    lessonKey: string,
    score: number,
    total: number,
    correctCount: number,
    missedIds: string[]
  ) => void;
}

interface QuizQuestion {
  entry: VocabEntry;
  type: QuestionType;
  prompt: string;
  subPrompt?: string;
  correctAnswer: string;
  options: string[];
}

interface MistakeItem {
  question: QuizQuestion;
  chosenAnswer: string;
}

const OPTION_SHAPES = ['▲', '◆', '●', '■'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestions(
  targetEntries: VocabEntry[],
  levelPool: VocabEntry[],
  questionType: QuestionType | 'mixed',
  progress: UserProgress
): QuizQuestion[] {
  // Weight weak/revise words to appear more often
  const weighted: VocabEntry[] = [];
  for (const e of targetEntries) {
    const isWeak = Boolean(progress.weakWords[e.id]);
    const isRevise = progress.wordStatus[e.id] === 'revise';
    const copies = isWeak || isRevise ? 2 : 1;
    for (let i = 0; i < copies; i++) weighted.push(e);
  }

  const seenIds = new Set<string>();
  const ordered: VocabEntry[] = [];
  for (const item of shuffle(weighted)) {
    if (!seenIds.has(item.id)) {
      seenIds.add(item.id);
      ordered.push(item);
      if (ordered.length >= 20) break;
    }
  }
  const questions: QuizQuestion[] = [];

  for (const entry of ordered) {
    let qType: QuestionType;
    if (questionType === 'mixed') {
      const available: QuestionType[] = ['jp-to-en', 'en-to-jp'];
      if (entry.kanji) available.push('kanji-to-reading');
      qType = available[Math.floor(Math.random() * available.length)];
    } else if (questionType === 'kanji-to-reading' && !entry.kanji) {
      qType = 'jp-to-en';
    } else {
      qType = questionType;
    }

    let prompt = '';
    let subPrompt: string | undefined;
    let correctAnswer = '';
    let distractors: string[] = [];

    if (qType === 'jp-to-en') {
      prompt = entry.kanji || entry.reading;
      subPrompt = entry.kanji ? entry.reading : undefined;
      correctAnswer = entry.meaning;
      distractors = levelPool
        .filter((x) => x.id !== entry.id && x.meaning !== correctAnswer)
        .map((x) => x.meaning);
    } else if (qType === 'en-to-jp') {
      prompt = entry.meaning;
      correctAnswer = entry.kanji ? `${entry.kanji} (${entry.reading})` : entry.reading;
      distractors = levelPool
        .filter((x) => x.id !== entry.id && x.meaning !== entry.meaning)
        .map((x) => (x.kanji ? `${x.kanji} (${x.reading})` : x.reading))
        .filter((ans) => ans !== correctAnswer);
    } else {
      prompt = entry.kanji;
      correctAnswer = entry.reading;
      distractors = levelPool
        .filter((x) => x.id !== entry.id && x.reading !== correctAnswer)
        .map((x) => x.reading);
    }

    const uniqueDistractors = Array.from(new Set(distractors));
    const pickedWrong = shuffle(uniqueDistractors).slice(0, 3);
    if (pickedWrong.length < 3) continue;

    questions.push({
      entry,
      type: qType,
      prompt,
      subPrompt,
      correctAnswer,
      options: shuffle([correctAnswer, ...pickedWrong]),
    });
  }

  return questions;
}

export const PracticeMode: React.FC<PracticeModeProps> = ({
  entries,
  levelPool,
  lessonKey,
  lessonTitle,
  progress,
  onFinishQuiz,
}) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [questionType, setQuestionType] = useState<QuestionType | 'mixed'>('mixed');
  const [useTimer, setUseTimer] = useState(true);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);

  const currentQ = questions[qIndex];

  const startQuiz = (subset?: VocabEntry[]) => {
    const qs = buildQuestions(subset ?? entries, levelPool, questionType, progress);
    setQuestions(qs);
    setQIndex(0);
    setSelected(null);
    setTimeLeft(15);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setMistakes([]);
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing' || !useTimer || selected !== null) return;
    if (timeLeft <= 0) {
      handleAnswer('__TIME_UP__');
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, useTimer, selected, timeLeft]);

  const handleAnswer = (choice: string) => {
    if (selected !== null || !currentQ) return;
    setSelected(choice);

    const isCorrect = choice === currentQ.correctAnswer;
    if (isCorrect) {
      const nextStreak = streak + 1;
      const timeBonus = useTimer ? timeLeft * 20 : 0;
      const gained = 100 + timeBonus + nextStreak * 25;
      setScore((s) => s + gained);
      setStreak(nextStreak);
      setCorrectCount((c) => c + 1);
    } else {
      setStreak(0);
      setMistakes((prev) => [
        ...prev,
        {
          question: currentQ,
          chosenAnswer: choice === '__TIME_UP__' ? 'Time up' : choice,
        },
      ]);
    }
  };

  const handleNext = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setSelected(null);
      setTimeLeft(15);
    } else {
      const missedIds = mistakes.map((m) => m.question.entry.id);
      onFinishQuiz(lessonKey, score, questions.length, correctCount, missedIds);
      setPhase('summary');
    }
  };

  const mistakeEntries = useMemo(
    () => Array.from(new Set(mistakes.map((m) => m.question.entry))),
    [mistakes]
  );

  if (phase === 'setup') {
    return (
      <div className="card" style={{ maxWidth: 560, margin: '0 auto' }}>
        <h2 style={{ marginTop: 0 }}>Practice Quiz — {lessonTitle}</h2>
        <p style={{ color: 'var(--muted)', marginBottom: 20 }}>
          Kahoot-style 4-option quiz. Weak words and words marked for revision appear more often.
        </p>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}>Question Type</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(
              [
                ['mixed', 'Mixed'],
                ['jp-to-en', 'Japanese → English'],
                ['en-to-jp', 'English → Japanese'],
                ['kanji-to-reading', 'Kanji → Reading'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                className={`btn btn-sm ${questionType === val ? 'btn-primary' : ''}`}
                onClick={() => setQuestionType(val)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontWeight: 600 }}>
            <input
              type="checkbox"
              checked={useTimer}
              onChange={(e) => setUseTimer(e.target.checked)}
            />
            <Timer size={16} /> 15-second timer per question (bonus points)
          </label>
        </div>

        <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => startQuiz()}>
          <Play size={16} /> Start Quiz
        </button>
      </div>
    );
  }

  if (phase === 'summary') {
    const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    return (
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <Trophy size={40} color="#d97706" />
          <h2 style={{ margin: '8px 0 4px' }}>Quiz Complete!</h2>
          <p style={{ color: 'var(--muted)', margin: 0 }}>
            Score: <strong>{score}</strong> · Correct: <strong>{correctCount}/{questions.length}</strong> ({accuracy}%)
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
          <button className="btn btn-primary" onClick={() => startQuiz()}>
            <RotateCcw size={16} /> Play Again
          </button>
          {mistakeEntries.length > 0 && (
            <button className="btn btn-warning" onClick={() => startQuiz(mistakeEntries)}>
              <RotateCcw size={16} /> Retry Mistakes ({mistakeEntries.length})
            </button>
          )}
        </div>

        {mistakes.length > 0 ? (
          <div>
            <h3 style={{ marginBottom: 10 }}>Mistakes to Review</h3>
            {mistakes.map((m, idx) => (
              <div
                key={idx}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  border: '1px solid var(--border)',
                  marginBottom: 8,
                  background: '#fef2f2',
                }}
              >
                <div className="jp" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  {m.question.prompt}
                </div>
                <div style={{ fontSize: '0.88rem', color: '#b91c1c', marginTop: 4 }}>
                  Your answer: {m.chosenAnswer}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#15803d', fontWeight: 600, marginTop: 2 }}>
                  Correct answer: {m.question.correctAnswer}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--success)', fontWeight: 600 }}>
            Perfect score! No mistakes.
          </p>
        )}
      </div>
    );
  }

  if (!currentQ) return null;

  return (
    <div>
      <div className="controls-bar">
        <div className="pill">
          Question {qIndex + 1} / {questions.length}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {useTimer && (
            <div className="pill" style={{ color: timeLeft <= 5 ? 'var(--danger)' : 'var(--text)' }}>
              <Timer size={14} /> {timeLeft}s
            </div>
          )}
          <div className="pill streak">
            <Flame size={14} /> {streak}
          </div>
          <div className="pill">{score} pts</div>
        </div>
      </div>

      <div className="card" style={{ textAlign: 'center', padding: '28px 18px' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600, marginBottom: 8 }}>
          {currentQ.type === 'jp-to-en'
            ? 'Japanese → English'
            : currentQ.type === 'en-to-jp'
            ? 'English → Japanese'
            : 'Kanji → Reading'}
        </div>
        <div className="jp" style={{ fontSize: '1.8rem', fontWeight: 700 }}>
          {currentQ.prompt}
        </div>
        {currentQ.subPrompt && (
          <div className="jp" style={{ fontSize: '1.1rem', color: 'var(--primary)', marginTop: 4 }}>
            {currentQ.subPrompt}
          </div>
        )}
      </div>

      <div className="kahoot-grid">
        {currentQ.options.map((opt, idx) => {
          const isChosen = selected === opt;
          const isCorrect = opt === currentQ.correctAnswer;
          const showResult = selected !== null;
          let extraClass = '';
          if (showResult) {
            if (isCorrect) extraClass = 'correct-ring';
            else if (!isChosen) extraClass = 'dimmed';
          }
          return (
            <button
              key={opt}
              disabled={selected !== null}
              onClick={() => handleAnswer(opt)}
              className={`kahoot-opt opt-${idx} jp ${extraClass}`}
            >
              <span style={{ fontSize: '1.1rem', opacity: 0.9 }}>{OPTION_SHAPES[idx]}</span>
              <span style={{ flex: 1 }}>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div
          className="card"
          style={{
            marginTop: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            {selected === currentQ.correctAnswer ? (
              <>
                <CheckCircle2 color="#16a34a" /> Correct!
              </>
            ) : (
              <>
                <XCircle color="#dc2626" /> Correct answer: {currentQ.correctAnswer}
              </>
            )}
          </div>
          <button className="btn btn-primary" onClick={handleNext}>
            {qIndex + 1 < questions.length ? 'Next Question' : 'See Results'}
          </button>
        </div>
      )}
    </div>
  );
};
