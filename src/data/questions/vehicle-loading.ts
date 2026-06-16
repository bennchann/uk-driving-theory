import type { Question } from '../../lib/types';

export const vehicleLoadingQuestions: Question[] = [
  {
    id: 'load-001',
    topicId: 'vehicle-loading',
    question: 'Who is responsible for making sure a vehicle is not overloaded and its load is secure?',
    options: [
      'The passengers',
      'The driver',
      'The vehicle manufacturer',
      'The person who sold the goods',
    ],
    correctIndices: [1],
    explanation:
      'The driver is legally responsible for the vehicle not being overloaded and for any load being safely secured.',
    highwayCodeRefs: ['Rule 98'],
    difficulty: 1,
  },
  {
    id: 'load-002',
    topicId: 'vehicle-loading',
    question: 'How can overloading a vehicle affect it?',
    options: [
      'It improves grip',
      'It can affect the handling, steering and braking, and is illegal',
      'It makes no difference',
      'It reduces tyre wear',
    ],
    correctIndices: [1],
    explanation:
      'Carrying too much weight makes the vehicle harder to steer, slower to stop and more likely to be unstable. It is also against the law.',
    highwayCodeRefs: ['Rule 98'],
    difficulty: 1,
  },
  {
    id: 'load-003',
    topicId: 'vehicle-loading',
    question: 'You are carrying a young child in the car. What must you use?',
    options: [
      'An adult seat belt is enough',
      'A correct child restraint for the child’s height/weight',
      'No restraint for short journeys',
      'A cushion to raise them up',
    ],
    correctIndices: [1],
    explanation:
      'Children must use the correct child car seat or restraint for their height or weight until they are 12 years old or 135 cm tall.',
    highwayCodeRefs: ['Rule 99', 'Rule 100'],
    difficulty: 1,
  },
  {
    id: 'load-004',
    topicId: 'vehicle-loading',
    question: 'A rear-facing baby seat must NOT be fitted where?',
    options: [
      'In the back seat',
      'In a seat protected by an active frontal airbag',
      'Behind the driver',
      'In any car made after 2010',
    ],
    correctIndices: [1],
    explanation:
      'Never fit a rear-facing baby seat in a seat that has an active frontal airbag. If the airbag inflates, it could seriously injure the child.',
    highwayCodeRefs: ['Rule 101'],
    difficulty: 2,
  },
  {
    id: 'load-005',
    topicId: 'vehicle-loading',
    question: 'How does carrying a heavy roof-rack load affect your car?',
    options: [
      'It lowers fuel consumption',
      'It increases fuel use and can affect handling and stability',
      'It improves cornering',
      'It has no effect at motorway speeds',
    ],
    correctIndices: [1],
    explanation:
      'A roof load raises the centre of gravity, affecting stability and handling, and increases wind resistance and fuel consumption. Secure it and keep within limits.',
    highwayCodeRefs: ['Rule 98'],
    difficulty: 1,
  },
  {
    id: 'load-006',
    topicId: 'vehicle-loading',
    question: 'You are towing a trailer that starts to "snake" (swing from side to side). What should you do?',
    options: [
      'Brake hard immediately',
      'Accelerate to straighten it',
      'Ease off the accelerator gently and reduce speed gradually',
      'Steer sharply against the movement',
    ],
    correctIndices: [2],
    explanation:
      'If a trailer snakes, ease off the accelerator and slow down gradually to let it settle. Harsh braking or steering can make it worse.',
    highwayCodeRefs: ['Rule 160'],
    difficulty: 3,
  },
  {
    id: 'load-007',
    topicId: 'vehicle-loading',
    question: 'When towing a wide caravan or trailer, what should you fit to see behind properly?',
    options: [
      'Nothing extra is needed',
      'Suitable towing mirrors (extension mirrors)',
      'An extra rear-view camera only',
      'A second windscreen',
    ],
    correctIndices: [1],
    explanation:
      'Fit suitable towing mirrors so you can see clearly along both sides of the trailer or caravan. Remove them again when you are not towing.',
    highwayCodeRefs: ['Rule 160'],
    difficulty: 1,
  },
  {
    id: 'load-008',
    topicId: 'vehicle-loading',
    question: 'How should a load be positioned in or on a vehicle?',
    options: [
      'All to one side',
      'Spread evenly and securely fastened so it cannot move',
      'Loosely, so it can settle',
      'As high as possible',
    ],
    correctIndices: [1],
    explanation:
      'Distribute weight evenly and secure the load so it cannot move, shift the balance of the vehicle or fall off.',
    highwayCodeRefs: ['Rule 98'],
    difficulty: 1,
  },
  {
    id: 'load-009',
    topicId: 'vehicle-loading',
    question: 'You are carrying a dog in the car. What should you do?',
    options: [
      'Let it sit on your lap',
      'Make sure it is suitably restrained so it cannot distract you',
      'Let it move around freely',
      'Put it in the front passenger seat unrestrained',
    ],
    correctIndices: [1],
    explanation:
      'Animals must be suitably restrained (for example with a harness, guard or cage) so they cannot distract you or injure you in a crash.',
    highwayCodeRefs: ['Rule 57'],
    difficulty: 1,
  },
  {
    id: 'load-010',
    topicId: 'vehicle-loading',
    question: 'What is the maximum load your vehicle may carry?',
    options: [
      'As much as will fit inside',
      'Up to the manufacturer’s plated maximum weights',
      'There is no limit for cars',
      'Double the kerb weight',
    ],
    correctIndices: [1],
    explanation:
      'Never exceed the maximum weights shown on the vehicle’s plate (and the axle limits). Overloading is illegal and dangerous.',
    highwayCodeRefs: ['Rule 98'],
    difficulty: 2,
  },
];
