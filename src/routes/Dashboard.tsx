import { Link } from 'react-router-dom';
import { useProgress } from '../store/progress';
import { overallReadiness, totalSeen } from '../lib/stats';
import { TOTAL_QUESTIONS } from '../data/questions';
import { ProgressRing } from '../components/ProgressRing';
import { Icon, type IconName } from '../components/Icon';
import { MOCK_PASS_MARK, MOCK_TOTAL } from '../lib/scoring';

function ActionCard({ to, icon, title, desc }: { to: string; icon: IconName; title: string; desc: string }) {
  return (
    <Link
      to={to}
      className="card flex items-center gap-4 transition hover:border-brand-300 hover:shadow-md dark:hover:border-brand-700"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold">{title}</span>
        <span className="block text-sm text-slate-500 dark:text-slate-400">{desc}</span>
      </span>
      <Icon name="chevron-right" className="ml-auto h-5 w-5 shrink-0 text-slate-400" />
    </Link>
  );
}

export function Dashboard() {
  const stats = useProgress((s) => s.stats);
  const mocks = useProgress((s) => s.mocks);
  const readiness = overallReadiness(stats);
  const seen = totalSeen(stats);
  const lastMock = mocks[0];

  return (
    <div className="space-y-6">
      <section className="card flex flex-col items-center gap-5 sm:flex-row sm:items-center">
        <ProgressRing value={readiness} sub="ready" />
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-xl font-bold">Welcome back</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            You’ve studied <strong>{seen}</strong> of <strong>{TOTAL_QUESTIONS}</strong> questions.
            Keep practising until your readiness is high and you’re passing mock tests.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
            <Link to="/practice" className="btn-primary">
              <Icon name="target" /> Practice
            </Link>
            <Link to="/mock" className="btn-outline">
              <Icon name="clock" /> Mock test
            </Link>
          </div>
        </div>
      </section>

      {lastMock && (
        <Link to={`/mock/result/${lastMock.id}`} className="card flex items-center gap-4 hover:shadow-md">
          <span
            className={
              lastMock.passed
                ? 'grid h-12 w-12 place-items-center rounded-xl bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                : 'grid h-12 w-12 place-items-center rounded-xl bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
            }
          >
            <Icon name={lastMock.passed ? 'trophy' : 'flag'} className="h-6 w-6" />
          </span>
          <div>
            <p className="font-semibold">
              Last mock: {lastMock.score}/{lastMock.total} — {lastMock.passed ? 'Passed' : 'Not passed'}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Pass mark is {MOCK_PASS_MARK}/{MOCK_TOTAL}. Tap to review.
            </p>
          </div>
        </Link>
      )}

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Study modes
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <ActionCard to="/learn" icon="book" title="Learn by topic" desc="Study all 14 categories with explanations" />
          <ActionCard to="/practice" icon="target" title="Practice questions" desc="Random drills or your weak areas" />
          <ActionCard to="/mock" icon="clock" title="Mock test" desc={`${MOCK_TOTAL} questions, timed, ${MOCK_PASS_MARK} to pass`} />
          <ActionCard to="/signs" icon="signpost" title="Traffic signs" desc="Browse and learn road signs" />
          <ActionCard to="/hazard" icon="eye" title="Hazard perception" desc="Spot developing hazards" />
          <ActionCard to="/progress" icon="chart" title="Your progress" desc="Per-topic mastery and history" />
        </div>
      </section>
    </div>
  );
}
