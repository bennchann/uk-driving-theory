import type { Question } from '../../lib/types';

export const rulesOfTheRoadQuestions: Question[] = [
  {
    id: 'rules-001',
    topicId: 'rules-of-the-road',
    question: 'You are driving in a built-up area with street lights but no speed-limit signs. What is the speed limit?',
    options: ['20 mph', '30 mph', '40 mph', '50 mph'],
    correctIndices: [1],
    explanation:
      'A system of street lighting usually means a 30 mph limit unless signs show otherwise.',
    highwayCodeRefs: ['Rule 124'],
    difficulty: 1,
  },
  {
    id: 'rules-002',
    topicId: 'rules-of-the-road',
    question: 'What is the national speed limit for a car on a single carriageway road?',
    options: ['50 mph', '60 mph', '70 mph', '40 mph'],
    correctIndices: [1],
    explanation:
      'The national speed limit for cars on a single carriageway is 60 mph; on a dual carriageway it is 70 mph.',
    highwayCodeRefs: ['Rule 124'],
    difficulty: 1,
  },
  {
    id: 'rules-003',
    topicId: 'rules-of-the-road',
    question: 'You are at a yellow box junction. When may you enter it?',
    options: [
      'Whenever the lights are green',
      'Only when your exit road is clear (or, turning right, you are only held up by oncoming traffic)',
      'Whenever you wish',
      'Only when turning left',
    ],
    correctIndices: [1],
    explanation:
      'Do not enter a box junction unless your exit is clear. The one exception is when turning right and you are stopped only by oncoming traffic or other right-turners.',
    highwayCodeRefs: ['Rule 174'],
    difficulty: 2,
  },
  {
    id: 'rules-004',
    topicId: 'rules-of-the-road',
    question: 'You want to turn right at a crossroads. Where should you position your car?',
    options: [
      'To the left of your lane',
      'Just left of the centre of the road, giving way to oncoming traffic',
      'In the middle of the junction',
      'On the pavement',
    ],
    correctIndices: [1],
    explanation:
      'Position close to the centre line, signal right and give way to oncoming traffic before turning across the road.',
    highwayCodeRefs: ['Rule 179'],
    difficulty: 1,
  },
  {
    id: 'rules-005',
    topicId: 'rules-of-the-road',
    question: 'You see double white lines along the centre of the road with the line nearest you solid. What does this mean?',
    options: [
      'You may overtake freely',
      'You must not cross or straddle the lines except in limited circumstances',
      'It is a bus lane',
      'You may park there',
    ],
    correctIndices: [1],
    explanation:
      'When the line nearest you is solid, you must not cross or straddle it unless it is safe and you need to enter premises or a side road, or pass a stationary obstruction.',
    highwayCodeRefs: ['Rule 129'],
    difficulty: 2,
  },
  {
    id: 'rules-006',
    topicId: 'rules-of-the-road',
    question: 'How close to a junction may you normally park?',
    options: [
      'Right up to the corner',
      'Not within 10 metres (32 feet), unless in an authorised space',
      'Anywhere as long as it is daytime',
      'Within 2 metres is fine',
    ],
    correctIndices: [1],
    explanation:
      'Do not park within 10 metres of a junction (except in an authorised parking space). Parking near junctions blocks visibility for other road users.',
    highwayCodeRefs: ['Rule 243'],
    difficulty: 2,
  },
  {
    id: 'rules-007',
    topicId: 'rules-of-the-road',
    question: 'You are approaching an unmarked crossroads. Who has priority?',
    options: [
      'Traffic from the right',
      'Traffic from the left',
      'No one has priority — proceed with great care',
      'The larger vehicle',
    ],
    correctIndices: [2],
    explanation:
      'At an unmarked crossroads no one has automatic priority. Slow down, look carefully and be ready to give way to avoid a collision.',
    highwayCodeRefs: ['Rule 146'],
    difficulty: 2,
  },
  {
    id: 'rules-008',
    topicId: 'rules-of-the-road',
    question: 'You see double yellow lines along the edge of the road. What do they mean?',
    options: [
      'No waiting at any time',
      'No waiting during the times shown on nearby signs',
      'Loading only',
      'Free parking',
    ],
    correctIndices: [0],
    explanation:
      'Double yellow lines mean no waiting at any time. Single yellow lines mean no waiting during the times shown on signs.',
    highwayCodeRefs: ['Rule 238'],
    difficulty: 1,
  },
  {
    id: 'rules-009',
    topicId: 'rules-of-the-road',
    question: 'You are in a one-way street and want to turn right. Where should you position your vehicle?',
    options: [
      'In the left-hand lane',
      'In the right-hand lane',
      'In the centre of the road',
      'It does not matter',
    ],
    correctIndices: [1],
    explanation:
      'In a one-way street, move into the right-hand lane in good time when you intend to turn right.',
    highwayCodeRefs: ['Rule 143'],
    difficulty: 1,
  },
  {
    id: 'rules-010',
    topicId: 'rules-of-the-road',
    question: 'A bus lane on your route shows times of operation on a sign. When may you drive in it in a car?',
    options: [
      'Never',
      'Only outside the hours shown, unless the sign says otherwise',
      'At any time',
      'Only at night',
    ],
    correctIndices: [1],
    explanation:
      'You may use a bus lane outside its hours of operation (shown on the sign). During those hours, only buses and other permitted users may use it.',
    highwayCodeRefs: ['Rule 141'],
    difficulty: 2,
  },
  {
    id: 'rules-011',
    topicId: 'rules-of-the-road',
    question: 'When may you stop or park on a clearway (round red cross sign)?',
    options: [
      'Whenever you need to',
      'You must not stop at all on the main carriageway',
      'Only to drop off passengers',
      'Only at weekends',
    ],
    correctIndices: [1],
    explanation:
      'On a clearway you must not stop on the main carriageway at any time, even to pick up or set down passengers.',
    highwayCodeRefs: ['Rule 240'],
    difficulty: 2,
  },
  {
    id: 'rules-012',
    topicId: 'rules-of-the-road',
    question: 'You want to make a U-turn. What should you do first?',
    options: [
      'Turn quickly without looking',
      'Make sure the road is clear, there are no signs prohibiting it, and you can see well in both directions',
      'Signal left and turn',
      'Reverse around the corner instead',
    ],
    correctIndices: [1],
    explanation:
      'Only make a U-turn where it is legal and safe — never where a sign forbids it or where your view is restricted. Check carefully for all road users first.',
    highwayCodeRefs: ['Rule 188'],
    difficulty: 1,
  },
];
