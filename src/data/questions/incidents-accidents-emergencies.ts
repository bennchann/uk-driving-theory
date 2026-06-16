import type { Question } from '../../lib/types';

export const incidentsAccidentsEmergenciesQuestions: Question[] = [
  {
    id: 'inc-001',
    topicId: 'incidents-accidents-emergencies',
    question: 'You are first to arrive at a crash. What is one of the first things you should do?',
    options: [
      'Move all casualties immediately',
      'Warn other traffic and make the scene safe, e.g. switch off engines and stop anyone smoking',
      'Take photographs for insurance',
      'Offer casualties a cigarette to calm them',
    ],
    correctIndices: [1],
    explanation:
      'Make the area safe first: warn other traffic, switch off engines, stop anyone smoking and call the emergency services. Do not put yourself in danger.',
    highwayCodeRefs: ['Rule 283'],
    difficulty: 2,
  },
  {
    id: 'inc-002',
    topicId: 'incidents-accidents-emergencies',
    question: 'An unconscious casualty is not breathing normally. What should you do?',
    options: [
      'Give them a drink',
      'Open the airway and begin CPR (chest compressions and rescue breaths)',
      'Put them in the recovery position and leave',
      'Slap their face',
    ],
    correctIndices: [1],
    explanation:
      'If a casualty is not breathing, open the airway and start CPR. Modern guidance is about 30 chest compressions to 2 rescue breaths until help arrives.',
    highwayCodeRefs: ['Rule 283'],
    difficulty: 2,
  },
  {
    id: 'inc-003',
    topicId: 'incidents-accidents-emergencies',
    question: 'A casualty has a wound that is bleeding heavily. What should you do?',
    options: [
      'Give them painkillers',
      'Apply firm pressure to the wound, using a clean pad if available',
      'Wash the wound with petrol',
      'Wait for it to stop on its own',
    ],
    correctIndices: [1],
    explanation:
      'Control heavy bleeding by applying firm, direct pressure over the wound (avoiding any embedded object) and, if possible, raising the limb.',
    highwayCodeRefs: ['Rule 283'],
    difficulty: 2,
  },
  {
    id: 'inc-004',
    topicId: 'incidents-accidents-emergencies',
    question: 'A casualty has a burn. How should you treat it?',
    options: [
      'Apply butter or cream',
      'Cool it with clean, cool water for at least 10 minutes',
      'Burst any blisters',
      'Remove clothing stuck to the burn',
    ],
    correctIndices: [1],
    explanation:
      'Cool a burn with plenty of clean, cool water for at least 10 minutes. Do not remove anything sticking to it or burst blisters.',
    highwayCodeRefs: ['Rule 283'],
    difficulty: 2,
  },
  {
    id: 'inc-005',
    topicId: 'incidents-accidents-emergencies',
    question: 'A motorcyclist has been knocked off and is lying in the road. When should you remove their helmet?',
    options: [
      'Immediately, to make them comfortable',
      'Only if it is essential to keep their airway open or maintain breathing',
      'Always, to check for injuries',
      'Never, under any circumstances',
    ],
    correctIndices: [1],
    explanation:
      'Leave a motorcyclist’s helmet on unless removing it is essential to keep the airway clear or to give CPR, as moving the head could worsen a neck injury.',
    highwayCodeRefs: ['Rule 283'],
    difficulty: 2,
  },
  {
    id: 'inc-006',
    topicId: 'incidents-accidents-emergencies',
    question: 'A casualty appears to be in shock. What should you do?',
    options: [
      'Give them food and drink',
      'Reassure them, keep them warm and comfortable, and do not give them anything to eat or drink',
      'Make them walk around',
      'Leave them alone',
    ],
    correctIndices: [1],
    explanation:
      'Reassure a casualty in shock, keep them warm and as comfortable as possible, and do not give them anything to eat or drink. Get medical help.',
    highwayCodeRefs: ['Rule 283'],
    difficulty: 1,
  },
  {
    id: 'inc-007',
    topicId: 'incidents-accidents-emergencies',
    question: 'Your vehicle breaks down on an ordinary road (not a motorway). You have a warning triangle. Where should you place it?',
    options: [
      'Right next to the car',
      'At least 45 metres behind the vehicle, on the same side of the road',
      'On the roof of the car',
      'In the road ahead of the car',
    ],
    correctIndices: [1],
    explanation:
      'Place a warning triangle at least 45 metres behind your vehicle on the same side of the road. Never use one on a motorway, where it is too dangerous.',
    highwayCodeRefs: ['Rule 274'],
    difficulty: 2,
  },
  {
    id: 'inc-008',
    topicId: 'incidents-accidents-emergencies',
    question: 'You arrive at a crash involving a tanker showing hazard warning plates. What should you do?',
    options: [
      'Approach and read the plate up close',
      'Keep clear, note the hazard information from a safe distance and give it to the emergency services',
      'Try to move the tanker',
      'Light a flare to warn traffic',
    ],
    correctIndices: [1],
    explanation:
      'Hazard plates show what dangerous goods a tanker carries. Stay well clear, note the details from a safe distance and pass them to the emergency services.',
    highwayCodeRefs: ['Rule 284'],
    difficulty: 2,
  },
  {
    id: 'inc-009',
    topicId: 'incidents-accidents-emergencies',
    question: 'You have a front-tyre blowout at speed. What should you do?',
    options: [
      'Brake hard immediately',
      'Hold the steering wheel firmly, ease off the accelerator and slow gradually',
      'Steer sharply onto the verge',
      'Pull the parking brake on hard',
    ],
    correctIndices: [1],
    explanation:
      'After a blowout, grip the wheel firmly to keep control, ease off the accelerator and let the car slow down before pulling over. Harsh braking could cause a skid.',
    difficulty: 3,
  },
  {
    id: 'inc-010',
    topicId: 'incidents-accidents-emergencies',
    question: 'You break down in a tunnel. What should you do?',
    options: [
      'Stay in the vehicle with the engine running',
      'Switch off the engine, leave the vehicle and call for help from an emergency point',
      'Reverse back out of the tunnel',
      'Open the bonnet and wait inside',
    ],
    correctIndices: [1],
    explanation:
      'In a tunnel, switch off the engine, put on hazard lights, and use an emergency point to call for help. If there is a fire, leave the vehicle and get to safety.',
    highwayCodeRefs: ['Rule 126', 'Rule 285'],
    difficulty: 2,
  },
  {
    id: 'inc-011',
    topicId: 'incidents-accidents-emergencies',
    question: 'When checking a casualty, what does the "A" stand for in the first-aid sequence DR ABC?',
    options: ['Ambulance', 'Airway', 'Assess', 'Alert'],
    correctIndices: [1],
    explanation:
      'DR ABC = Danger, Response, Airway, Breathing, Compressions (or Circulation). Keeping the airway open is essential before checking breathing.',
    highwayCodeRefs: ['Rule 283'],
    difficulty: 1,
  },
];
