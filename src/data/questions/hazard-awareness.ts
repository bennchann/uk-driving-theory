import type { Question } from '../../lib/types';

export const hazardAwarenessQuestions: Question[] = [
  {
    id: 'haz-001',
    topicId: 'hazard-awareness',
    question: 'What is a "hazard" when driving?',
    options: [
      'Only a parked car',
      'Anything that may cause you to change speed or direction',
      'Only other moving vehicles',
      'A road sign you do not understand',
    ],
    correctIndices: [1],
    explanation:
      'A hazard is anything that could make you alter speed or direction — a bend, a junction, a pedestrian, weather, or road conditions.',
    difficulty: 1,
  },
  {
    id: 'haz-002',
    topicId: 'hazard-awareness',
    question: 'How does alcohol affect your driving?',
    options: [
      'It improves your reactions',
      'It slows reactions and impairs judgement while increasing confidence',
      'It has no effect in small amounts',
      'It only affects you the next day',
    ],
    correctIndices: [1],
    explanation:
      'Alcohol slows reactions, reduces coordination and impairs judgement, yet makes drivers over-confident — a dangerous combination. Never drink and drive.',
    highwayCodeRefs: ['Rule 95'],
    difficulty: 1,
  },
  {
    id: 'haz-003',
    topicId: 'hazard-awareness',
    question: 'Your doctor prescribes medicine that may cause drowsiness. What should you do before driving?',
    options: [
      'Drive only at night',
      'Take a double dose to get it over with',
      'Check with your doctor or pharmacist whether it is safe to drive',
      'Drive as normal — prescription medicines are always safe',
    ],
    correctIndices: [2],
    explanation:
      'Some medicines affect your ability to drive. Always check the label and ask your doctor or pharmacist, and do not drive if you may be impaired.',
    highwayCodeRefs: ['Rule 96'],
    difficulty: 1,
  },
  {
    id: 'haz-004',
    topicId: 'hazard-awareness',
    question: 'You feel drowsy while driving but cannot stop immediately. What is a sensible short-term action until you can rest?',
    options: [
      'Turn the heater up high',
      'Open a window for fresh air and find a safe place to stop and rest as soon as possible',
      'Drive faster to finish sooner',
      'Close one eye to rest it',
    ],
    correctIndices: [1],
    explanation:
      'Fresh air may help briefly, but the only real cure is to stop in a safe place and rest. On a motorway, leave at the next exit or services.',
    highwayCodeRefs: ['Rule 91'],
    difficulty: 1,
  },
  {
    id: 'haz-005',
    topicId: 'hazard-awareness',
    question: 'A ball bounces into the road from between parked cars ahead. What should you anticipate?',
    options: [
      'Nothing — keep your speed',
      'A child may run out into the road after it',
      'The road surface is icy',
      'A vehicle is about to overtake you',
    ],
    correctIndices: [1],
    explanation:
      'Reading the road means anticipating the unseen. A ball often means a child is nearby — slow down and be ready to stop.',
    difficulty: 1,
  },
  {
    id: 'haz-006',
    topicId: 'hazard-awareness',
    question: 'You are driving past a row of parked cars. What hazards should you watch for?',
    options: [
      'Only the parked cars themselves',
      'Doors opening, pedestrians stepping out, and cars pulling away',
      'Nothing, as parked cars are stationary',
      'Birds on the road',
    ],
    correctIndices: [1],
    explanation:
      'Parked vehicles hide several developing hazards: opening doors, people emerging between cars, and vehicles pulling out. Reduce speed and leave room.',
    difficulty: 2,
  },
  {
    id: 'haz-007',
    topicId: 'hazard-awareness',
    question: 'You are approaching a school. The amber lights below the warning sign are flashing. What should you do?',
    options: [
      'Maintain your speed',
      'Reduce speed and watch for children crossing',
      'Sound your horn continuously',
      'Overtake any vehicle in front quickly',
    ],
    correctIndices: [1],
    explanation:
      'Flashing amber lights warn that children may be crossing. Slow right down and be ready to stop.',
    highwayCodeRefs: ['Rule 208'],
    difficulty: 1,
  },
  {
    id: 'haz-008',
    topicId: 'hazard-awareness',
    question: 'You have had a few alcoholic drinks the night before. Why might you still be unsafe to drive in the morning?',
    options: [
      'Alcohol always clears within an hour',
      'You could still be over the limit and impaired the next morning',
      'Coffee removes all the alcohol',
      'A cold shower makes you legal to drive',
    ],
    correctIndices: [1],
    explanation:
      'Alcohol leaves the body slowly. You can still be over the legal limit and impaired the next morning — only time removes alcohol.',
    highwayCodeRefs: ['Rule 95'],
    difficulty: 2,
  },
  {
    id: 'haz-009',
    topicId: 'hazard-awareness',
    question: 'Where would you expect to meet the greatest number of hazards in a short distance?',
    options: [
      'On a motorway',
      'On a quiet country lane',
      'In a busy town centre with junctions and pedestrians',
      'On a long dual carriageway',
    ],
    correctIndices: [2],
    explanation:
      'Built-up areas concentrate hazards: junctions, crossings, parked cars, cyclists and pedestrians. Keep your speed down and scan constantly.',
    difficulty: 1,
  },
  {
    id: 'haz-010',
    topicId: 'hazard-awareness',
    question: 'A cyclist ahead is approaching a series of drain covers near the kerb. What might they do?',
    options: [
      'Stop suddenly at the kerb',
      'Move out towards the centre of the lane to avoid the drains',
      'Dismount and walk',
      'Nothing — cyclists ride over drains',
    ],
    correctIndices: [1],
    explanation:
      'Cyclists often move away from the kerb to avoid drains, debris or puddles. Give them room and do not assume they will hold a straight line.',
    highwayCodeRefs: ['Rule 213'],
    difficulty: 2,
  },
  {
    id: 'haz-011',
    topicId: 'hazard-awareness',
    question: 'You are unsure whether you are fit to drive because you feel unwell. What is the safest decision?',
    options: [
      'Drive carefully and hope you feel better',
      'Do not drive if your condition affects your ability to do so safely',
      'Take some strong painkillers and drive',
      'Drive only on quiet roads',
    ],
    correctIndices: [1],
    explanation:
      'If illness, tiredness or medication affects your ability to drive safely, do not drive. Your fitness to drive is your responsibility.',
    highwayCodeRefs: ['Rule 90'],
    difficulty: 1,
  },
];
