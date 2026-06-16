import type { Question } from '../../lib/types';

export const safetyAndYourVehicleQuestions: Question[] = [
  {
    id: 'safev-001',
    topicId: 'safety-and-your-vehicle',
    question: 'What is the minimum legal tread depth for car tyres?',
    options: [
      '1.0 mm across the whole tyre',
      '1.6 mm across the central three-quarters and around the whole circumference',
      '2.0 mm in the centre only',
      '3.0 mm across the whole tyre',
    ],
    correctIndices: [1],
    explanation:
      'Car tyres must have at least 1.6 mm of tread across the central three-quarters of the breadth and around the entire circumference.',
    highwayCodeRefs: ['Rule 89 (Annex 6)'],
    difficulty: 2,
  },
  {
    id: 'safev-002',
    topicId: 'safety-and-your-vehicle',
    question: 'How do under-inflated tyres affect your car?',
    options: [
      'They improve fuel economy',
      'They have no effect',
      'They can affect steering, increase fuel use and wear unevenly',
      'They make the brakes work better',
    ],
    correctIndices: [2],
    explanation:
      'Incorrect tyre pressures affect grip, steering and braking, increase fuel consumption and cause uneven, faster tyre wear.',
    difficulty: 2,
  },
  {
    id: 'safev-003',
    topicId: 'safety-and-your-vehicle',
    question: 'What is the main purpose of a catalytic converter?',
    options: [
      'To increase engine power',
      'To reduce harmful exhaust emissions',
      'To make the engine quieter',
      'To improve the brakes',
    ],
    correctIndices: [1],
    explanation:
      'A catalytic converter reduces the toxic gases and pollutants in the exhaust, lowering the vehicle’s environmental impact.',
    difficulty: 1,
  },
  {
    id: 'safev-004',
    topicId: 'safety-and-your-vehicle',
    question: 'Which of these would help reduce your fuel consumption?',
    options: [
      'Harsh acceleration and late braking',
      'Carrying unnecessary heavy loads',
      'Smooth driving and correct tyre pressures',
      'Driving with the choke fully out',
    ],
    correctIndices: [2],
    explanation:
      'Gentle acceleration, reading the road ahead, removing unnecessary weight and keeping tyres correctly inflated all reduce fuel use and emissions.',
    difficulty: 1,
  },
  {
    id: 'safev-005',
    topicId: 'safety-and-your-vehicle',
    question: 'You are leaving your car parked and unattended. What must you do?',
    options: [
      'Leave the engine running to keep it warm',
      'Switch off the engine, remove the key and lock the car',
      'Leave a window open for ventilation',
      'Leave the keys in the ignition for convenience',
    ],
    correctIndices: [1],
    explanation:
      'You must switch off the engine, remove the key and secure the vehicle. Never leave an unattended car with the engine running.',
    highwayCodeRefs: ['Rule 239'],
    difficulty: 1,
  },
  {
    id: 'safev-006',
    topicId: 'safety-and-your-vehicle',
    question: 'How can you help to keep your parked car secure?',
    options: [
      'Leave valuables on the seat',
      'Lock it, remove valuables and park in a well-lit area',
      'Leave the doors unlocked for a quick getaway',
      'Leave the registration document inside',
    ],
    correctIndices: [1],
    explanation:
      'Lock the car, take the keys, remove or hide valuables, use any security devices and park in a busy, well-lit place where possible.',
    highwayCodeRefs: ['Annex 4'],
    difficulty: 1,
  },
  {
    id: 'safev-007',
    topicId: 'safety-and-your-vehicle',
    question: 'When parking on a two-way road at night, where the speed limit is over 30 mph, what must you do?',
    options: [
      'Park facing any direction without lights',
      'Leave your sidelights (parking lights) switched on',
      'Leave your headlights on full beam',
      'Park on the right-hand side only',
    ],
    correctIndices: [1],
    explanation:
      'On roads with a speed limit above 30 mph you must leave parking lights on at night. Cars may park without lights on a road limited to 30 mph if they meet certain conditions.',
    highwayCodeRefs: ['Rule 249'],
    difficulty: 3,
  },
  {
    id: 'safev-008',
    topicId: 'safety-and-your-vehicle',
    question: 'What is the benefit of an anti-lock braking system (ABS)?',
    options: [
      'It lets you brake much later in all conditions',
      'It helps you keep steering control when braking hard',
      'It removes the need to look ahead',
      'It shortens stopping distances on ice',
    ],
    correctIndices: [1],
    explanation:
      'ABS stops the wheels locking under heavy braking, so you can continue to steer. It does not necessarily shorten stopping distances, especially on loose or icy surfaces.',
    highwayCodeRefs: ['Rule 120'],
    difficulty: 2,
  },
  {
    id: 'safev-009',
    topicId: 'safety-and-your-vehicle',
    question: 'How can you reduce the environmental harm caused by your vehicle?',
    options: [
      'Leave the engine idling while parked',
      'Walk, cycle or use public transport for short journeys',
      'Always drive at maximum speed',
      'Keep the tyres under-inflated',
    ],
    correctIndices: [1],
    explanation:
      'Reduce harm by combining trips, using other transport for short journeys, driving smoothly, and avoiding leaving the engine running while stationary.',
    difficulty: 1,
  },
  {
    id: 'safev-010',
    topicId: 'safety-and-your-vehicle',
    question: 'A red warning light for the engine temperature comes on while you are driving. What should you do?',
    options: [
      'Continue at the same speed',
      'Stop as soon as it is safe and investigate — the engine may be overheating',
      'Switch on the heater and carry on',
      'Ignore it; it will go off',
    ],
    correctIndices: [1],
    explanation:
      'A red temperature warning means the engine may be overheating. Stop safely, switch off and let it cool before checking the coolant — continuing could cause serious damage.',
    difficulty: 2,
  },
  {
    id: 'safev-011',
    topicId: 'safety-and-your-vehicle',
    question: 'When should you check your engine oil level?',
    options: [
      'While the engine is running fast',
      'With the car on a slope',
      'When the engine is cold and the car is on level ground',
      'Only at an MOT',
    ],
    correctIndices: [2],
    explanation:
      'Check oil with the engine off and the car on level ground so the dipstick gives an accurate reading. Correct oil level protects the engine.',
    difficulty: 1,
  },
];
