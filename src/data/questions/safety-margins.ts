import type { Question } from '../../lib/types';

export const safetyMarginsQuestions: Question[] = [
  {
    id: 'margin-001',
    topicId: 'safety-margins',
    question: 'What is the typical overall stopping distance at 30 mph in good, dry conditions?',
    options: ['12 metres (40 feet)', '23 metres (75 feet)', '36 metres (120 feet)', '53 metres (175 feet)'],
    correctIndices: [1],
    explanation:
      'At 30 mph the overall stopping distance is about 23 metres (75 feet) — roughly 9 m thinking plus 14 m braking.',
    highwayCodeRefs: ['Rule 126'],
    difficulty: 2,
  },
  {
    id: 'margin-002',
    topicId: 'safety-margins',
    question: 'What is the typical overall stopping distance at 70 mph in good, dry conditions?',
    options: ['53 metres (175 feet)', '73 metres (240 feet)', '96 metres (315 feet)', '120 metres (395 feet)'],
    correctIndices: [2],
    explanation:
      'At 70 mph the overall stopping distance is about 96 metres (315 feet) — about the length of 24 cars.',
    highwayCodeRefs: ['Rule 126'],
    difficulty: 2,
  },
  {
    id: 'margin-003',
    topicId: 'safety-margins',
    question: 'How are stopping distances affected on a wet road?',
    options: [
      'They are halved',
      'They are unchanged',
      'They are at least doubled',
      'They are ten times longer',
    ],
    correctIndices: [2],
    explanation:
      'On wet roads tyres have less grip, so stopping distances are at least doubled. Leave at least a four-second gap.',
    highwayCodeRefs: ['Rule 227'],
    difficulty: 1,
  },
  {
    id: 'margin-004',
    topicId: 'safety-margins',
    question: 'On an icy road, stopping distances can increase by up to how much?',
    options: ['Twice the normal distance', 'Three times', 'Five times', 'Ten times the normal distance'],
    correctIndices: [3],
    explanation:
      'In icy conditions your stopping distance can be up to ten times longer than on a dry road, so slow right down and leave a huge gap.',
    highwayCodeRefs: ['Rule 126', 'Rule 231'],
    difficulty: 2,
  },
  {
    id: 'margin-005',
    topicId: 'safety-margins',
    question: 'What does "thinking distance" depend on most?',
    options: [
      'The colour of your car',
      'How alert you are and your reaction time',
      'The width of the road',
      'The age of your tyres',
    ],
    correctIndices: [1],
    explanation:
      'Thinking distance is how far you travel before you react. It grows with speed and is made worse by tiredness, alcohol, drugs or distraction.',
    highwayCodeRefs: ['Rule 126'],
    difficulty: 2,
  },
  {
    id: 'margin-006',
    topicId: 'safety-margins',
    question: 'Why is "coasting" (travelling with the clutch down or in neutral) bad practice?',
    options: [
      'It uses more fuel',
      'It reduces your control, with no engine braking and slower response',
      'It is illegal everywhere',
      'It overheats the brakes immediately',
    ],
    correctIndices: [1],
    explanation:
      'Coasting removes engine braking and reduces steering and braking control, especially downhill. Keep the car in gear.',
    difficulty: 2,
  },
  {
    id: 'margin-007',
    topicId: 'safety-margins',
    question: 'You are driving in heavy rain and your steering suddenly feels light. What is happening and what should you do?',
    options: [
      'The car is gripping better — accelerate',
      'You may be aquaplaning — ease off the accelerator and do not brake hard',
      'A tyre has more air — brake firmly',
      'Nothing is wrong — keep your speed',
    ],
    correctIndices: [1],
    explanation:
      'Light steering in heavy rain means the tyres are riding on water (aquaplaning). Ease off the accelerator and let your speed drop until grip returns.',
    highwayCodeRefs: ['Rule 227'],
    difficulty: 3,
  },
  {
    id: 'margin-008',
    topicId: 'safety-margins',
    question: 'You are about to drive down a long, steep hill. What should you do to help control your speed?',
    options: [
      'Select a lower gear before the descent',
      'Put the gearbox in neutral',
      'Keep your foot lightly on the brake the whole way',
      'Select the highest gear',
    ],
    correctIndices: [0],
    explanation:
      'Engaging a lower gear uses engine braking to control speed, so you are not relying only on the brakes, which could overheat and fade.',
    highwayCodeRefs: ['Rule 160'],
    difficulty: 2,
  },
  {
    id: 'margin-009',
    topicId: 'safety-margins',
    question: 'How should you drive on packed snow or ice?',
    options: [
      'Use high revs and brake sharply',
      'Drive gently with light steering, braking and acceleration, in as high a gear as possible',
      'Keep the clutch down most of the time',
      'Brake hard before every bend',
    ],
    correctIndices: [1],
    explanation:
      'On snow and ice make all controls gentle and progressive. Pulling away in a higher gear helps reduce wheelspin.',
    highwayCodeRefs: ['Rule 231'],
    difficulty: 2,
  },
  {
    id: 'margin-010',
    topicId: 'safety-margins',
    question: 'After driving through deep water, such as a ford, what should you do?',
    options: [
      'Drive normally straight away',
      'Test your brakes gently as soon as it is safe',
      'Brake hard immediately',
      'Switch off the engine to drain the water',
    ],
    correctIndices: [1],
    explanation:
      'Water makes brakes less effective. Drive slowly through, then test the brakes gently and dry them by light braking before relying on them.',
    highwayCodeRefs: ['Rule 121'],
    difficulty: 1,
  },
  {
    id: 'margin-011',
    topicId: 'safety-margins',
    question: 'What is the minimum gap you should leave when following in good, dry conditions, and how does it change at higher speeds?',
    options: [
      'A fixed 10 metres at all speeds',
      'At least a two-second gap, and a longer distance at higher speeds',
      'One car length per journey',
      'A four-second gap only in towns',
    ],
    correctIndices: [1],
    explanation:
      'The two-second rule scales with speed: the same time gap means a much greater distance at higher speeds. Double it in the wet.',
    highwayCodeRefs: ['Rule 126'],
    difficulty: 1,
  },
];
