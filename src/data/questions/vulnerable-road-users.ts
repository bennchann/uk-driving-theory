import type { Question } from '../../lib/types';

export const vulnerableRoadUsersQuestions: Question[] = [
  {
    id: 'vuln-001',
    topicId: 'vulnerable-road-users',
    question: 'How should you pass a horse and rider on the road?',
    options: [
      'Sound your horn as you approach',
      'Pass slowly and give them plenty of room',
      'Rev your engine to pass quickly',
      'Drive close behind to encourage them to speed up',
    ],
    correctIndices: [1],
    explanation:
      'Horses can be easily frightened. Pass wide and slow (at least 2 metres at no more than 10–15 mph), and be patient.',
    highwayCodeRefs: ['Rule 215'],
    difficulty: 1,
  },
  {
    id: 'vuln-002',
    topicId: 'vulnerable-road-users',
    question: 'When overtaking a cyclist at up to 30 mph, how much room should you give?',
    options: [
      'At least 0.5 metres',
      'At least 1.0 metre',
      'At least 1.5 metres',
      'As little as possible to keep moving',
    ],
    correctIndices: [2],
    explanation:
      'Give cyclists at least 1.5 metres when overtaking at speeds up to 30 mph, and more at higher speeds. Treat them as you would another car.',
    highwayCodeRefs: ['Rule 163'],
    difficulty: 2,
  },
  {
    id: 'vuln-003',
    topicId: 'vulnerable-road-users',
    question: 'You see an ice-cream van stopped on the opposite side of the road with children around it. What should you do?',
    options: [
      'Speed up to pass before any child crosses',
      'Slow down and be prepared to stop — children may run into the road',
      'Sound your horn and keep going',
      'Flash your lights at the children',
    ],
    correctIndices: [1],
    explanation:
      'Children are unpredictable and may dash across to or from an ice-cream van. Slow right down and be ready to stop.',
    highwayCodeRefs: ['Rule 206'],
    difficulty: 1,
  },
  {
    id: 'vuln-004',
    topicId: 'vulnerable-road-users',
    question: 'A pedestrian is crossing slowly at a junction into which you want to turn. What should you do?',
    options: [
      'Rev your engine to hurry them',
      'Give way and let them finish crossing',
      'Drive around them',
      'Sound your horn',
    ],
    correctIndices: [1],
    explanation:
      'Pedestrians crossing at a junction have priority — you must give way. Be especially patient with older or disabled people who may cross slowly.',
    highwayCodeRefs: ['Rule 170', 'Rule 8'],
    difficulty: 1,
  },
  {
    id: 'vuln-005',
    topicId: 'vulnerable-road-users',
    question: 'Why are motorcyclists particularly at risk at junctions?',
    options: [
      'They always ride too fast',
      'They are smaller and can be hard to see, so drivers may not notice them',
      'They cannot brake well',
      'They are not allowed at junctions',
    ],
    correctIndices: [1],
    explanation:
      'A motorcycle’s narrow profile makes it easy to miss. Always take a second look for bikes before pulling out at a junction.',
    highwayCodeRefs: ['Rule 211'],
    difficulty: 1,
  },
  {
    id: 'vuln-006',
    topicId: 'vulnerable-road-users',
    question: 'At a toucan crossing, who is permitted to cross?',
    options: [
      'Only pedestrians',
      'Only cyclists',
      'Pedestrians and cyclists together',
      'Horse riders only',
    ],
    correctIndices: [2],
    explanation:
      'A toucan crossing lets pedestrians and cyclists cross at the same time — cyclists may ride across.',
    highwayCodeRefs: ['Rule 199'],
    difficulty: 2,
  },
  {
    id: 'vuln-007',
    topicId: 'vulnerable-road-users',
    question: 'A pedestrian is carrying a white stick with a red band around it. What does this tell you?',
    options: [
      'They are a traffic warden',
      'They are both deaf and blind',
      'They are a cyclist',
      'They are lost',
    ],
    correctIndices: [1],
    explanation:
      'A white stick with red reflective bands shows the person is deaf as well as blind. Take extra care, as they may not hear your vehicle.',
    highwayCodeRefs: ['Rule 207'],
    difficulty: 2,
  },
  {
    id: 'vuln-008',
    topicId: 'vulnerable-road-users',
    question: 'You want to reverse into a side road but you cannot see if any children are behind your car. What should you do?',
    options: [
      'Reverse quickly to get it over with',
      'Get out and check, or wait until you are sure it is safe before reversing',
      'Sound your horn and reverse',
      'Ask a passenger to lean out and shout',
    ],
    correctIndices: [1],
    explanation:
      'Never reverse if you are unsure what is behind. Small children can be hidden by the car — check before you start and stop if in doubt.',
    highwayCodeRefs: ['Rule 202'],
    difficulty: 1,
  },
  {
    id: 'vuln-009',
    topicId: 'vulnerable-road-users',
    question: 'On a country road with no pavement, where should pedestrians walk, and how should you treat them?',
    options: [
      'On the left; overtake at speed',
      'On the right to face oncoming traffic; pass them slowly with plenty of room',
      'In the middle of the road',
      'They are not allowed on country roads',
    ],
    correctIndices: [1],
    explanation:
      'Pedestrians should walk on the right to face oncoming traffic. Where there is no pavement, slow down and give walkers room.',
    highwayCodeRefs: ['Rule 2', 'Rule 154'],
    difficulty: 2,
  },
  {
    id: 'vuln-010',
    topicId: 'vulnerable-road-users',
    question: 'A bus ahead has stopped and people are getting off. What is the main risk?',
    options: [
      'The bus may reverse',
      'Passengers may step out and cross the road in front of or behind the bus',
      'The bus will block the road for hours',
      'There is no risk once it has stopped',
    ],
    correctIndices: [1],
    explanation:
      'People often cross immediately after getting off a bus, where you cannot see them. Slow down and be prepared to stop.',
    highwayCodeRefs: ['Rule 206'],
    difficulty: 1,
  },
  {
    id: 'vuln-011',
    topicId: 'vulnerable-road-users',
    question: 'Someone is waiting to cross at a zebra crossing. What should you do?',
    options: [
      'Carry on, as they have not stepped out yet',
      'Slow down and prepare to stop to let them cross',
      'Wave them across and then look',
      'Sound your horn to hurry them',
    ],
    correctIndices: [1],
    explanation:
      'Look out for people waiting at a zebra crossing and be ready to stop. Do not wave or beckon, as another vehicle may not have seen them.',
    highwayCodeRefs: ['Rule 195'],
    difficulty: 1,
  },
];
