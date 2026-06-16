import type { Question } from '../../lib/types';

export const alertnessQuestions: Question[] = [
  {
    id: 'alert-001',
    topicId: 'alertness',
    question: 'Before moving off from the side of the road, what should you do?',
    options: [
      'Sound your horn to warn others',
      'Check your mirrors and look round for a blind-spot check',
      'Rev the engine to build up speed',
      'Flash your headlights at approaching traffic',
    ],
    correctIndices: [1],
    explanation:
      'Use the Mirror–Signal–Manoeuvre routine. Mirrors alone do not cover the blind spots, so look round before you pull out.',
    highwayCodeRefs: ['Rule 159'],
    difficulty: 1,
  },
  {
    id: 'alert-002',
    topicId: 'alertness',
    question: 'Why is using a hands-free phone while driving still a risk?',
    options: [
      'It uses the car battery',
      'It reduces your concentration on the road',
      'It is only a risk in towns',
      'It has no effect on your driving',
    ],
    correctIndices: [1],
    explanation:
      'Any phone conversation divides your attention. Even hands-free calls slow your reactions and reduce awareness of hazards.',
    highwayCodeRefs: ['Rule 149'],
    difficulty: 1,
  },
  {
    id: 'alert-003',
    topicId: 'alertness',
    question: 'You start to feel tired while driving on a long motorway journey. What should you do?',
    options: [
      'Open a window and carry on to your destination',
      'Turn the radio up loud',
      'Stop at a safe place, such as the services, and rest',
      'Speed up to finish the journey sooner',
    ],
    correctIndices: [2],
    explanation:
      'The only safe cure for tiredness is to stop and rest. Plan breaks of at least 15 minutes every two hours on a long journey.',
    highwayCodeRefs: ['Rule 91'],
    difficulty: 1,
  },
  {
    id: 'alert-004',
    topicId: 'alertness',
    question: 'When may you use a hand-held mobile phone while driving?',
    options: [
      'When you are stuck in slow-moving traffic',
      'When you are using the loudspeaker',
      'Never while driving — only to call 999 or 112 in a genuine emergency when it is unsafe to stop',
      'At any time as long as you are careful',
    ],
    correctIndices: [2],
    explanation:
      'It is illegal to hold and use a phone while driving. The only exception is calling the emergency services when it is genuinely unsafe or impractical to stop.',
    highwayCodeRefs: ['Rule 149'],
    difficulty: 2,
  },
  {
    id: 'alert-005',
    topicId: 'alertness',
    question: 'You are about to turn right. Just before turning, you should take a final check for what?',
    options: [
      'Pedestrians on the pavement behind you',
      'Cyclists or motorcyclists who may be passing on your right',
      'The fuel gauge',
      'Vehicles parked further down the road',
    ],
    correctIndices: [1],
    explanation:
      'A final glance over your right shoulder picks up cyclists and motorcyclists that may not show clearly in your mirrors before you start the turn.',
    highwayCodeRefs: ['Rule 180'],
    difficulty: 2,
  },
  {
    id: 'alert-006',
    topicId: 'alertness',
    question: 'In which order should you carry out the routine when approaching a hazard?',
    options: [
      'Manoeuvre, Signal, Mirror',
      'Signal, Mirror, Manoeuvre',
      'Mirror, Signal, Manoeuvre',
      'Mirror, Manoeuvre, Signal',
    ],
    correctIndices: [2],
    explanation:
      'Mirror–Signal–Manoeuvre (MSM): check what is around you, tell others your intention, then carry out the manoeuvre.',
    highwayCodeRefs: ['Rule 159'],
    difficulty: 1,
  },
  {
    id: 'alert-007',
    topicId: 'alertness',
    question: 'What is meant by your vehicle’s "blind spot"?',
    options: [
      'The area directly in front of the bonnet',
      'An area around the vehicle that you cannot see in your mirrors',
      'A scratch on the windscreen',
      'The area covered by your headlights at night',
    ],
    correctIndices: [1],
    explanation:
      'Blind spots are areas not covered by your mirrors. You must physically turn your head to check them before changing direction.',
    highwayCodeRefs: ['Rule 159', 'Rule 161'],
    difficulty: 1,
  },
  {
    id: 'alert-008',
    topicId: 'alertness',
    question: 'You want to turn left into a side road, but the view is blocked by a parked lorry. What should you do?',
    options: [
      'Accelerate quickly past the lorry',
      'Edge forward slowly until you can see clearly before turning',
      'Sound your horn and turn',
      'Wave pedestrians across',
    ],
    correctIndices: [1],
    explanation:
      'Where your view is restricted, creep forward until you can see that it is safe. Never commit to a manoeuvre while your view is blocked.',
    highwayCodeRefs: ['Rule 146'],
    difficulty: 2,
  },
  {
    id: 'alert-009',
    topicId: 'alertness',
    question: 'How can loud music in your car affect your driving?',
    options: [
      'It improves your concentration',
      'It can mask warning sounds such as sirens',
      'It has no effect at all',
      'It makes the engine run more smoothly',
    ],
    correctIndices: [1],
    explanation:
      'Very loud music can drown out important sounds like emergency sirens or a train at a level crossing, and is a distraction.',
    difficulty: 1,
  },
  {
    id: 'alert-010',
    topicId: 'alertness',
    question: 'You are following a large vehicle. Why should you stay well back?',
    options: [
      'To save fuel',
      'So you can see further along the road ahead',
      'To let other drivers cut in',
      'Because it is the law to stay 100 metres back',
    ],
    correctIndices: [1],
    explanation:
      'Keeping well back from a large vehicle gives you a better view of the road ahead and helps the driver see you in their mirrors.',
    highwayCodeRefs: ['Rule 164', 'Rule 222'],
    difficulty: 1,
  },
  {
    id: 'alert-011',
    topicId: 'alertness',
    question: 'You are dazzled at night by the headlights of an oncoming vehicle. What should you do?',
    options: [
      'Flash your headlights back',
      'Slow down or stop, and look towards the left-hand side of the road',
      'Close your eyes briefly',
      'Switch on your main beam',
    ],
    correctIndices: [1],
    explanation:
      'Slow down and, if necessary, stop. Looking towards the nearside (left) kerb keeps you on course without staring into the glare.',
    highwayCodeRefs: ['Rule 115'],
    difficulty: 2,
  },
];
