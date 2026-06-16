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

  // === Additional regulatory signs (orders) ===
  {
    id: 'speed-60',
    name: 'Maximum speed 60 mph',
    meaning: 'Maximum speed limit of 60 mph.',
    category: 'regulatory',
  },
  {
    id: 'speed-70',
    name: 'Maximum speed 70 mph',
    meaning: 'Maximum speed limit of 70 mph.',
    category: 'regulatory',
  },
  {
    id: 'minimum-speed',
    name: 'Minimum speed',
    meaning: 'Minimum speed limit. You must not drive slower than the speed shown unless it is unsafe to do so.',
    category: 'regulatory',
  },
  {
    id: 'no-left-turn',
    name: 'No left turn',
    meaning: 'Turning left is prohibited.',
    category: 'regulatory',
  },
  {
    id: 'no-motor-vehicles',
    name: 'No motor vehicles',
    meaning: 'No motor vehicles are allowed. Bicycles being pushed may be permitted.',
    category: 'regulatory',
  },
  {
    id: 'no-goods-vehicles',
    name: 'No goods vehicles over maximum weight',
    meaning: 'Goods vehicles over the maximum gross weight shown (in tonnes) are prohibited.',
    category: 'regulatory',
  },
  {
    id: 'no-cycling',
    name: 'No cycling',
    meaning: 'Cycling is prohibited beyond this point.',
    category: 'regulatory',
  },
  {
    id: 'no-pedestrians',
    name: 'No pedestrians',
    meaning: 'Pedestrians are prohibited.',
    category: 'regulatory',
  },
  {
    id: 'no-waiting',
    name: 'No waiting',
    meaning: 'You must not wait or park on the carriageway during the times shown on any plate.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 238'],
  },
  {
    id: 'weight-limit',
    name: 'Weight limit',
    meaning: 'No vehicles over the maximum gross weight shown (in tonnes), except for access.',
    category: 'regulatory',
  },
  {
    id: 'height-limit',
    name: 'Maximum height',
    meaning: 'No vehicles over the height shown. Check your vehicle height before low bridges or tunnels.',
    category: 'regulatory',
  },
  {
    id: 'width-limit',
    name: 'Maximum width',
    meaning: 'No vehicles over the width shown.',
    category: 'regulatory',
  },
  {
    id: 'give-priority-oncoming',
    name: 'Give priority to oncoming vehicles',
    meaning: 'Give priority to vehicles coming from the opposite direction, for example at a narrow section.',
    category: 'regulatory',
  },
  {
    id: 'turn-right-ahead',
    name: 'Turn right ahead',
    meaning: 'Mandatory instruction: turn right ahead.',
    category: 'regulatory',
  },
  {
    id: 'keep-right',
    name: 'Keep right',
    meaning: 'Keep right of the obstruction or island.',
    category: 'regulatory',
  },
  {
    id: 'pass-either-side',
    name: 'Vehicles may pass either side',
    meaning: 'Vehicles may pass either side to reach the same destination.',
    category: 'regulatory',
  },
  {
    id: 'route-cycles-only',
    name: 'Route for pedal cycles only',
    meaning: 'A route reserved for pedal cycles only.',
    category: 'regulatory',
  },

  // === Additional warning signs ===
  {
    id: 'bend-left',
    name: 'Bend to the left',
    meaning: 'There is a bend to the left ahead.',
    category: 'warning',
  },
  {
    id: 'double-bend',
    name: 'Double bend (first to the left)',
    meaning: 'A double bend ahead, the first one to the left.',
    category: 'warning',
  },
  {
    id: 'steep-hill-downwards',
    name: 'Steep hill downwards',
    meaning: 'A steep downhill gradient ahead. Select a lower gear in good time.',
    category: 'warning',
    highwayCodeRefs: ['Rule 160'],
  },
  {
    id: 'steep-hill-upwards',
    name: 'Steep hill upwards',
    meaning: 'A steep uphill gradient ahead.',
    category: 'warning',
  },
  {
    id: 'road-humps',
    name: 'Road humps',
    meaning: 'Traffic-calming road humps ahead. Reduce your speed.',
    category: 'warning',
  },
  {
    id: 'hump-bridge',
    name: 'Hump bridge',
    meaning: 'A hump bridge ahead. Slow down — your view beyond may be limited.',
    category: 'warning',
  },
  {
    id: 'pedestrian-crossing',
    name: 'Pedestrian crossing ahead',
    meaning: 'A pedestrian crossing ahead (zebra crossing). Be ready to slow down or stop.',
    category: 'warning',
    highwayCodeRefs: ['Rule 191'],
  },
  {
    id: 'cyclists',
    name: 'Cycle route ahead',
    meaning: 'Watch for cyclists, or a cycle route crossing or joining the road ahead.',
    category: 'warning',
  },
  {
    id: 'wild-animals',
    name: 'Wild animals',
    meaning: 'Wild animals may be in the road ahead.',
    category: 'warning',
  },
  {
    id: 'cattle',
    name: 'Cattle / farm animals',
    meaning: 'Cattle or other farm animals may be in the road ahead.',
    category: 'warning',
  },
  {
    id: 'accompanied-horses',
    name: 'Accompanied horses or ponies',
    meaning: 'Watch for accompanied horses or ponies, for example near stables or a riding school.',
    category: 'warning',
    highwayCodeRefs: ['Rule 215'],
  },
  {
    id: 'falling-rocks',
    name: 'Falling or fallen rocks',
    meaning: 'Risk of falling or fallen rocks on the road ahead.',
    category: 'warning',
  },
  {
    id: 'side-winds',
    name: 'Side winds',
    meaning: 'Strong crosswinds likely ahead, for example on exposed roads or bridges.',
    category: 'warning',
    highwayCodeRefs: ['Rule 232'],
  },
  {
    id: 'tunnel-ahead',
    name: 'Tunnel ahead',
    meaning: 'A tunnel ahead. Switch on dipped headlights and watch for signals.',
    category: 'warning',
  },
  {
    id: 'traffic-queues',
    name: 'Traffic queues likely ahead',
    meaning: 'Traffic queues are likely ahead. Be ready to slow down or stop.',
    category: 'warning',
  },
  {
    id: 'trams',
    name: 'Trams crossing ahead',
    meaning: 'Trams cross or run along the road ahead.',
    category: 'warning',
  },
  {
    id: 'level-crossing-no-gate',
    name: 'Level crossing without barrier',
    meaning: 'A level crossing ahead without a gate or barrier. Obey the light signals.',
    category: 'warning',
  },
  {
    id: 'loose-chippings',
    name: 'Loose chippings',
    meaning: 'Loose chippings on the road ahead. Slow down to avoid damage and skidding.',
    category: 'warning',
  },

  // === Roadworks ===
  {
    id: 'roadworks',
    name: 'Roadworks ahead',
    meaning: 'Roadworks ahead. Reduce speed and watch for workers, lane changes and reduced limits.',
    category: 'roadworks',
    highwayCodeRefs: ['Rule 288'],
  },

  // === Direction & information signs ===
  {
    id: 'motorway',
    name: 'Start of motorway',
    meaning: 'Start of a motorway and the special rules that apply. Some traffic, such as learners and cyclists, is prohibited.',
    category: 'direction',
    highwayCodeRefs: ['Rule 253'],
  },
  {
    id: 'end-motorway',
    name: 'End of motorway',
    meaning: 'End of the motorway and the special rules that apply.',
    category: 'direction',
  },
  {
    id: 'no-through-road',
    name: 'No through road',
    meaning: 'The road ahead is a dead end (cul-de-sac) with no through route.',
    category: 'information',
  },
  {
    id: 'hospital',
    name: 'Hospital',
    meaning: 'Hospital ahead with an Accident and Emergency department (where shown).',
    category: 'information',
  },
  {
    id: 'tourist-information',
    name: 'Tourist information point',
    meaning: 'Tourist information point ahead.',
    category: 'information',
  },
  {
    id: 'ring-road',
    name: 'Ring road',
    meaning: 'Directs traffic to the ring road around a town or city.',
    category: 'direction',
  },
  {
    id: 'priority-over-oncoming',
    name: 'Priority over oncoming vehicles',
    meaning: 'You have priority over vehicles coming from the opposite direction at the narrow section ahead.',
    category: 'information',
  },

  // === Batch 3 — additional regulatory ===
  {
    id: 'no-overtaking-goods',
    name: 'No overtaking by goods vehicles',
    meaning: 'Goods vehicles must not overtake other moving vehicles.',
    category: 'regulatory',
  },
  {
    id: 'end-speed-limit',
    name: 'End of speed limit / restriction',
    meaning: 'The speed restriction or national speed limit zone ends here.',
    category: 'regulatory',
  },
  {
    id: 'bus-lane',
    name: 'With-flow bus lane',
    meaning: 'A lane reserved for buses (and sometimes taxis/cycles) running in the same direction as traffic. Other vehicles must not use it during the hours shown.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 141'],
  },
  {
    id: 'contraflow-bus-lane',
    name: 'Contraflow bus lane',
    meaning: 'A bus lane running against the main direction of traffic. Do not enter — buses and permitted vehicles only.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 141'],
  },
  {
    id: 'no-buses',
    name: 'No buses (over 8 passenger seats)',
    meaning: 'Buses with more than 8 passenger seats are prohibited.',
    category: 'regulatory',
  },
  {
    id: 'controlled-parking-zone',
    name: 'Controlled parking zone entrance',
    meaning: 'You are entering a controlled parking zone. Parking restrictions apply — check local signs and plates.',
    category: 'regulatory',
  },
  {
    id: 'urban-clearway',
    name: 'Urban clearway',
    meaning: 'No stopping during the hours shown, except to set down or pick up passengers.',
    category: 'regulatory',
    highwayCodeRefs: ['Rule 240'],
  },

  // === Batch 3 — additional warnings ===
  {
    id: 'road-narrows-right',
    name: 'Road narrows on right',
    meaning: 'The road narrows on the right-hand side ahead.',
    category: 'warning',
  },
  {
    id: 'road-narrows-left',
    name: 'Road narrows on left',
    meaning: 'The road narrows on the left-hand side ahead.',
    category: 'warning',
  },
  {
    id: 'staggered-junction',
    name: 'Staggered junction ahead',
    meaning: 'A staggered junction ahead — side roads join on alternate sides. Take care crossing traffic.',
    category: 'warning',
  },
  {
    id: 'y-junction',
    name: 'Y-junction ahead',
    meaning: 'The road ahead forks into a Y-junction. Choose the correct branch.',
    category: 'warning',
  },
  {
    id: 'ford',
    name: 'Ford ahead',
    meaning: 'A ford (water crossing) ahead. The road surface may be slippery and water depth variable.',
    category: 'warning',
  },
  {
    id: 'quayside',
    name: 'Quayside or river bank',
    meaning: 'The road is alongside a quayside or river bank. There is a risk of falling into the water.',
    category: 'warning',
  },
  {
    id: 'opening-bridge',
    name: 'Opening or swing bridge ahead',
    meaning: 'An opening or swing bridge ahead. It may be raised or open — be prepared to stop.',
    category: 'warning',
  },
  {
    id: 'soft-verges',
    name: 'Soft verges',
    meaning: 'Soft verges on either side — do not leave the carriageway as vehicles may sink.',
    category: 'warning',
  },
  {
    id: 'uneven-road',
    name: 'Uneven road',
    meaning: 'An uneven road surface ahead. Slow down — sudden bumps may affect vehicle control.',
    category: 'warning',
  },
  {
    id: 'ice',
    name: 'Risk of ice',
    meaning: 'Risk of ice or black ice on the road ahead.',
    category: 'warning',
  },
  {
    id: 'low-flying-aircraft',
    name: 'Low-flying aircraft or sudden aircraft noise',
    meaning: 'Low-flying aircraft or sudden aircraft noise — do not be startled or swerve.',
    category: 'warning',
  },
  {
    id: 'school-crossing-patrol',
    name: 'School crossing patrol',
    meaning: 'A school crossing patrol (lollipop warden) may stop traffic ahead. Be ready to stop.',
    category: 'warning',
    highwayCodeRefs: ['Rule 195'],
  },
  {
    id: 'elderly-people',
    name: 'Elderly people likely to be in road',
    meaning: 'Elderly or disabled people are likely to be crossing or walking in the road ahead.',
    category: 'warning',
  },
  {
    id: 'disabled-people',
    name: 'Disabled people crossing',
    meaning: 'People with reduced mobility may cross or be in the road ahead.',
    category: 'warning',
  },
  {
    id: 'countdown-300',
    name: 'Countdown marker (300 yards)',
    meaning: 'You are 300 yards from the junction or level crossing ahead. Seen in groups of three, reducing to 100 yards.',
    category: 'warning',
  },

  // === Batch 3 — roadworks extras ===
  {
    id: 'lane-closure',
    name: 'Lane closed ahead',
    meaning: 'A lane is closed ahead, typically due to roadworks or an incident. Move into the open lane in good time.',
    category: 'roadworks',
  },
  {
    id: 'end-roadworks',
    name: 'End of roadworks',
    meaning: 'The roadworks zone ends. Normal road conditions resume, but stay alert.',
    category: 'roadworks',
  },

  // === Batch 3 — information & direction ===
  {
    id: 'cycle-lane',
    name: 'Advisory cycle lane',
    meaning: 'An advisory (non-mandatory) lane for cyclists. Other vehicles should not use it if it can be avoided.',
    category: 'information',
    highwayCodeRefs: ['Rule 140'],
  },
  {
    id: 'shared-path',
    name: 'Shared pedestrian and cycle route',
    meaning: 'A path shared by pedestrians and cyclists. Each group should keep to their designated side.',
    category: 'information',
    highwayCodeRefs: ['Rule 62'],
  },
  {
    id: 'zone-30',
    name: '20 mph zone entry',
    meaning: 'You are entering a 20 mph zone. Speed is restricted throughout the zone — no individual signs on every street.',
    category: 'information',
  },
  {
    id: 'motorway-junction',
    name: 'Motorway junction ahead',
    meaning: 'A motorway junction number. Count-down markers and junction signs help drivers plan lane changes.',
    category: 'direction',
    highwayCodeRefs: ['Rule 258'],
  },
  {
    id: 'primary-destination',
    name: 'Primary route sign (green)',
    meaning: 'A green primary route direction sign showing destinations on or reached via A-roads. White on green.',
    category: 'direction',
  },
  {
    id: 'non-primary-destination',
    name: 'Non-primary route sign (white)',
    meaning: 'A white non-primary route direction sign for B-roads and local routes. Black on white.',
    category: 'direction',
  },
  {
    id: 'distance-to-junction',
    name: 'Distance plate',
    meaning: 'Shows the distance to a junction or destination in miles or yards.',
    category: 'direction',
  },
  {
    id: 'pedestrian-zone',
    name: 'Pedestrian zone entry',
    meaning: 'Entry to a pedestrian zone. Motor vehicles are not permitted during the hours shown.',
    category: 'information',
  },
  {
    id: 'bus-stop',
    name: 'Bus stop',
    meaning: 'Marks a bus stop on the road. Do not park or wait at a bus stop.',
    category: 'information',
  },
  {
    id: 'level-crossing-ahead',
    name: 'Level crossing countdown (half a mile)',
    meaning: 'A level crossing is ahead. These red X markers (three, two, one) appear at half a mile, 200 yards and 100 yards.',
    category: 'warning',
  },
];

export const SIGN_BY_ID = new Map(SIGNS.map((s) => [s.id, s]));

export function getSignById(id: string): RoadSign | undefined {
  return SIGN_BY_ID.get(id);
}
