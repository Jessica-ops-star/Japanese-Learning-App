import { useState, useRef, useEffect } from 'react';
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  Settings,
  Plus,
  History,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  MessageSquare,
} from 'lucide-react';
import { JLPTLevel } from '../types';
import {
  COACH_SCENARIOS,
  CoachMessage,
  CoachScenario,
  CoachSession,
  SentenceEvaluation,
} from '../types/coach';
import {
  loadCoachHistory,
  loadCoachPrefs,
  loadGeminiApiKey,
  saveCoachHistory,
  saveCoachPrefs,
  saveGeminiApiKey,
} from '../utils/coachStorage';
import { generateCoachTurn } from '../services/geminiCoach';
import { speakJapanese } from '../utils/speech';

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognition(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function EvaluationCard({ evaluation }: { evaluation: SentenceEvaluation }) {
  if (evaluation.status === 'correct') {
    return (
      <div
        style={{
          marginTop: 8,
          padding: '8px 12px',
          borderRadius: 10,
          background: '#ecfdf5',
          border: '1px solid #a7f3d0',
          color: '#065f46',
          fontSize: '0.88rem',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <CheckCircle2 size={16} />
        <span>Correct and natural!</span>
      </div>
    );
  }

  if (evaluation.status === 'unnatural') {
    return (
      <div
        style={{
          marginTop: 8,
          padding: '10px 12px',
          borderRadius: 10,
          background: '#fffbeb',
          border: '1px solid #fde68a',
          color: '#92400e',
          fontSize: '0.88rem',
          lineHeight: 1.5,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, marginBottom: 4 }}>
          <AlertTriangle size={16} />
          <span>Grammatically correct, but sounds a bit unnatural</span>
        </div>
        <div><strong>What you wrote:</strong> {evaluation.whatYouWrote}</div>
        <div><strong>Grammatically correct:</strong> {evaluation.isGrammaticallyCorrect ? 'Yes' : 'No'}</div>
        {evaluation.naturalAlternative && (
          <div><strong>More natural:</strong> {evaluation.naturalAlternative}</div>
        )}
        {evaluation.whyNatural && (
          <div><strong>Why:</strong> {evaluation.whyNatural}</div>
        )}
        {typeof evaluation.meaningChanges === 'boolean' && (
          <div><strong>Meaning changes:</strong> {evaluation.meaningChanges ? 'Yes' : 'No'}</div>
        )}
        {evaluation.explanation && <div>{evaluation.explanation}</div>}
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: 8,
        padding: '10px 12px',
        borderRadius: 10,
        background: '#fef2f2',
        border: '1px solid #fecaca',
        color: '#991b1b',
        fontSize: '0.88rem',
        lineHeight: 1.5,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, marginBottom: 4 }}>
        <XCircle size={16} />
        <span>Needs correction</span>
      </div>
      <div><strong>What you wrote:</strong> {evaluation.whatYouWrote}</div>
      {evaluation.correctedSentence && (
        <div><strong>Correct sentence:</strong> {evaluation.correctedSentence}</div>
      )}
      {evaluation.englishMeaning && (
        <div><strong>English meaning:</strong> {evaluation.englishMeaning}</div>
      )}
      {evaluation.whyCorrect && (
        <div><strong>Why is it correct?</strong> {evaluation.whyCorrect}</div>
      )}
      {evaluation.whatWasWrong && (
        <div><strong>What was wrong with my sentence?</strong> {evaluation.whatWasWrong}</div>
      )}
      {evaluation.anotherExample && (
        <div style={{ marginTop: 4 }}>
          <strong>Another example:</strong> {evaluation.anotherExample.japanese}
          {evaluation.anotherExample.reading ? ` (${evaluation.anotherExample.reading})` : ''} —{' '}
          {evaluation.anotherExample.english}
        </div>
      )}
    </div>
  );
}

export function ConversationCoach() {
  const [level, setLevel] = useState<JLPTLevel>(() => loadCoachPrefs().level);
  const [scenario, setScenario] = useState<CoachScenario>(() => loadCoachPrefs().scenario as CoachScenario);
  const [apiKey, setApiKey] = useState<string>(() => loadGeminiApiKey());
  const [keyInput, setKeyInput] = useState<string>(() => loadGeminiApiKey());
  const [showSettings, setShowSettings] = useState<boolean>(() => !loadGeminiApiKey());
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [history, setHistory] = useState<CoachSession[]>(() => loadCoachHistory());
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<CoachMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const speechSupported = Boolean(getSpeechRecognition());

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const persistSession = (sessionId: string, nextMessages: CoachMessage[], lvl: JLPTLevel, scen: CoachScenario) => {
    setHistory((prev) => {
      const existing = prev.find((s) => s.id === sessionId);
      const updated: CoachSession = existing
        ? { ...existing, messages: nextMessages }
        : { id: sessionId, level: lvl, scenario: scen, messages: nextMessages, createdAt: Date.now() };
      const next = [updated, ...prev.filter((s) => s.id !== sessionId)];
      saveCoachHistory(next);
      return next;
    });
  };

  const handleSaveKey = () => {
    saveGeminiApiKey(keyInput);
    setApiKey(keyInput.trim());
    setShowSettings(false);
    setError(null);
  };

  const startNewConversation = async () => {
    setError(null);
    setLoading(true);
    const newId = `coach_${Date.now()}`;
    setActiveSessionId(newId);
    setMessages([]);
    try {
      const result = await generateCoachTurn({
        apiKey,
        level,
        scenario,
        history: [],
      });
      const aiMsg: CoachMessage = {
        id: `msg_${Date.now()}`,
        role: 'ai',
        japanese: result.reply.japanese,
        reading: result.reply.reading,
        english: result.reply.english,
        timestamp: Date.now(),
      };
      const nextMessages = [aiMsg];
      setMessages(nextMessages);
      persistSession(newId, nextMessages, level, scenario);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start conversation.');
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setError(null);

    const sessionId = activeSessionId || `coach_${Date.now()}`;
    if (!activeSessionId) setActiveSessionId(sessionId);

    const userMsg: CoachMessage = {
      id: `msg_${Date.now()}_u`,
      role: 'user',
      japanese: trimmed,
      timestamp: Date.now(),
    };
    const withUser = [...messages, userMsg];
    setMessages(withUser);
    setInput('');
    setLoading(true);

    try {
      const result = await generateCoachTurn({
        apiKey,
        level,
        scenario,
        history: messages,
        userMessage: trimmed,
      });

      const evaluatedUserMsg: CoachMessage = {
        ...userMsg,
        evaluation: result.evaluation,
      };
      const aiMsg: CoachMessage = {
        id: `msg_${Date.now()}_a`,
        role: 'ai',
        japanese: result.reply.japanese,
        reading: result.reply.reading,
        english: result.reply.english,
        timestamp: Date.now(),
      };

      const nextMessages = [...messages, evaluatedUserMsg, aiMsg];
      setMessages(nextMessages);
      persistSession(sessionId, nextMessages, level, scenario);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get AI response.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMic = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const SpeechRec = getSpeechRecognition();
    if (!SpeechRec) return;
    const rec = new SpeechRec();
    rec.lang = 'ja-JP';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    rec.onerror = (event) => {
      setError(`Speech recognition error: ${event.error}`);
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
    };
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const loadSession = (session: CoachSession) => {
    setLevel(session.level);
    setScenario(session.scenario);
    setActiveSessionId(session.id);
    setMessages(session.messages);
    setShowHistory(false);
    setError(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MessageSquare size={20} color="#4f46e5" />
          <h2 style={{ margin: 0, fontSize: '1.15rem' }}>AI Conversation Coach</h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <select
            value={level}
            onChange={(e) => {
              const next = e.target.value as JLPTLevel;
              setLevel(next);
              saveCoachPrefs({ level: next, scenario });
            }}
            aria-label="JLPT Level"
            style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #cbd5e1' }}
          >
            <option value="N5">JLPT N5</option>
            <option value="N4">JLPT N4</option>
            <option value="N3">JLPT N3</option>
          </select>

          <select
            value={scenario}
            onChange={(e) => {
              const next = e.target.value as CoachScenario;
              setScenario(next);
              saveCoachPrefs({ level, scenario: next });
            }}
            aria-label="Conversation Scenario"
            style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #cbd5e1' }}
          >
            {COACH_SCENARIOS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <button className="btn btn-primary btn-sm" onClick={startNewConversation} disabled={loading}>
            <Plus size={15} /> New Conversation
          </button>

          <button className="btn btn-sm" onClick={() => setShowHistory((v) => !v)}>
            <History size={15} /> History ({history.length})
          </button>

          <button className="btn btn-sm" onClick={() => setShowSettings((v) => !v)}>
            <Settings size={15} /> Settings
          </button>
        </div>
      </div>

      {showSettings && (
        <div className="card" style={{ background: '#f8fafc' }}>
          <h3 style={{ marginTop: 0, fontSize: '1rem' }}>Gemini API Settings</h3>
          <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: 10 }}>
            Enter your personal Gemini API key. It is stored locally in your browser (<code>localStorage</code>) and never committed to source files. For public deployment, move API calls to a backend proxy so keys are not exposed in the browser.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="AIza..."
              style={{ flex: 1, minWidth: 220, padding: '8px 12px', borderRadius: 8, border: '1px solid #cbd5e1' }}
            />
            <button className="btn btn-primary btn-sm" onClick={handleSaveKey}>
              Save Key
            </button>
          </div>
        </div>
      )}

      {showHistory && (
        <div className="card" style={{ background: '#f8fafc' }}>
          <h3 style={{ marginTop: 0, fontSize: '1rem' }}>Conversation History</h3>
          {history.length === 0 ? (
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>No saved conversations yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {history.map((s) => (
                <button
                  key={s.id}
                  className="btn"
                  style={{ justifyContent: 'space-between', textAlign: 'left' }}
                  onClick={() => loadSession(s)}
                >
                  <span>
                    <strong>{s.level}</strong> — {COACH_SCENARIOS.find((sc) => sc.id === s.scenario)?.label || s.scenario} ({s.messages.length} msgs)
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    {new Date(s.createdAt).toLocaleDateString()}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {error && (
        <div
          className="card"
          style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b', fontSize: '0.9rem' }}
        >
          {error}
        </div>
      )}

      <div
        className="card"
        style={{
          minHeight: 340,
          maxHeight: 520,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#64748b', padding: '48px 16px' }}>
            <p style={{ marginBottom: 12 }}>
              Choose your JLPT level and scenario above, then click <strong>New Conversation</strong> to begin.
            </p>
            {!speechSupported && (
              <p style={{ fontSize: '0.82rem' }}>
                Note: Speech recognition is not supported in this browser, but you can type Japanese anytime.
              </p>
            )}
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                background: msg.role === 'user' ? '#eef2ff' : '#f8fafc',
                border: `1px solid ${msg.role === 'user' ? '#c7d2fe' : '#e2e8f0'}`,
                borderRadius: 14,
                padding: '10px 14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>
                  {msg.role === 'user' ? 'You' : `Sensei (${level})`}
                </span>
                {msg.role === 'ai' && (
                  <button
                    className="btn btn-sm"
                    style={{ padding: '2px 8px' }}
                    onClick={() => speakJapanese(msg.japanese)}
                    title="Listen"
                  >
                    <Volume2 size={14} />
                  </button>
                )}
              </div>

              <div style={{ fontSize: '1.05rem', fontWeight: 500, marginTop: 4 }}>{msg.japanese}</div>
              {msg.reading && (
                <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: 2 }}>{msg.reading}</div>
              )}
              {msg.english && (
                <div style={{ fontSize: '0.88rem', color: '#334155', marginTop: 4 }}>{msg.english}</div>
              )}

              {msg.role === 'user' && msg.evaluation && <EvaluationCard evaluation={msg.evaluation} />}
            </div>
          ))
        )}
        {loading && (
          <div style={{ alignSelf: 'flex-start', color: '#64748b', fontSize: '0.9rem' }}>
            Sensei is thinking...
          </div>
        )}
      </div>

      <div className="card" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          placeholder="Type your Japanese reply..."
          disabled={loading}
          style={{ flex: 1, padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1' }}
        />
        {speechSupported && (
          <button
            className={`btn ${listening ? 'btn-primary' : ''}`}
            onClick={toggleMic}
            disabled={loading}
            title={listening ? 'Stop listening' : 'Speak Japanese'}
          >
            {listening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
        )}
        <button className="btn btn-primary" onClick={handleSend} disabled={loading || !input.trim()}>
          <Send size={18} /> Send
        </button>
      </div>
    </div>
  );
}
