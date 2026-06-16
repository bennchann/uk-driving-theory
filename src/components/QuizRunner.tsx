import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { clsx } from 'clsx';
import type { Question } from '../lib/types';
import { prepareQuestions } from '../lib/prepareQuestions';
import { isAnswerCorrect } from '../lib/scoring';
import { useProgress } from '../store/progress';
import { QuestionView } from './QuestionView';
import { Icon } from './Icon';

/**
 * Instant-feedback quiz used by Learn-by-topic and Practice. The learner checks
 * each answer, sees whether it was right with an explanation, and the result is
 * recorded to the spaced-repetition store.
 */
export function QuizRunner({
  questions,
  title,
  backTo = '/',
  backLabel = 'Finish',
}: {
  questions: Question[];
  title: string;
  backTo?: string;
  backLabel?: string;
}) {
  const prepared = useMemo(() => prepareQuestions(questions), [questions]);
  const recordAnswer = useProgress((s) => s.recordAnswer);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [reveal, setReveal] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (prepared.length === 0) {
    return (
      <div className="card text-center">
        <p>No questions available here yet.</p>
        <Link to={backTo} className="btn-primary mt-4">
          Go back
        </Link>
      </div>
    );
  }

  const current = prepared[index];
  const required = current.correctIndices.length;
  const isLast = index === prepared.length - 1;

  const toggle = (i: number) => {
    if (reveal) return;
    setSelected((prev) => {
      if (prev.includes(i)) return prev.filter((x) => x !== i);
      if (required === 1) return [i];
      if (prev.length >= required) return prev; // cap multi-select
      return [...prev, i];
    });
  };

  const check = () => {
    const correct = isAnswerCorrect(current.correctIndices, selected);
    recordAnswer(current.id, correct);
    if (correct) setScore((s) => s + 1);
    setReveal(true);
  };

  const next = () => {
    if (isLast) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected([]);
    setReveal(false);
  };

  if (finished) {
    const pct = Math.round((score / prepared.length) * 100);
    return (
      <div className="card text-center">
        <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
          <Icon name="trophy" className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold">Session complete</h2>
        <p className="mt-1 text-3xl font-extrabold text-brand-700 dark:text-brand-300">
          {score}/{prepared.length}
        </p>
        <p className="text-slate-500 dark:text-slate-400">{pct}% correct</p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setIndex(0);
              setSelected([]);
              setReveal(false);
              setScore(0);
              setFinished(false);
            }}
          >
            <Icon name="refresh" /> Try again
          </button>
          <Link to={backTo} className="btn-primary">
            {backLabel}
          </Link>
        </div>
      </div>
    );
  }

  const wasCorrect = reveal && isAnswerCorrect(current.correctIndices, selected);

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-600 dark:text-slate-300">{title}</span>
        <span className="text-slate-500 dark:text-slate-400">
          {index + 1} / {prepared.length}
        </span>
      </div>
      <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full bg-brand-600 transition-all"
          style={{ width: `${((index + (reveal ? 1 : 0)) / prepared.length) * 100}%` }}
        />
      </div>

      <div className="card">
        <QuestionView q={current} selected={selected} onToggle={toggle} reveal={reveal} disabled={reveal} />

        {reveal && (
          <div
            className={clsx(
              'mt-4 rounded-xl border p-3 text-sm',
              wasCorrect
                ? 'border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                : 'border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20',
            )}
          >
            <p className="font-semibold">
              {wasCorrect ? 'Correct' : 'Not quite'}
            </p>
            <p className="mt-1 text-slate-700 dark:text-slate-200">{current.explanation}</p>
            {current.highwayCodeRefs && current.highwayCodeRefs.length > 0 && (
              <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                Highway Code: {current.highwayCodeRefs.join(', ')}
              </p>
            )}
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2">
          {!reveal ? (
            <button type="button" className="btn-primary" disabled={selected.length === 0} onClick={check}>
              Check answer
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={next}>
              {isLast ? 'See results' : 'Next question'} <Icon name="arrow-right" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
