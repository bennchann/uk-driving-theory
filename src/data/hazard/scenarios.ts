import type { HazardScenario } from '../../lib/types';

/**
 * Built-in canvas hazard scenarios. The scoring window marks where a click
 * counts: clicking as the hazard begins to develop scores 5, falling to 1 by
 * the end of the window. (See src/lib/hazardScoring.ts.)
 */
export const BUILTIN_SCENARIOS: HazardScenario[] = [
  {
    id: 'res-child',
    title: 'Residential street',
    description:
      'You are driving along a street lined with parked cars. Click as soon as you spot a developing hazard.',
    kind: 'canvas',
    canvasId: 'residential-child',
    durationMs: 9000,
    windows: [{ startMs: 3000, endMs: 5600, label: 'A child steps out from between parked cars' }],
  },
  {
    id: 'country-cyclist',
    title: 'Country road',
    description:
      'A quiet country road with a cyclist ahead. Click when a hazard starts to develop.',
    kind: 'canvas',
    canvasId: 'country-cyclist',
    durationMs: 10000,
    windows: [{ startMs: 4000, endMs: 6800, label: 'The cyclist pulls out to pass a parked car' }],
  },
];
