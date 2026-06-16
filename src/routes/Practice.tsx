import { useMemo, useState } from 'react';
import { useProgress } from '../store/progress';
import { ALL_QUESTIONS } from '../data/questions';
import { sampleN } from '../lib/shuffle';
import { selectWeakQuestions } from '../lib/spacedRepetition';
import { QuizRunner } from '../components/QuizRunner';
import { Icon } from '../components/Icon';
import { clsx } from 'clsx';
import type { Question } from '../lib/types';

type Source = 'weak' | 'random';
const COUNTS = [10, 20, 30];

export function Practice() {
  const stats = useProgress((s) => s.stats);
  const [source, setSource] = useState<Source>('weak');
  const [count, setCount] = useState(10);
  const [session, setSession] = useState<Question[] | null>(null);

  const start = () => {
    const qs =
      source === 'weak'
        ? selectWeakQuestions(ALL_QUESTIONS, stats, count)
        : sampleN(ALL_QUESTIONS, count);
    setSession(qs);
  };

  const title = useMemo(
    () => (source === 'weak' ? '🎯 Weak-area practice' : '🎲 Random practice'),
    [source],
  );

  if (session) {
    return (
      <QuizRunner questions={session} title={title} backTo="/practice" backLabel="New session" />
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Practice questions</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Drill questions with instant feedback. Weak-area mode focuses on questions you’ve struggled with or
          haven’t seen yet.
        </p>
      </header>

      <div className="card space-y-5">
        <div>
          <p className="mb-2 text-sm font-semibold">What to practise</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <SelectCard
              active={source === 'weak'}
              onClick={() => setSource('weak')}
              icon="target"
              title="Weak areas"
              desc="Prioritise questions you find hard"
            />
            <SelectCard
              active={source === 'random'}
              onClick={() => setSource('random')}
              icon="refresh"
              title="Random mix"
              desc="A random selection from all topics"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold">How many questions</p>
          <div className="flex gap-2">
            {COUNTS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCount(c)}
                className={clsx(
                  'flex-1 rounded-xl border py-2.5 font-semibold transition',
                  count === c
                    ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-200'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="btn-primary w-full" onClick={start}>
          Start practice <Icon name="arrow-right" />
        </button>
      </div>
    </div>
  );
}

function SelectCard({
  active,
  onClick,
  icon,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  icon: 'target' | 'refresh';
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        'flex items-start gap-3 rounded-xl border p-3 text-left transition',
        active
          ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
          : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800',
      )}
    >
      <Icon name={icon} className="mt-0.5 h-5 w-5 text-brand-600 dark:text-brand-300" />
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="block text-sm text-slate-500 dark:text-slate-400">{desc}</span>
      </span>
    </button>
  );
}
