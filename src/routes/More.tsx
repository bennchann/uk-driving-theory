import { Link } from 'react-router-dom';
import { Icon, type IconName } from '../components/Icon';

const LINKS: { to: string; icon: IconName; title: string; desc: string }[] = [
  { to: '/signs', icon: 'signpost', title: 'Traffic signs', desc: 'Browse and learn road signs' },
  { to: '/hazard', icon: 'eye', title: 'Hazard perception', desc: 'Spot developing hazards' },
  { to: '/progress', icon: 'chart', title: 'Your progress', desc: 'Mastery and mock history' },
  { to: '/settings', icon: 'gear', title: 'Settings', desc: 'Theme, data and about' },
];

export function More() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">More</h1>
      <ul className="grid gap-3 sm:grid-cols-2">
        {LINKS.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="card flex items-center gap-4 hover:shadow-md">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
                <Icon name={l.icon} className="h-6 w-6" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{l.title}</span>
                <span className="block text-sm text-slate-500 dark:text-slate-400">{l.desc}</span>
              </span>
              <Icon name="chevron-right" className="ml-auto h-5 w-5 text-slate-400" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
