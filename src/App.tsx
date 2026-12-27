import { useState } from 'react';
import { BookOpen, Flame, BarChart3, ChevronRight, GraduationCap, MessageSquare } from 'lucide-react';
import { JLPTLevel, ModeType, SectionType, UserProgress, WordStatus } from './types';
import { N5_VOCAB_LESSONS, ALL_N5_VOCAB } from './data/n5_vocab';
import { N5_KANJI_LESSONS, ALL_N5_KANJI } from './data/n5_kanji';
import { N4_VOCAB_LESSONS, ALL_N4_VOCAB } from './data/n4_vocab';
import { N4_KANJI_LESSONS, ALL_N4_KANJI } from './data/n4_kanji';
import { N3_VOCAB_LESSONS, ALL_N3_VOCAB } from './data/n3_vocab';
import { N3_KANJI_LESSONS, ALL_N3_KANJI } from './data/n3_kanji';
import { loadProgress, recordQuizResult, setWordStatus } from './utils/storage';
import { StudyMode } from './components/StudyMode';
import { PracticeMode } from './components/PracticeMode';
import { ProgressView } from './components/ProgressView';
import { ConversationCoach } from './components/ConversationCoach';

type Route =
  | { page: 'home' }
  | { page: 'level'; level: JLPTLevel }
  | { page: 'section'; level: JLPTLevel; section: SectionType }
  | { page: 'lessons'; level: JLPTLevel; section: SectionType; mode: ModeType }
  | { page: 'active'; level: JLPTLevel; section: SectionType; mode: ModeType; lesson: number }
  | { page: 'progress' }
  | { page: 'coach' };

export function App() {
  const [route, setRoute] = useState<Route>({ page: 'home' });
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  const handleSetWordStatus = (wordId: string, status: WordStatus) => {
    setProgress((prev) => setWordStatus(prev, wordId, status));
  };

  const handleFinishQuiz = (
    lessonKey: string,
    score: number,
    total: number,
    correctCount: number,
    missedIds: string[]
  ) => {
    setProgress((prev) => recordQuizResult(prev, lessonKey, score, total, correctCount, missedIds));
  };

  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={() => setRoute({ page: 'home' })}>
            <GraduationCap size={22} color="#4f46e5" />
            <span>Nihongo Study</span>
          </button>
          <div className="topbar-actions">
            <span className="pill streak">
              <Flame size={15} /> {progress.streakDays}d
            </span>
            <button className="btn btn-sm" onClick={() => setRoute({ page: 'coach' })}>
              <MessageSquare size={15} /> Coach
            </button>
            <button className="btn btn-sm" onClick={() => setRoute({ page: 'progress' })}>
              <BarChart3 size={15} /> Progress
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {route.page !== 'home' && route.page !== 'progress' && route.page !== 'coach' && (
          <nav className="breadcrumb">
            <button onClick={() => setRoute({ page: 'home' })}>Home</button>
            {'level' in route && (
              <>
                <ChevronRight size={14} />
                <button onClick={() => setRoute({ page: 'level', level: route.level })}>
                  {route.level}
                </button>
              </>
            )}
            {'section' in route && (
              <>
                <ChevronRight size={14} />
                <button
                  onClick={() =>
                    setRoute({ page: 'section', level: route.level, section: route.section })
                  }
                >
                  {route.section === 'vocab' ? 'Vocabulary' : 'Kanji'}
                </button>
              </>
            )}
            {'mode' in route && (
              <>
                <ChevronRight size={14} />
                <button
                  onClick={() =>
                    setRoute({
                      page: 'lessons',
                      level: route.level,
                      section: route.section,
                      mode: route.mode,
                    })
                  }
                >
                  {route.mode === 'study' ? 'Study' : 'Practice'}
                </button>
              </>
            )}
            {route.page === 'active' && (
              <>
                <ChevronRight size={14} />
                <span>Lesson {route.lesson}</span>
              </>
            )}
          </nav>
        )}

        {route.page === 'home' && (
          <div>
            <h1 style={{ marginTop: 8, marginBottom: 6 }}>JLPT Study & Revision</h1>
            <p style={{ color: 'var(--muted)', marginTop: 0, marginBottom: 20 }}>
              Choose a level to start studying or practicing.
            </p>
            <div className="grid-cards">
              <button className="nav-card" onClick={() => setRoute({ page: 'level', level: 'N5' })}>
                <span className="pill" style={{ width: 'fit-content' }}>Beginner</span>
                <strong style={{ fontSize: '1.3rem' }}>JLPT N5</strong>
                <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                  Minna no Nihongo I (Lessons 1–{N5_VOCAB_LESSONS.length} ready)
                </span>
              </button>
              <button className="nav-card" onClick={() => setRoute({ page: 'level', level: 'N4' })}>
                <span className="pill" style={{ width: 'fit-content' }}>Elementary</span>
                <strong style={{ fontSize: '1.3rem' }}>JLPT N4</strong>
                <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                  Minna no Nihongo II (Lessons 26–30 ready)
                </span>
              </button>
              <button className="nav-card" onClick={() => setRoute({ page: 'level', level: 'N3' })}>
                <span className="pill" style={{ width: 'fit-content' }}>Intermediate</span>
                <strong style={{ fontSize: '1.3rem' }}>JLPT N3</strong>
                <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                  Shinkanzen N3 Goi (Lessons 1–{N3_VOCAB_LESSONS.length} ready)
                </span>
              </button>
            </div>
          </div>
        )}

        {route.page === 'level' && (
          <div className="grid-cards">
            <button
              className="nav-card"
              onClick={() => setRoute({ page: 'section', level: route.level, section: 'vocab' })}
            >
              <BookOpen size={22} color="#4f46e5" />
              <strong style={{ fontSize: '1.2rem' }}>Vocabulary</strong>
              <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                {route.level === 'N5'
                  ? `Lessons 1–${N5_VOCAB_LESSONS.length} available (${ALL_N5_VOCAB.length} words)`
                  : route.level === 'N4'
                  ? `Lessons 26–${25 + N4_VOCAB_LESSONS.length} available (${ALL_N4_VOCAB.length} words)`
                  : `Lessons 1–${N3_VOCAB_LESSONS.length} available (${ALL_N3_VOCAB.length} words)`}
              </span>
            </button>
            <button
              className="nav-card"
              onClick={() => setRoute({ page: 'section', level: route.level, section: 'kanji' })}
            >
              <strong style={{ fontSize: '1.2rem' }}>Kanji</strong>
              <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                {route.level === 'N5'
                  ? `Lessons 1–${N5_KANJI_LESSONS.length} available (${ALL_N5_KANJI.length} examples)`
                  : route.level === 'N4'
                  ? `Lessons 11–${10 + N4_KANJI_LESSONS.length} available (${ALL_N4_KANJI.length} examples)`
                  : `Lessons 21–${20 + N3_KANJI_LESSONS.length} available (${ALL_N3_KANJI.length} examples)`}
              </span>
            </button>
          </div>
        )}

        {route.page === 'section' && (
          <div className="grid-cards">
            <button
              className="nav-card"
              onClick={() =>
                setRoute({
                  page: 'lessons',
                  level: route.level,
                  section: route.section,
                  mode: 'study',
                })
              }
            >
              <strong style={{ fontSize: '1.2rem' }}>Study Mode</strong>
              <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                Word list, flashcards, audio & known/revise tracking
              </span>
            </button>
            <button
              className="nav-card"
              onClick={() =>
                setRoute({
                  page: 'lessons',
                  level: route.level,
                  section: route.section,
                  mode: 'practice',
                })
              }
            >
              <strong style={{ fontSize: '1.2rem' }}>Practice Mode</strong>
              <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                Kahoot-style 4-option quiz with streaks & mistake review
              </span>
            </button>
          </div>
        )}

        {route.page === 'lessons' && (
          <div className="grid-cards">
            {(route.level === 'N3'
              ? route.section === 'vocab'
                ? N3_VOCAB_LESSONS
                : N3_KANJI_LESSONS
              : route.level === 'N4'
              ? route.section === 'vocab'
                ? N4_VOCAB_LESSONS
                : N4_KANJI_LESSONS
              : route.section === 'vocab'
              ? N5_VOCAB_LESSONS
              : N5_KANJI_LESSONS
            ).map((l) => (
              <button
                key={l.lesson}
                className="nav-card"
                onClick={() =>
                  setRoute({
                    page: 'active',
                    level: route.level,
                    section: route.section,
                    mode: route.mode,
                    lesson: l.lesson,
                  })
                }
              >
                <strong style={{ fontSize: '1.15rem' }}>{l.title}</strong>
                <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                  {l.entries.length} {route.section === 'vocab' ? 'words' : 'examples'}
                </span>
              </button>
            ))}
          </div>
        )}

        {route.page === 'active' && route.mode === 'study' && (
          <StudyMode
            entries={
              (route.level === 'N3'
                ? route.section === 'vocab'
                  ? N3_VOCAB_LESSONS
                  : N3_KANJI_LESSONS
                : route.level === 'N4'
                ? route.section === 'vocab'
                  ? N4_VOCAB_LESSONS
                  : N4_KANJI_LESSONS
                : route.section === 'vocab'
                ? N5_VOCAB_LESSONS
                : N5_KANJI_LESSONS
              ).find((l) => l.lesson === route.lesson)?.entries ?? []
            }
            lessonTitle={`${route.level} ${
              route.section === 'vocab' ? 'Vocabulary' : 'Kanji'
            } — Lesson ${route.lesson}`}
            wordStatus={progress.wordStatus}
            onSetStatus={handleSetWordStatus}
            onGoPractice={() => setRoute({ ...route, mode: 'practice' })}
          />
        )}

        {route.page === 'active' && route.mode === 'practice' && (
          <PracticeMode
            entries={
              (route.level === 'N3'
                ? route.section === 'vocab'
                  ? N3_VOCAB_LESSONS
                  : N3_KANJI_LESSONS
                : route.level === 'N4'
                ? route.section === 'vocab'
                  ? N4_VOCAB_LESSONS
                  : N4_KANJI_LESSONS
                : route.section === 'vocab'
                ? N5_VOCAB_LESSONS
                : N5_KANJI_LESSONS
              ).find((l) => l.lesson === route.lesson)?.entries ?? []
            }
            levelPool={
              route.level === 'N3'
                ? route.section === 'vocab'
                  ? ALL_N3_VOCAB
                  : ALL_N3_KANJI
                : route.level === 'N4'
                ? route.section === 'vocab'
                  ? ALL_N4_VOCAB
                  : ALL_N4_KANJI
                : route.section === 'vocab'
                ? ALL_N5_VOCAB
                : ALL_N5_KANJI
            }
            lessonKey={`${route.level}-${route.section}-${route.lesson}`}
            lessonTitle={`${route.level} ${
              route.section === 'vocab' ? 'Vocabulary' : 'Kanji'
            } — Lesson ${route.lesson}`}
            progress={progress}
            onFinishQuiz={handleFinishQuiz}
          />
        )}

        {route.page === 'progress' && (
          <ProgressView
            progress={progress}
            allEntries={[...ALL_N5_VOCAB, ...ALL_N5_KANJI, ...ALL_N4_VOCAB, ...ALL_N4_KANJI, ...ALL_N3_VOCAB, ...ALL_N3_KANJI]}
            onImport={(next) => setProgress(next)}
          />
        )}

        {route.page === 'coach' && <ConversationCoach />}
      </main>
    </div>
  );
}

export default App;
