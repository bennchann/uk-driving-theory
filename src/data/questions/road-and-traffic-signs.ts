import type { Question } from '../../lib/types';

export const roadAndTrafficSignsQuestions: Question[] = [
  {
    id: 'signs-001',
    topicId: 'road-and-traffic-signs',
    question: 'In general, what do circular road signs with a red border do?',
    options: [
      'Give warnings',
      'Give orders, usually telling you something you must not do',
      'Give directions',
      'Give information only',
    ],
    correctIndices: [1],
    explanation:
      'Circular signs give orders. A red ring or circle usually means a prohibition (something you must not do). Blue circles give positive (mandatory) instructions.',
    highwayCodeRefs: ['Signs: signs giving orders'],
    difficulty: 1,
  },
  {
    id: 'signs-002',
    topicId: 'road-and-traffic-signs',
    question: 'What shape are warning signs that alert you to hazards ahead?',
    options: ['Circular', 'Triangular', 'Rectangular', 'Octagonal'],
    correctIndices: [1],
    explanation:
      'Most warning signs are triangular with a red border. They warn of a hazard ahead, such as a bend, junction or crossing.',
    highwayCodeRefs: ['Signs: warning signs'],
    difficulty: 1,
  },
  {
    id: 'signs-003',
    topicId: 'road-and-traffic-signs',
    question: 'What does this sign mean?',
    signId: 'stop',
    options: [
      'Give way to traffic on the major road',
      'Stop completely at the line and give way before proceeding',
      'No entry',
      'End of restrictions',
    ],
    correctIndices: [1],
    explanation:
      'The octagonal STOP sign is the only one of its shape. You must stop at the line, even if the road looks clear, then give way before moving off.',
    highwayCodeRefs: ['Rule 171'],
    difficulty: 1,
  },
  {
    id: 'signs-004',
    topicId: 'road-and-traffic-signs',
    question: 'What does this sign mean?',
    signId: 'give-way',
    options: [
      'Stop and wait',
      'Give way to traffic on the major road',
      'No vehicles',
      'Roundabout ahead',
    ],
    correctIndices: [1],
    explanation:
      'The inverted (downward) triangle means give way. You do not have to stop if the road is clear, but you must give priority to traffic on the major road.',
    highwayCodeRefs: ['Rule 172'],
    difficulty: 1,
  },
  {
    id: 'signs-005',
    topicId: 'road-and-traffic-signs',
    question: 'What does this sign mean?',
    signId: 'no-entry',
    options: [
      'No through road',
      'No entry for vehicular traffic',
      'One-way street',
      'No overtaking',
    ],
    correctIndices: [1],
    explanation:
      'A red circle with a white horizontal bar means no entry for vehicular traffic. Do not drive past it.',
    highwayCodeRefs: ['Signs: signs giving orders'],
    difficulty: 1,
  },
  {
    id: 'signs-006',
    topicId: 'road-and-traffic-signs',
    question: 'What does this sign mean?',
    signId: 'national-speed-limit',
    options: [
      'End of all restrictions',
      'The national speed limit applies',
      'No speed limit at all',
      '30 mph zone',
    ],
    correctIndices: [1],
    explanation:
      'A white circle with a single diagonal black stripe means the national speed limit applies. You must know what that limit is for the road and your vehicle.',
    highwayCodeRefs: ['Rule 124'],
    difficulty: 1,
  },
  {
    id: 'signs-007',
    topicId: 'road-and-traffic-signs',
    question: 'What does this sign warn you about?',
    signId: 'roundabout-ahead',
    options: [
      'A mini-roundabout you must drive around',
      'A roundabout ahead',
      'Two-way traffic',
      'A ring road',
    ],
    correctIndices: [1],
    explanation:
      'This triangular warning sign tells you there is a roundabout ahead. Reduce speed and get into the correct lane for your exit.',
    highwayCodeRefs: ['Rule 184'],
    difficulty: 1,
  },
  {
    id: 'signs-008',
    topicId: 'road-and-traffic-signs',
    question: 'What does this blue circular sign mean?',
    signId: 'turn-left-ahead',
    options: [
      'You may turn left if you wish',
      'Turn left ahead (a mandatory instruction)',
      'No left turn',
      'One-way to the left',
    ],
    correctIndices: [1],
    explanation:
      'Blue circular signs give a positive instruction you must follow. This one means turn left ahead.',
    highwayCodeRefs: ['Signs: signs giving orders'],
    difficulty: 2,
  },
  {
    id: 'signs-009',
    topicId: 'road-and-traffic-signs',
    question: 'What does this warning sign mean?',
    signId: 'children',
    options: [
      'Playground',
      'Watch for children, e.g. near a school',
      'No children allowed',
      'Pedestrian zone ends',
    ],
    correctIndices: [1],
    explanation:
      'This triangular sign warns of children, often near a school or play area. Be ready for children stepping into the road.',
    highwayCodeRefs: ['Rule 208'],
    difficulty: 1,
  },
  {
    id: 'signs-010',
    topicId: 'road-and-traffic-signs',
    question: 'What do rectangular road signs usually do?',
    options: [
      'Give orders',
      'Give warnings',
      'Give information or directions',
      'Mark the edge of the road',
    ],
    correctIndices: [2],
    explanation:
      'Rectangular signs give information and directions. Blue rectangles are used on non-primary routes and for information; green for primary routes; white with black borders for local directions.',
    highwayCodeRefs: ['Signs: information signs'],
    difficulty: 1,
  },
  {
    id: 'signs-011',
    topicId: 'road-and-traffic-signs',
    question: 'A police officer in front of you raises an arm with the palm facing you. What does this mean?',
    options: [
      'Speed up',
      'Stop',
      'Turn left',
      'Move to the right',
    ],
    correctIndices: [1],
    explanation:
      'An arm raised with the palm towards you is the signal to stop. You must obey signals given by police officers and traffic officers.',
    highwayCodeRefs: ['Signals by authorised persons'],
    difficulty: 1,
  },
  {
    id: 'signs-012',
    topicId: 'road-and-traffic-signs',
    question: 'What does a single broken (dashed) white line along the centre of the road indicate?',
    options: [
      'You must not cross it',
      'It is the centre line — cross only when it is safe',
      'It is the edge of the carriageway',
      'It marks a cycle lane',
    ],
    correctIndices: [1],
    explanation:
      'A broken white centre line separates the two directions of traffic; you may cross it to overtake or turn when it is safe. Longer dashes warn of a hazard ahead.',
    highwayCodeRefs: ['Rule 127'],
    difficulty: 1,
  },
];
