import type { Question } from '../../lib/types';

export const attitudeQuestions: Question[] = [
  {
    id: 'attit-001',
    topicId: 'attitude',
    question: 'In good, dry conditions, what is the minimum time gap you should leave from the vehicle in front?',
    options: ['One second', 'Two seconds', 'Four seconds', 'Half a second'],
    correctIndices: [1],
    explanation:
      'Use the two-second rule on dry roads: when the vehicle ahead passes a fixed point, you should not reach it until you have counted two seconds.',
    highwayCodeRefs: ['Rule 126'],
    difficulty: 1,
  },
  {
    id: 'attit-002',
    topicId: 'attitude',
    question: 'The vehicle behind is following you too closely (tailgating). What is the safest response?',
    options: [
      'Brake sharply to warn them',
      'Speed up to get away from them',
      'Gradually increase the gap to the vehicle in front',
      'Wave them past out of your window',
    ],
    correctIndices: [2],
    explanation:
      'Opening up the gap ahead gives you more room to brake gently, reducing the chance of the tailgater running into you.',
    highwayCodeRefs: ['Rule 126'],
    difficulty: 2,
  },
  {
    id: 'attit-003',
    topicId: 'attitude',
    question: 'How should you change your following distance when the road is wet?',
    options: [
      'Halve it',
      'Keep it the same',
      'At least double it',
      'It does not need to change',
    ],
    correctIndices: [2],
    explanation:
      'Wet roads at least double your stopping distance, so leave at least a four-second gap from the vehicle in front.',
    highwayCodeRefs: ['Rule 126'],
    difficulty: 1,
  },
  {
    id: 'attit-004',
    topicId: 'attitude',
    question: 'What do flashing your headlights at another road user officially mean?',
    options: [
      'Thank you',
      'After you, please go',
      'I am here / letting you know of my presence',
      'You can overtake me',
    ],
    correctIndices: [2],
    explanation:
      'Flashing headlights has the same meaning as the horn — to let others know you are there. Never assume a flash means "go ahead".',
    highwayCodeRefs: ['Rule 110', 'Rule 111'],
    difficulty: 2,
  },
  {
    id: 'attit-005',
    topicId: 'attitude',
    question: 'At a pelican crossing, the amber light is flashing. What must you do?',
    options: [
      'Stop, you must not move at all',
      'Give way to pedestrians already on the crossing',
      'Sound your horn',
      'Reverse away from the crossing',
    ],
    correctIndices: [1],
    explanation:
      'A flashing amber light means you must give way to any pedestrians on the crossing, but may go on when it is clear.',
    highwayCodeRefs: ['Rule 196'],
    difficulty: 1,
  },
  {
    id: 'attit-006',
    topicId: 'attitude',
    question: 'A bus is signalling to move off from a bus stop ahead of you. What should you do?',
    options: [
      'Speed up to pass before it moves',
      'Give way to it if you can do so safely',
      'Sound your horn',
      'Flash your lights and keep going',
    ],
    correctIndices: [1],
    explanation:
      'Give way to a bus signalling to pull out from a stop when it is safe to do so, but watch for pedestrians stepping out around it.',
    highwayCodeRefs: ['Rule 223'],
    difficulty: 1,
  },
  {
    id: 'attit-007',
    topicId: 'attitude',
    question: 'You are driving a slow-moving vehicle on a narrow, winding road and a queue has built up behind you. What should you do?',
    options: [
      'Maintain your speed and ignore them',
      'Wave them past on a bend',
      'Pull in where it is safe and let them overtake',
      'Speed up beyond what is safe',
    ],
    correctIndices: [2],
    explanation:
      'If you are holding up a queue, be considerate and pull in safely to let following traffic pass.',
    highwayCodeRefs: ['Rule 169'],
    difficulty: 1,
  },
  {
    id: 'attit-008',
    topicId: 'attitude',
    question: 'An ambulance is approaching, showing flashing blue lights. What should you do?',
    options: [
      'Brake hard immediately wherever you are',
      'Pull over and stop only if a sign tells you to',
      'Look for a safe place to let it pass without endangering others or breaking the law',
      'Drive faster to clear the road',
    ],
    correctIndices: [2],
    explanation:
      'Make room for emergency vehicles, but do not panic. Do not mount the kerb dangerously or jump a red light to get out of the way.',
    highwayCodeRefs: ['Rule 219'],
    difficulty: 2,
  },
  {
    id: 'attit-009',
    topicId: 'attitude',
    question: 'When may you use your horn?',
    options: [
      'To let another driver know you are annoyed',
      'To warn other road users of your presence',
      'When stationary, to attract a friend’s attention',
      'In a built-up area at 1 am to tell someone to move',
    ],
    correctIndices: [1],
    explanation:
      'The horn is only for warning others of your presence. You must not sound it when stationary or in a built-up area between 11.30 pm and 7 am, except to avoid danger.',
    highwayCodeRefs: ['Rule 112'],
    difficulty: 2,
  },
  {
    id: 'attit-010',
    topicId: 'attitude',
    question: 'You are being dazzled by the headlights of the vehicle behind you at night. What can help?',
    options: [
      'Brake to make them back off',
      'Use the anti-dazzle setting on your interior mirror',
      'Turn off your own lights',
      'Speed up until they are out of sight',
    ],
    correctIndices: [1],
    explanation:
      'Most interior mirrors have an anti-dazzle (dipping) position that reduces glare from following headlights without removing your view.',
    highwayCodeRefs: ['Rule 115'],
    difficulty: 1,
  },
  {
    id: 'attit-011',
    topicId: 'attitude',
    question: 'You want to turn right at a junction but an oncoming driver is also turning right. What is usually the safest way to pass each other?',
    options: [
      'Always pass nearside to nearside',
      'Pass offside to offside (turning behind each other) where road layout allows',
      'Both stop and wait indefinitely',
      'Sound horns and proceed together',
    ],
    correctIndices: [1],
    explanation:
      'Passing offside-to-offside keeps both drivers’ views of oncoming traffic clear, though road markings or layout may sometimes require nearside-to-nearside.',
    highwayCodeRefs: ['Rule 181'],
    difficulty: 3,
  },
];
