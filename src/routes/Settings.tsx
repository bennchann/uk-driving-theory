import { clsx } from 'clsx';
import { useProgress, type ThemePref } from '../store/progress';
import { TOTAL_QUESTIONS } from '../data/questions';

const THEMES: { id: ThemePref; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'system', label: 'System' },
];

export function Settings() {
  const theme = useProgress((s) => s.settings.theme);
  const setTheme = useProgress((s) => s.setTheme);
  const resetProgress = useProgress((s) => s.resetProgress);

  const reset = () => {
    if (window.confirm('Reset all progress, stats and mock history? This cannot be undone.')) {
      resetProgress();
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Settings</h1>
      </header>

      <section className="card">
        <h2 className="font-semibold">Appearance</h2>
        <div className="mt-3 flex gap-2">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              className={clsx(
                'flex-1 rounded-xl border py-2.5 font-semibold transition',
                theme === t.id
                  ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-200'
                  : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="font-semibold">Data</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          All your progress is stored privately on this device. Nothing is uploaded.
        </p>
        <button type="button" onClick={reset} className="btn-outline mt-3 border-red-300 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20">
          Reset all progress
        </button>
      </section>

      <section className="card text-sm text-slate-600 dark:text-slate-300">
        <h2 className="font-semibold text-slate-900 dark:text-slate-100">About</h2>
        <p className="mt-2">
          A practice app for the UK Driving Theory Test with {TOTAL_QUESTIONS} questions across the 14
          official DVSA categories, traffic signs and hazard perception.
        </p>
        <p className="mt-2">
          Questions, explanations and sign meanings are original material based on{' '}
          <a className="text-brand-700 underline dark:text-brand-300" href="https://www.gov.uk/guidance/the-highway-code" target="_blank" rel="noreferrer">
            The Highway Code
          </a>
          , © Crown copyright, licensed under the{' '}
          <a className="text-brand-700 underline dark:text-brand-300" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noreferrer">
            Open Government Licence v3.0
          </a>
          .
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          This is an independent study aid and is not affiliated with or endorsed by the DVSA. It does not
          reproduce the official exam questions. Always confirm current rules in the latest Highway Code.
        </p>
      </section>
    </div>
  );
}
