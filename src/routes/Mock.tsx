import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { MOCK_DURATION_MS, MOCK_PASS_MARK, MOCK_TOTAL } from '../lib/scoring';

export function Mock() {
  const minutes = Math.round(MOCK_DURATION_MS / 60000);
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Mock test</h1>
        <p className="text-slate-600 dark:text-slate-300">
          A full practice test under real conditions, modelled on the DVSA multiple-choice exam.
        </p>
      </header>

      <div className="card space-y-4">
        <ul className="space-y-3">
          <Fact icon="target" label={`${MOCK_TOTAL} questions`} desc="Drawn from across all 14 topics" />
          <Fact icon="clock" label={`${minutes} minutes`} desc="The test auto-submits when time runs out" />
          <Fact icon="trophy" label={`Pass mark ${MOCK_PASS_MARK} / ${MOCK_TOTAL}`} desc="Same as the real theory test" />
          <Fact icon="flag" label="Flag & review" desc="Flag tricky questions and revisit before submitting" />
        </ul>

        <Link to="/mock/run" className="btn-primary w-full">
          Start mock test <Icon name="arrow-right" />
        </Link>
      </div>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        No instant feedback during the test — you’ll see your full results and explanations at the end.
      </p>
    </div>
  );
}

function Fact({ icon, label, desc }: { icon: 'target' | 'clock' | 'trophy' | 'flag'; label: string; desc: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
        <Icon name={icon} />
      </span>
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="block text-sm text-slate-500 dark:text-slate-400">{desc}</span>
      </span>
    </li>
  );
}
