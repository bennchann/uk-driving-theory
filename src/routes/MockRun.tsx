import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { clsx } from 'clsx';
import { ALL_QUESTIONS } from '../data/questions';
import { TOPIC_BY_ID } from '../data/topics';
import { sampleN } from '../lib/shuffle';
import { prepareQuestions } from '../lib/prepareQuestions';
import { isAnswerCorrect, isPass, MOCK_DURATION_MS, MOCK_PASS_MARK, MOCK_TOTAL } from '../lib/scoring';
import { useProgress } from '../store/progress';
import { QuestionView } from '../components/QuestionView';
import { ProgressRing } from '../components/ProgressRing';
import { Icon } from '../components/Icon';
import type { MockResult, TopicId } from '../lib/types';

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function formatTime(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function MockRun() {
  const recordMock = useProgress((s) => s.recordMock);
  const recordAnswer = useProgress((s) => s.recordAnswer);

  const prepared = useMemo(() => prepareQuestions(sampleN(ALL_QUESTIONS, MOCK_TOTAL)), []);
  const [answers, setAnswers] = useState<Record<number, number[]>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [index, setIndex] = useState(0);
  const [remaining, setRemaining] = useState(MOCK_DURATION_MS);
  const [showGrid, setShowGrid] = useState(false);
  const [result, setResult] = useState<MockResult | null>(null);

  const startRef = useRef(Date.now());
  const submittedRef = useRef(false);

  const submit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    let score = 0;
    const perTopic: Partial<Record<TopicId, { correct: number; total: number }>> = {};
    prepared.forEach((q, i) => {
      const correct = isAnswerCorrect(q.correctIndices, answers[i] ?? []);
      recordAnswer(q.id, correct);
      if (correct) score += 1;
      const entry = perTopic[q.topicId] ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (correct) entry.correct += 1;
      perTopic[q.topicId] = entry;
    });
    const res: MockResult = {
      id: makeId(),
      date: Date.now(),
      score,
      total: prepared.length,
      passed: isPass(score),
      durationMs: Date.now() - startRef.current,
      perTopic,
    };
    recordMock(res);
    setResult(res);
  }, [answers, prepared, recordAnswer, recordMock]);

  // Keep a ref to the latest submit so the timer effect needn't depend on it.
  const submitRef = useRef(submit);
  submitRef.current = submit;

  useEffect(() => {
    if (result) return;
    const id = window.setInterval(() => {
      const left = MOCK_DURATION_MS - (Date.now() - startRef.current);
      setRemaining(left);
      if (left <= 0) submitRef.current();
    }, 500);
    return () => window.clearInterval(id);
  }, [result]);

  const toggle = (optIndex: number) => {
    const q = prepared[index];
    const required = q.correctIndices.length;
    setAnswers((prev) => {
      const cur = prev[index] ?? [];
      let nextSel: number[];
      if (cur.includes(optIndex)) nextSel = cur.filter((x) => x !== optIndex);
      else if (required === 1) nextSel = [optIndex];
      else if (cur.length >= required) nextSel = cur;
      else nextSel = [...cur, optIndex];
      return { ...prev, [index]: nextSel };
    });
  };

  const answeredCount = Object.values(answers).filter((a) => a.length > 0).length;

  // ---- Results view ----
  if (result) {
    return <MockResultsReview prepared={prepared} answers={answers} result={result} />;
  }

  // ---- Exam view ----
  const q = prepared[index];
  const low = remaining < 5 * 60 * 1000;

  const handleSubmit = () => {
    const unanswered = prepared.length - answeredCount;
    if (unanswered > 0 && !window.confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) return;
    submit();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="sticky top-14 z-10 -mx-4 mb-4 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-2 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <span
          className={clsx(
            'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-sm font-bold tabular-nums',
            low ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' : 'bg-slate-100 dark:bg-slate-800',
          )}
        >
          <Icon name="clock" className="h-4 w-4" /> {formatTime(remaining)}
        </span>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          Q {index + 1}/{prepared.length} · {answeredCount} answered
        </span>
        <button type="button" className="btn-ghost px-2.5 py-1.5 text-sm" onClick={() => setShowGrid((v) => !v)}>
          <Icon name="grid" className="h-4 w-4" /> Review
        </button>
      </div>

      {showGrid && (
        <div className="card mb-4">
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">
            {prepared.map((_, i) => {
              const answered = (answers[i] ?? []).length > 0;
              const flagged = flags[i];
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setIndex(i);
                    setShowGrid(false);
                  }}
                  className={clsx(
                    'relative grid h-9 place-items-center rounded-md border text-xs font-semibold',
                    i === index && 'ring-2 ring-brand-500',
                    answered
                      ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-200'
                      : 'border-slate-200 text-slate-500 dark:border-slate-700',
                  )}
                >
                  {i + 1}
                  {flagged && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-500" />}
                </button>
              );
            })}
          </div>
          <button type="button" className="btn-primary mt-4 w-full" onClick={handleSubmit}>
            Submit test
          </button>
        </div>
      )}

      <div className="card">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400">{TOPIC_BY_ID[q.topicId].name}</span>
          <button
            type="button"
            onClick={() => setFlags((f) => ({ ...f, [index]: !f[index] }))}
            className={clsx(
              'inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold',
              flags[index]
                ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800',
            )}
          >
            <Icon name="flag" className="h-4 w-4" /> {flags[index] ? 'Flagged' : 'Flag'}
          </button>
        </div>

        <QuestionView q={q} selected={answers[index] ?? []} onToggle={toggle} reveal={false} />

        <div className="mt-5 flex items-center justify-between gap-2">
          <button
            type="button"
            className="btn-ghost"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          >
            <Icon name="arrow-left" /> Prev
          </button>
          {index === prepared.length - 1 ? (
            <button type="button" className="btn-primary" onClick={handleSubmit}>
              Submit test
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={() => setIndex((i) => Math.min(prepared.length - 1, i + 1))}>
              Next <Icon name="arrow-right" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function MockResultsReview({
  prepared,
  answers,
  result,
}: {
  prepared: ReturnType<typeof prepareQuestions>;
  answers: Record<number, number[]>;
  result: MockResult;
}) {
  const pct = Math.round((result.score / result.total) * 100);
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="card flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <ProgressRing value={pct} label={`${result.score}/${result.total}`} sub={result.passed ? 'PASS' : 'FAIL'} />
        <div className="flex-1">
          <h1 className={clsx('text-2xl font-extrabold', result.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>
            {result.passed ? 'You passed!' : 'Not passed'}
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            You scored {result.score} out of {result.total}. The pass mark is {MOCK_PASS_MARK}.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
            <Link to="/mock/run" className="btn-primary" reloadDocument>
              <Icon name="refresh" /> Take another
            </Link>
            <Link to="/progress" className="btn-outline">
              View progress
            </Link>
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          By topic
        </h2>
        <ul className="card divide-y divide-slate-100 dark:divide-slate-800">
          {Object.entries(result.perTopic).map(([topicId, v]) => (
            <li key={topicId} className="flex items-center justify-between py-2 text-sm">
              <span>{TOPIC_BY_ID[topicId as TopicId].name}</span>
              <span className={clsx('font-semibold', v!.correct === v!.total ? 'text-green-600 dark:text-green-400' : '')}>
                {v!.correct}/{v!.total}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Review answers
        </h2>
        {prepared.map((q, i) => (
          <div key={q.id} className="card">
            <QuestionView q={q} selected={answers[i] ?? []} onToggle={() => {}} reveal disabled />
            <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
              <p className="text-slate-700 dark:text-slate-200">{q.explanation}</p>
              {q.highwayCodeRefs && q.highwayCodeRefs.length > 0 && (
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Highway Code: {q.highwayCodeRefs.join(', ')}
                </p>
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
