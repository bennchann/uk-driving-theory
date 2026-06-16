import type { RoadSign } from '../../lib/types';

/**
 * Reference set of common UK road signs. Each `id` maps to a vector drawn by
 * <SignGraphic />. Meanings are based on the Highway Code "Traffic signs"
 * section (Open Government Licence). Extend both files to add more signs.
 */
export const SIGNS: RoadSign[] = [
  // --- Signs giving orders (regulatory) ---
  {
    id: 'stop',
    name: 'Stop',
    meaning:
      'You must stop completely at the line and give way to traffic before moving off. The only octagonal sign.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 171'],
  },
  {
    id: 'give-way',
    name: 'Give way',
    meaning: 'Give way to traffic on the major road. You may proceed without stopping if it is clear.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 172'],
  },
  {
    id: 'no-entry',
    name: 'No entry',
    meaning: 'No entry for vehicular traffic.',
    category: 'regulatory',
  },
  {
    id: 'national-speed-limit',
    name: 'National speed limit applies',
    meaning:
      'The national speed limit applies. You must know the correct limit for the road type and your vehicle.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 124'],
  },
  {
    id: 'speed-20',
    name: 'Maximum speed 20 mph',
    meaning: 'Maximum speed limit of 20 mph.',
    category: 'regulatory',
  },
  {
    id: 'speed-30',
    name: 'Maximum speed 30 mph',
    meaning: 'Maximum speed limit of 30 mph.',
    category: 'regulatory',
  },
  {
    id: 'speed-40',
    name: 'Maximum speed 40 mph',
    meaning: 'Maximum speed limit of 40 mph.',
    category: 'regulatory',
  },
  {
    id: 'speed-50',
    name: 'Maximum speed 50 mph',
    meaning: 'Maximum speed limit of 50 mph.',
    category: 'regulatory',
  },
  {
    id: 'no-overtaking',
    name: 'No overtaking',
    meaning: 'Overtaking is prohibited.',
    category: 'regulatory',
  },
  {
    id: 'no-right-turn',
    name: 'No right turn',
    meaning: 'Turning right is prohibited.',
    category: 'regulatory',
  },
  {
    id: 'no-u-turn',
    name: 'No U-turns',
    meaning: 'No U-turns allowed.',
    category: 'regulatory',
  },
  {
    id: 'clearway',
    name: 'No stopping (clearway)',
    meaning: 'You must not stop on the main carriageway at any time.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 240'],
  },
  {
    id: 'turn-left-ahead',
    name: 'Turn left ahead',
    meaning: 'Mandatory instruction: turn left ahead. Blue circular signs give positive orders you must follow.',
    category: 'regulatory',
  },
  {
    id: 'ahead-only',
    name: 'Ahead only',
    meaning: 'Proceed straight ahead only.',
    category: 'regulatory',
  },
  {
    id: 'keep-left',
    name: 'Keep left',
    meaning: 'Keep left (or keep right if mirrored).',
    category: 'regulatory',
  },
  {
    id: 'mini-roundabout',
    name: 'Mini-roundabout',
    meaning: 'Mini-roundabout — give way to traffic from the immediate right and go round it.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 188'],
  },

  // --- Warning signs ---
  {
    id: 'roundabout-ahead',
    name: 'Roundabout ahead',
    meaning: 'There is a roundabout ahead. Get into the correct lane and be ready to give way.',
    category: 'warning',
    highwayCodeRefs: ['Rule 184'],
  },
  {
    id: 'crossroads-ahead',
    name: 'Crossroads ahead',
    meaning: 'There is a crossroads ahead. Watch for traffic crossing or joining.',
    category: 'warning',
  },
  {
    id: 't-junction',
    name: 'T-junction ahead',
    meaning: 'The road ahead ends at a T-junction. Be ready to give way.',
    category: 'warning',
  },
  {
    id: 'bend-right',
    name: 'Bend to the right',
    meaning: 'There is a bend to the right ahead.',
    category: 'warning',
  },
  {
    id: 'road-narrows',
    name: 'Road narrows on both sides',
    meaning: 'The road narrows ahead.',
    category: 'warning',
  },
  {
    id: 'slippery-road',
    name: 'Slippery road',
    meaning: 'The road may be slippery ahead. Reduce speed and avoid harsh manoeuvres.',
    category: 'warning',
  },
  {
    id: 'children',
    name: 'Watch for children',
    meaning: 'Watch for children, for example near a school or play area.',
    category: 'warning',
    highwayCodeRefs: ['Rule 208'],
  },
  {
    id: 'level-crossing-gate',
    name: 'Level crossing with gate or barrier',
    meaning: 'There is a level crossing with a gate or barrier ahead.',
    category: 'warning',
  },
  {
    id: 'two-way-traffic',
    name: 'Two-way traffic',
    meaning: 'Two-way traffic ahead (for example, after a one-way section).',
    category: 'warning',
  },
  {
    id: 'traffic-signals',
    name: 'Traffic signals ahead',
    meaning: 'There are traffic signals ahead.',
    category: 'warning',
  },

  // --- Information signs ---
  {
    id: 'one-way',
    name: 'One-way traffic',
    meaning: 'Traffic flows one way in the direction of the arrow.',
    category: 'information',
  },
  {
    id: 'parking',
    name: 'Parking',
    meaning: 'Parking place or permitted parking area.',
    category: 'information',
  },
];

export const SIGN_BY_ID = new Map(SIGNS.map((s) => [s.id, s]));

export function getSignById(id: string): RoadSign | undefined {
  return SIGN_BY_ID.get(id);
}
