import { useMemo, useState } from 'react';
import { clsx } from 'clsx';
import { SIGNS } from '../data/signs';
import { SignGraphic } from '../components/SignGraphic';
import { Icon } from '../components/Icon';
import type { SignCategory } from '../lib/types';

const FILTERS: { id: SignCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'regulatory', label: 'Orders' },
  { id: 'warning', label: 'Warnings' },
  { id: 'roadworks', label: 'Roadworks' },
  { id: 'information', label: 'Information' },
  { id: 'direction', label: 'Direction' },
];

export function Signs() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<SignCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIGNS.filter((s) => {
      if (filter !== 'all' && s.category !== filter) return false;
      if (!q) return true;
      return s.name.toLowerCase().includes(q) || s.meaning.toLowerCase().includes(q);
    });
  }, [query, filter]);

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">Traffic signs</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Learn the meaning of common UK road signs. Triangles warn, circles give orders, and rectangles
          inform.
        </p>
      </header>

      <div className="space-y-3">
        <div className="relative">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search signs…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={clsx(
                'rounded-full px-3 py-1.5 text-sm font-medium transition',
                filter === f.id
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="card text-center text-slate-500 dark:text-slate-400">No signs match your search.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {filtered.map((sign) => (
            <li key={sign.id} className="card flex gap-4">
              <SignGraphic signId={sign.id} className="h-20 w-20 shrink-0" title={sign.name} />
              <div className="min-w-0">
                <h2 className="font-semibold leading-tight">{sign.name}</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{sign.meaning}</p>
                {sign.highwayCodeRefs && sign.highwayCodeRefs.length > 0 && (
                  <p className="mt-1 text-xs text-slate-400">{sign.highwayCodeRefs.join(', ')}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
