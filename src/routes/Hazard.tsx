import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadAllScenarios } from '../data/hazard';
import { useProgress } from '../store/progress';
import { Icon } from '../components/Icon';
import type { HazardScenario } from '../lib/types';

export function Hazard() {
  const [scenarios, setScenarios] = useState<HazardScenario[]>([]);
  const hazards = useProgress((s) => s.hazards);

  useEffect(() => {
    let active = true;
    loadAllScenarios().then((s) => {
      if (active) setScenarios(s);
    });
    return () => {
      active = false;
    };
  }, []);

  const bestFor = (id: string) => {
    const scores = hazards.filter((h) => h.scenarioId === id).map((h) => h.score);
    return scores.length ? Math.max(...scores) : null;
  };

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">Hazard perception</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Watch each clip and click the moment a hazard <strong>starts to develop</strong>. The earlier you
          spot it, the higher you score (5 down to 1). Clicking constantly is flagged and scores zero.
        </p>
      </header>

      <ul className="space-y-3">
        {scenarios.map((s) => {
          const best = bestFor(s.id);
          const max = s.windows.length * 5;
          return (
            <li key={s.id}>
              <Link to={`/hazard/${s.id}`} className="card flex items-center gap-4 hover:shadow-md">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
                  <Icon name={s.kind === 'video' ? 'play' : 'eye'} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{s.title}</span>
                  <span className="block text-sm text-slate-500 dark:text-slate-400">
                    {best !== null ? `Best score: ${best}/${max}` : `${s.windows.length} hazard${s.windows.length > 1 ? 's' : ''} · not attempted`}
                  </span>
                </span>
                <Icon name="chevron-right" className="h-5 w-5 text-slate-400" />
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        The built-in clips are animated demonstrations of the scoring mechanic. You can add your own video
        clips by dropping <code>.mp4</code> files into <code>public/clips/</code> — see the README. The
        official DVSA clips are copyrighted and can’t be included.
      </p>
    </div>
  );
}
