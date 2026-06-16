import { Link } from 'react-router-dom';
import { useProgress } from '../store/progress';
import { perTopicProgress } from '../lib/stats';
import { ProgressBar } from '../components/ProgressRing';
import { Icon } from '../components/Icon';

export function Learn() {
  const stats = useProgress((s) => s.stats);
  const topics = perTopicProgress(stats);

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">Learn by topic</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Work through each of the 14 official categories. Every answer comes with an explanation and the
          relevant Highway Code rule.
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2">
        {topics.map(({ topic, total, mastery }) => (
          <li key={topic.id}>
            <Link
              to={`/learn/${topic.id}`}
              className="card flex h-full flex-col gap-3 transition hover:border-brand-300 hover:shadow-md dark:hover:border-brand-700"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl" aria-hidden>
                  {topic.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold leading-tight">{topic.name}</h2>
                  <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{topic.description}</p>
                </div>
                <Icon name="chevron-right" className="h-5 w-5 shrink-0 text-slate-400" />
              </div>
              <div className="mt-auto">
                <div className="mb-1 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{total} questions</span>
                  <span>{mastery}% learned</span>
                </div>
                <ProgressBar value={mastery} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
