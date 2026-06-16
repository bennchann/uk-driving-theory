import { Link, useParams } from 'react-router-dom';
import { clsx } from 'clsx';
import { useProgress } from '../store/progress';
import { TOPIC_BY_ID } from '../data/topics';
import { ProgressRing } from '../components/ProgressRing';
import { Icon } from '../components/Icon';
import { MOCK_PASS_MARK } from '../lib/scoring';
import type { TopicId } from '../lib/types';

export function MockResultPage() {
  const { id } = useParams<{ id: string }>();
  const result = useProgress((s) => s.mocks.find((m) => m.id === id));

  if (!result) {
    return (
      <div className="card text-center">
        <p>That mock result is no longer available.</p>
        <Link to="/mock" className="btn-primary mt-4">
          Take a mock test
        </Link>
      </div>
    );
  }

  const pct = Math.round((result.score / result.total) * 100);
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="card flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <ProgressRing value={pct} label={`${result.score}/${result.total}`} sub={result.passed ? 'PASS' : 'FAIL'} />
        <div className="flex-1">
          <h1 className={clsx('text-2xl font-extrabold', result.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>
            {result.passed ? 'Passed' : 'Not passed'}
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            {new Date(result.date).toLocaleString()} · pass mark {MOCK_PASS_MARK}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
            <Link to="/mock/run" className="btn-primary">
              <Icon name="refresh" /> New mock
            </Link>
            <Link to="/" className="btn-outline">
              Home
            </Link>
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">By topic</h2>
        <ul className="card divide-y divide-slate-100 dark:divide-slate-800">
          {Object.entries(result.perTopic).map(([topicId, v]) => (
            <li key={topicId} className="flex items-center justify-between py-2 text-sm">
              <span>{TOPIC_BY_ID[topicId as TopicId].name}</span>
              <span className="font-semibold">
                {v!.correct}/{v!.total}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
