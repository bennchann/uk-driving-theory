import type { IconName } from './Icon';

export interface NavItem {
  to: string;
  label: string;
  icon: IconName;
  end?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/learn', label: 'Learn', icon: 'book' },
  { to: '/practice', label: 'Practice', icon: 'target' },
  { to: '/mock', label: 'Mock test', icon: 'clock' },
  { to: '/signs', label: 'Signs', icon: 'signpost' },
  { to: '/hazard', label: 'Hazard', icon: 'eye' },
  { to: '/progress', label: 'Progress', icon: 'chart' },
  { to: '/settings', label: 'Settings', icon: 'gear' },
];

/** Up to five items for the mobile bottom bar; the rest live under "More". */
export const BOTTOM_ITEMS: NavItem[] = [
  NAV_ITEMS[0],
  NAV_ITEMS[1],
  NAV_ITEMS[2],
  NAV_ITEMS[3],
  { to: '/more', label: 'More', icon: 'grid' },
];
