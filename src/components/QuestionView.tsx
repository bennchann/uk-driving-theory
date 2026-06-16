import { clsx } from 'clsx';
import type { PreparedQuestion } from '../lib/prepareQuestions';
import { SignGraphic } from './SignGraphic';
import { Icon } from './Icon';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function optionState(
  i: number,
  selected: readonly number[],
  correct: readonly number[],
  reveal: boolean,
): 'idle' | 'selected' | 'correct' | 'wrong' | 'missed' {
  const isSelected = selected.includes(i);
  if (!reveal) return isSelected ? 'selected' : 'idle';
  if (correct.includes(i)) return isSelected ? 'correct' : 'missed';
  return isSelected ? 'wrong' : 'idle';
}

/**
 * Presentational multiple-choice question. Used by both the instant-feedback
 * runner (Learn/Practice) and the exam runner (Mock) — `reveal` controls whether
 * right/wrong colouring is shown.
 */
export function QuestionView({
  q,
  selected,
  onToggle,
  reveal,
  disabled,
}: {
  q: PreparedQuestion;
  selected: number[];
  onToggle: (i: number) => void;
  reveal: boolean;
  disabled?: boolean;
}) {
  const required = q.correctIndices.length;
  return (
    <div>
      {required > 1 && (
        <p className="mb-2 text-sm font-semibold text-brand-700 dark:text-brand-300">
          Mark {required} answers
        </p>
      )}
      {q.signId && (
        <div className="mb-4 flex justify-center">
          <SignGraphic signId={q.signId} className="h-28 w-28" />
        </div>
      )}
      <h2 className="text-lg font-semibold leading-snug">{q.question}</h2>

      <ul className="mt-4 space-y-2.5">
        {q.options.map((opt, i) => {
          const state = optionState(i, selected, q.correctIndices, reveal);
          return (
            <li key={i}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onToggle(i)}
                aria-pressed={selected.includes(i)}
                className={clsx(
                  'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                  state === 'idle' &&
                    'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800',
                  state === 'selected' &&
                    'border-brand-500 bg-brand-50 dark:border-brand-400 dark:bg-brand-900/30',
                  state === 'correct' &&
                    'border-green-500 bg-green-50 dark:border-green-500 dark:bg-green-900/30',
                  state === 'missed' &&
                    'border-green-500 bg-green-50 dark:border-green-500 dark:bg-green-900/20',
                  state === 'wrong' &&
                    'border-red-500 bg-red-50 dark:border-red-500 dark:bg-red-900/30',
                )}
              >
                <span
                  className={clsx(
                    'grid h-7 w-7 shrink-0 place-items-center rounded-full border text-sm font-bold',
                    state === 'correct' || state === 'missed'
                      ? 'border-green-500 text-green-700 dark:text-green-300'
                      : state === 'wrong'
                        ? 'border-red-500 text-red-700 dark:text-red-300'
                        : state === 'selected'
                          ? 'border-brand-500 bg-brand-600 text-white'
                          : 'border-slate-300 text-slate-500 dark:border-slate-600',
                  )}
                >
                  {LETTERS[i]}
                </span>
                <span className="flex-1">{opt}</span>
                {reveal && (state === 'correct' || state === 'missed') && (
                  <Icon name="check" className="h-5 w-5 text-green-600 dark:text-green-400" />
                )}
                {reveal && state === 'wrong' && (
                  <Icon name="x" className="h-5 w-5 text-red-600 dark:text-red-400" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
