import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { loadAllScenarios } from '../data/hazard';
import { HazardPlayer } from '../components/HazardPlayer';
import type { HazardScenario } from '../lib/types';

export function HazardPlay() {
  const { id } = useParams<{ id: string }>();
  const [scenarios, setScenarios] = useState<HazardScenario[] | null>(null);

  useEffect(() => {
    let active = true;
    loadAllScenarios().then((s) => {
      if (active) setScenarios(s);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!scenarios) {
    return <p className="card text-center text-slate-500 dark:text-slate-400">Loading…</p>;
  }

  const scenario = scenarios.find((s) => s.id === id);
  if (!scenario) {
    return (
      <div className="card text-center">
        <p>That clip could not be found.</p>
        <Link to="/hazard" className="btn-primary mt-4">
          Back to clips
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm">
        <Link to="/hazard" className="text-brand-700 hover:underline dark:text-brand-300">
          Hazard perception
        </Link>
        <span className="text-slate-400">/</span>
        <span className="text-slate-600 dark:text-slate-300">{scenario.title}</span>
      </div>
      <h1 className="text-xl font-bold">{scenario.title}</h1>
      <HazardPlayer scenario={scenario} />
    </div>
  );
}
