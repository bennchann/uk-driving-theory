import type { Question } from '../../lib/types';

export const vehicleHandlingQuestions: Question[] = [
  {
    id: 'handle-001',
    topicId: 'vehicle-handling',
    question: 'In fog, when may you use your rear fog lights?',
    options: [
      'At all times in winter',
      'Only when visibility is seriously reduced, generally below 100 metres',
      'Whenever it is dark',
      'Only on motorways',
    ],
    correctIndices: [1],
    explanation:
      'Use fog lights only when visibility falls below about 100 metres, and switch them off when it improves so you do not dazzle others or hide your brake lights.',
    highwayCodeRefs: ['Rule 226', 'Rule 236'],
    difficulty: 2,
  },
  {
    id: 'handle-002',
    topicId: 'vehicle-handling',
    question: 'You are driving in heavy rain with a lot of spray. What lights should you use?',
    options: [
      'Main beam headlights',
      'Dipped headlights',
      'Hazard warning lights while moving',
      'No lights, to save the battery',
    ],
    correctIndices: [1],
    explanation:
      'Use dipped headlights when daytime visibility is seriously reduced by rain or spray so others can see you. Main beam reflects off the rain and dazzles.',
    highwayCodeRefs: ['Rule 226'],
    difficulty: 1,
  },
  {
    id: 'handle-003',
    topicId: 'vehicle-handling',
    question: 'What usually causes a vehicle to skid?',
    options: [
      'The weather alone',
      'The driver braking, steering or accelerating too harshly for the conditions',
      'Driving too slowly',
      'Keeping a large gap',
    ],
    correctIndices: [1],
    explanation:
      'Skids are nearly always caused by the driver asking too much of the tyres’ grip. Brake, steer and accelerate smoothly, especially in poor conditions.',
    highwayCodeRefs: ['Rule 119'],
    difficulty: 2,
  },
  {
    id: 'handle-004',
    topicId: 'vehicle-handling',
    question: 'At night on an unlit road, why should you not "overdrive" your headlights?',
    options: [
      'It wastes fuel',
      'You must be able to stop within the distance you can see to be clear',
      'It damages the bulbs',
      'It is only an issue in towns',
    ],
    correctIndices: [1],
    explanation:
      'Always be able to stop within the distance you can see ahead. If you drive faster than your lights allow you to see, you cannot stop safely for hazards.',
    highwayCodeRefs: ['Rule 125'],
    difficulty: 2,
  },
  {
    id: 'handle-005',
    topicId: 'vehicle-handling',
    question: 'You are driving over a road with speed humps (traffic calming). How should you drive?',
    options: [
      'Speed up between the humps',
      'Keep your speed low and steady through the whole section',
      'Brake hard at each hump',
      'Straddle the kerb to avoid them',
    ],
    correctIndices: [1],
    explanation:
      'Drive at a slow, even speed through a traffic-calmed area. Racing between humps defeats their purpose and endangers residents.',
    highwayCodeRefs: ['Rule 153'],
    difficulty: 1,
  },
  {
    id: 'handle-006',
    topicId: 'vehicle-handling',
    question: 'On a single-track road you meet an oncoming vehicle. There is a passing place on your right. What should you do?',
    options: [
      'Reverse a long way back',
      'Wait opposite the passing place to let the other vehicle pass',
      'Pull into the passing place on your right',
      'Drive into the verge',
    ],
    correctIndices: [1],
    explanation:
      'Pull into a passing place on your left, or wait opposite one on your right, to let oncoming traffic through. Do not park in passing places.',
    highwayCodeRefs: ['Rule 155'],
    difficulty: 2,
  },
  {
    id: 'handle-007',
    topicId: 'vehicle-handling',
    question: 'You are about to cross an exposed bridge in a strong crosswind. Which road users are most affected?',
    options: [
      'Heavy goods vehicles only',
      'High-sided vehicles, motorcyclists and cyclists',
      'Nobody, in a modern car',
      'Buses only',
    ],
    correctIndices: [1],
    explanation:
      'Crosswinds push high-sided vehicles, motorcyclists and cyclists off course. Allow them extra room and be ready for sudden movements.',
    highwayCodeRefs: ['Rule 232'],
    difficulty: 1,
  },
  {
    id: 'handle-008',
    topicId: 'vehicle-handling',
    question: 'Your car begins to skid. Generally, how should you correct a rear-wheel skid?',
    options: [
      'Brake hard and hold the wheel still',
      'Steer in the same direction the rear is sliding, easing off the accelerator',
      'Accelerate hard to pull out of it',
      'Pull on the parking brake',
    ],
    correctIndices: [1],
    explanation:
      'Ease off the accelerator and steer gently into the skid (the way the back is sliding). Avoid harsh braking, which can make it worse.',
    highwayCodeRefs: ['Rule 119'],
    difficulty: 3,
  },
  {
    id: 'handle-009',
    topicId: 'vehicle-handling',
    question: 'Why should you avoid coasting downhill with the clutch held down?',
    options: [
      'It improves braking',
      'You lose engine braking and have less control of the car',
      'It is good for the gearbox',
      'It saves the tyres',
    ],
    correctIndices: [1],
    explanation:
      'Coasting removes engine braking, so the car may pick up speed and you have less control. Stay in an appropriate gear when going downhill.',
    difficulty: 2,
  },
  {
    id: 'handle-010',
    topicId: 'vehicle-handling',
    question: 'When is it most important to use dipped headlights during the day?',
    options: [
      'On a bright sunny morning',
      'When visibility is poor, such as in heavy rain, fog or dull, gloomy conditions',
      'When parking',
      'Never during daytime',
    ],
    correctIndices: [1],
    explanation:
      'Switch on dipped headlights whenever daytime visibility is seriously reduced so other road users can see you clearly.',
    highwayCodeRefs: ['Rule 226'],
    difficulty: 1,
  },
];
