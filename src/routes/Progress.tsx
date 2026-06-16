import { Link } from 'react-router-dom';
import { clsx } from 'clsx';
import { useProgress } from '../store/progress';
import { overallReadiness, perTopicProgress, totalSeen } from '../lib/stats';
import { TOTAL_QUESTIONS } from '../data/questions';
import { ProgressBar, ProgressRing } from '../components/ProgressRing';
import { Icon } from '../components/Icon';

export function Progress() {
  const stats = useProgress((s) => s.stats);
  const mocks = useProgress((s) => s.mocks);
  const topics = perTopicProgress(stats);
  const readiness = overallReadiness(stats);
  const seen = totalSeen(stats);
  const passedMocks = mocks.filter((m) => m.passed).length;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Your progress</h1>
      </header>

      <section className="card flex flex-col items-center gap-5 sm:flex-row">
        <ProgressRing value={readiness} sub="ready" />
        <div className="grid flex-1 grid-cols-3 gap-3 text-center">
          <Stat value={`${seen}`} label={`/ ${TOTAL_QUESTIONS} seen`} />
          <Stat value={`${mocks.length}`} label="mocks taken" />
          <Stat value={`${passedMocks}`} label="mocks passed" />
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Mastery by topic
        </h2>
        <ul className="card space-y-3">
          {topics.map(({ topic, total, seen: topicSeen, mastery }) => (
            <li key={topic.id}>
              <Link to={`/learn/${topic.id}`} className="block">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium">
                    {topic.emoji} {topic.name}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {topicSeen}/{total} · {mastery}%
                  </span>
                </div>
                <ProgressBar value={mastery} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Mock test history
        </h2>
        {mocks.length === 0 ? (
          <div className="card text-center text-slate-500 dark:text-slate-400">
            <p>No mock tests yet.</p>
            <Link to="/mock" className="btn-primary mt-3">
              Take your first mock
            </Link>
          </div>
        ) : (
          <ul className="card divide-y divide-slate-100 dark:divide-slate-800">
            {mocks.map((m) => (
              <li key={m.id}>
                <Link to={`/mock/result/${m.id}`} className="flex items-center gap-3 py-2.5">
                  <span
                    className={clsx(
                      'grid h-9 w-9 shrink-0 place-items-center rounded-lg',
                      m.passed
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
                    )}
                  >
                    <Icon name={m.passed ? 'trophy' : 'flag'} className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-medium">
                      {m.score}/{m.total} — {m.passed ? 'Pass' : 'Fail'}
                    </span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      {new Date(m.date).toLocaleDateString()} {new Date(m.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </span>
                  <Icon name="chevron-right" className="h-5 w-5 text-slate-400" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
      <div className="text-2xl font-extrabold text-brand-700 dark:text-brand-300">{value}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  );
}
