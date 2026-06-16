import type { Question } from '../../lib/types';

export const motorwayRulesQuestions: Question[] = [
  {
    id: 'motor-001',
    topicId: 'motorway-rules',
    question: 'What is the national speed limit for a car on a motorway?',
    options: ['60 mph', '65 mph', '70 mph', '80 mph'],
    correctIndices: [2],
    explanation:
      'The national speed limit for cars and motorcycles on a motorway is 70 mph, unless a lower limit is shown.',
    highwayCodeRefs: ['Rule 124', 'Rule 261'],
    difficulty: 1,
  },
  {
    id: 'motor-002',
    topicId: 'motorway-rules',
    question: 'Which of these is NOT allowed on a motorway?',
    options: [
      'A car towing a caravan',
      'A learner driver who is not with an approved driving instructor in a dual-control car',
      'A motorcycle over 50 cc',
      'A coach',
    ],
    correctIndices: [1],
    explanation:
      'Learner car drivers may only use motorways when accompanied by an approved driving instructor in a car with dual controls. Pedestrians, cyclists, horse riders, mopeds under 50 cc and slow vehicles are also banned.',
    highwayCodeRefs: ['Rule 253'],
    difficulty: 2,
  },
  {
    id: 'motor-003',
    topicId: 'motorway-rules',
    question: 'On a three-lane motorway, what is the right-hand lane normally used for?',
    options: [
      'Driving slowly',
      'Overtaking, then returning to the left',
      'Lorries only',
      'Parking',
    ],
    correctIndices: [1],
    explanation:
      'Keep to the left lane for normal driving. The middle and right lanes are for overtaking — return to the left once you have passed.',
    highwayCodeRefs: ['Rule 264'],
    difficulty: 1,
  },
  {
    id: 'motor-004',
    topicId: 'motorway-rules',
    question: 'On a conventional motorway, when may you use the hard shoulder?',
    options: [
      'To take a rest break',
      'In an emergency or breakdown only',
      'To answer your phone',
      'To overtake slow traffic',
    ],
    correctIndices: [1],
    explanation:
      'On a normal motorway the hard shoulder is for emergencies and breakdowns only. On a smart motorway it may be used as a running lane when signs allow.',
    highwayCodeRefs: ['Rule 275'],
    difficulty: 1,
  },
  {
    id: 'motor-005',
    topicId: 'motorway-rules',
    question: 'A red X is shown above a lane on a smart motorway. What does it mean?',
    options: [
      'The lane is for overtaking only',
      'The lane is closed — you must not drive in it',
      'Increase your speed in that lane',
      'The lane is for emergency vehicles to overtake you',
    ],
    correctIndices: [1],
    explanation:
      'A red X means the lane is closed, often because of an incident ahead. Move out of it in good time; driving in a closed lane is an offence.',
    highwayCodeRefs: ['Rule 258'],
    difficulty: 2,
  },
  {
    id: 'motor-006',
    topicId: 'motorway-rules',
    question: 'On a motorway, what colour are the reflective studs between the carriageway and the hard shoulder?',
    options: ['White', 'Amber', 'Red', 'Green'],
    correctIndices: [2],
    explanation:
      'Red studs mark the left-hand edge of the carriageway (next to the hard shoulder). Amber mark the central reservation, white separate lanes, and green mark slip-road entrances and exits.',
    highwayCodeRefs: ['Rule 132'],
    difficulty: 2,
  },
  {
    id: 'motor-007',
    topicId: 'motorway-rules',
    question: 'You are joining a motorway from a slip road. What should you do?',
    options: [
      'Stop at the end of the slip road and wait for a gap',
      'Drive onto the carriageway and expect others to move over',
      'Match your speed to the traffic and merge into a safe gap, giving way',
      'Cross straight to the right-hand lane',
    ],
    correctIndices: [2],
    explanation:
      'Use the slip road to build up to the speed of the traffic, then merge into a gap. Give way to traffic already on the motorway; do not force your way in.',
    highwayCodeRefs: ['Rule 259'],
    difficulty: 1,
  },
  {
    id: 'motor-008',
    topicId: 'motorway-rules',
    question: 'Your car breaks down on the hard shoulder of a motorway. What should you do?',
    options: [
      'Stay in the car with the doors locked',
      'Stand in front of the car to warn traffic',
      'Get out by the left-hand door, wait behind the safety barrier and call for help',
      'Try to repair it in the running lane',
    ],
    correctIndices: [2],
    explanation:
      'Leave the vehicle by the nearside (left) door, keep passengers and pets away from traffic behind the barrier, and call for help using an emergency phone or your mobile.',
    highwayCodeRefs: ['Rule 275', 'Rule 277'],
    difficulty: 2,
  },
  {
    id: 'motor-009',
    topicId: 'motorway-rules',
    question: 'You are towing a trailer on a three-lane motorway. Which lane must you NOT use?',
    options: [
      'The left-hand lane',
      'The middle lane',
      'The right-hand (outside) lane',
      'Any lane is allowed',
    ],
    correctIndices: [2],
    explanation:
      'Vehicles towing trailers must not use the right-hand lane of a motorway with three or more lanes, except in special circumstances such as a lane closure.',
    highwayCodeRefs: ['Rule 265'],
    difficulty: 2,
  },
  {
    id: 'motor-010',
    topicId: 'motorway-rules',
    question: 'How often should you plan to take a break on a long motorway journey?',
    options: [
      'Every 30 minutes',
      'At least every 2 hours, for at least 15 minutes',
      'Only when you feel exhausted',
      'Every 5 hours',
    ],
    correctIndices: [1],
    explanation:
      'Tiredness builds up on monotonous motorway journeys. Take a break of at least 15 minutes every two hours to stay alert.',
    highwayCodeRefs: ['Rule 91'],
    difficulty: 1,
  },
  {
    id: 'motor-011',
    topicId: 'motorway-rules',
    question: 'A flashing amber light on a motorway signal warns you to do what?',
    options: [
      'Stop immediately',
      'Reduce your speed and be ready for a hazard ahead',
      'Leave at the next exit',
      'Increase your speed',
    ],
    correctIndices: [1],
    explanation:
      'Flashing amber signals warn of a hazard ahead, such as fog, an incident or a temporary speed limit. Slow down and stay alert until you pass a signal that is not flashing.',
    highwayCodeRefs: ['Rule 258'],
    difficulty: 1,
  },
];
