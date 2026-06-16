import type { Question } from '../../lib/types';

export const otherTypesOfVehicleQuestions: Question[] = [
  {
    id: 'other-001',
    topicId: 'other-types-of-vehicle',
    question: 'A long lorry is signalling left at a junction but moves out to the right first. Why?',
    options: [
      'The driver has made a mistake',
      'It needs the extra room to get the long trailer round the corner',
      'It is about to turn right instead',
      'It is letting you overtake on the left',
    ],
    correctIndices: [1],
    explanation:
      'Long vehicles often swing wide to make a turn. Never try to filter up the inside of a lorry that is turning — stay back and give it room.',
    highwayCodeRefs: ['Rule 221'],
    difficulty: 2,
  },
  {
    id: 'other-002',
    topicId: 'other-types-of-vehicle',
    question: 'You are following a long vehicle approaching a roundabout. It takes an unusual position. What should you do?',
    options: [
      'Overtake it quickly',
      'Stay back and allow it room — it may need more than one lane',
      'Drive alongside it',
      'Sound your horn',
    ],
    correctIndices: [1],
    explanation:
      'Long vehicles may need to straddle lanes to get around a roundabout. Keep well back and give them space.',
    highwayCodeRefs: ['Rule 187'],
    difficulty: 2,
  },
  {
    id: 'other-003',
    topicId: 'other-types-of-vehicle',
    question: 'Compared with a car, what does overtaking a large lorry require?',
    options: [
      'Less time and distance',
      'The same time and distance',
      'More time and distance to pass safely',
      'No mirror checks',
    ],
    correctIndices: [2],
    explanation:
      'Lorries are long, so you need more time and a longer clear stretch of road to overtake. Only pull out when you can see it is safe.',
    highwayCodeRefs: ['Rule 164'],
    difficulty: 1,
  },
  {
    id: 'other-004',
    topicId: 'other-types-of-vehicle',
    question: 'How can strong side winds affect motorcyclists, and what should you do?',
    options: [
      'They are unaffected; do nothing',
      'They can be blown off course, so give them extra room when overtaking',
      'They speed up; stay close',
      'They must stop in high winds',
    ],
    correctIndices: [1],
    explanation:
      'Side winds can blow a motorcyclist sideways, especially in exposed places. Allow extra room when passing them.',
    highwayCodeRefs: ['Rule 232'],
    difficulty: 2,
  },
  {
    id: 'other-005',
    topicId: 'other-types-of-vehicle',
    question: 'You are driving on a road shared with trams. What must you remember about trams?',
    options: [
      'They can stop instantly',
      'They cannot steer to avoid you and often have priority',
      'They always give way to cars',
      'They can move onto the pavement',
    ],
    correctIndices: [1],
    explanation:
      'Trams run on fixed rails and cannot swerve. Take care near tram tracks, do not park on them, and give trams priority.',
    highwayCodeRefs: ['Rule 300', 'Rule 301'],
    difficulty: 2,
  },
  {
    id: 'other-006',
    topicId: 'other-types-of-vehicle',
    question: 'A flashing amber beacon on a vehicle ahead tells you what?',
    options: [
      'It is an ambulance',
      'It is a slow-moving or large vehicle',
      'It is a police car',
      'It is broken down',
    ],
    correctIndices: [1],
    explanation:
      'A flashing amber beacon warns that a vehicle is slow-moving or wide, such as a tractor, gritter or road-maintenance vehicle. Be patient and pass only when safe.',
    highwayCodeRefs: ['Rule 220', 'Rule 225'],
    difficulty: 1,
  },
  {
    id: 'other-007',
    topicId: 'other-types-of-vehicle',
    question: 'You are following a bus that is pulling in at a stop. What should you anticipate?',
    options: [
      'The bus will not move again',
      'The bus may pull out again, and pedestrians may cross near it',
      'You must overtake immediately',
      'The road is now clear',
    ],
    correctIndices: [1],
    explanation:
      'A bus at a stop may signal to pull out again, and passengers may step into the road. Stay alert and give way when it is safe.',
    highwayCodeRefs: ['Rule 223'],
    difficulty: 1,
  },
  {
    id: 'other-008',
    topicId: 'other-types-of-vehicle',
    question: 'Why should you not cut back in too soon after overtaking a large lorry?',
    options: [
      'It uses more fuel',
      'The lorry needs a long braking distance, so cutting in removes its safety gap',
      'It is illegal to overtake lorries',
      'The lorry will speed up',
    ],
    correctIndices: [1],
    explanation:
      'Large vehicles need a much longer distance to stop. Pull back in only when you can see the whole front of the lorry in your mirror, leaving its gap intact.',
    highwayCodeRefs: ['Rule 164'],
    difficulty: 2,
  },
  {
    id: 'other-009',
    topicId: 'other-types-of-vehicle',
    question: 'You are behind a slow-moving tractor on a country road. What is the safest approach?',
    options: [
      'Overtake on a bend to save time',
      'Stay back, be patient, and overtake only when you have a clear, safe view',
      'Drive very close to pressure it to speed up',
      'Flash your lights repeatedly',
    ],
    correctIndices: [1],
    explanation:
      'Hold back until you have a long, clear stretch of road with good visibility before overtaking a slow vehicle. Never overtake near bends or junctions.',
    highwayCodeRefs: ['Rule 167'],
    difficulty: 1,
  },
  {
    id: 'other-010',
    topicId: 'other-types-of-vehicle',
    question: 'Powered wheelchairs and mobility scooters used on the road travel at low speeds. How should you treat them?',
    options: [
      'Expect them to keep up with traffic',
      'Be patient and give them room, as they are slow and vulnerable',
      'Sound your horn to move them on',
      'Overtake without slowing',
    ],
    correctIndices: [1],
    explanation:
      'Mobility vehicles are slow (up to 8 mph) and their users are vulnerable. Be patient, slow down and give them plenty of space.',
    highwayCodeRefs: ['Rule 220'],
    difficulty: 1,
  },
];
