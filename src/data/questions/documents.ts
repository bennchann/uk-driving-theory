import type { Question } from '../../lib/types';

export const documentsQuestions: Question[] = [
  {
    id: 'docs-001',
    topicId: 'documents',
    question: 'What is the minimum insurance cover you must have by law to drive on public roads?',
    options: [
      'Fully comprehensive',
      'Third party',
      'Fire and theft only',
      'No insurance is required',
    ],
    correctIndices: [1],
    explanation:
      'The legal minimum is third-party insurance, which covers injury or damage you cause to others. Comprehensive cover also protects your own vehicle.',
    highwayCodeRefs: ['Annex 3'],
    difficulty: 1,
  },
  {
    id: 'docs-002',
    topicId: 'documents',
    question: 'When must a new car first have an MOT test?',
    options: [
      'After 1 year',
      'After 2 years',
      'After 3 years',
      'After 5 years',
    ],
    correctIndices: [2],
    explanation:
      'A new car must have its first MOT when it is three years old, and then every year after that.',
    highwayCodeRefs: ['Annex 3'],
    difficulty: 1,
  },
  {
    id: 'docs-003',
    topicId: 'documents',
    question: 'A police officer asks to see your documents but you do not have them with you. What can you do?',
    options: [
      'You will be arrested immediately',
      'Produce them at a police station, usually within 7 days',
      'Post them to the officer',
      'Nothing — you must always carry them',
    ],
    correctIndices: [1],
    explanation:
      'If you cannot produce your licence, insurance certificate or MOT at the roadside, you can normally take them to a police station within 7 days.',
    highwayCodeRefs: ['Annex 3'],
    difficulty: 1,
  },
  {
    id: 'docs-004',
    topicId: 'documents',
    question: 'A learner driver on a provisional licence must do which of the following?',
    options: [
      'Drive only at night',
      'Display L plates and be supervised by a qualified driver',
      'Drive on motorways alone to gain experience',
      'Carry a doctor’s note',
    ],
    correctIndices: [1],
    explanation:
      'Learners must display L plates (or D plates in Wales), be supervised by someone qualified, and may only use a motorway with an approved driving instructor in a dual-control car.',
    highwayCodeRefs: ['Annex 1'],
    difficulty: 1,
  },
  {
    id: 'docs-005',
    topicId: 'documents',
    question: 'To supervise a learner driver, a person must be at least what age and have held a full licence for how long?',
    options: [
      'Over 18 and held a licence for 1 year',
      'Over 21 and held a full licence for at least 3 years (for that category)',
      'Over 25 and held a licence for 5 years',
      'Any age with a full licence',
    ],
    correctIndices: [1],
    explanation:
      'A supervising driver must be at least 21 years old and have held a full licence for that category of vehicle for at least three years.',
    highwayCodeRefs: ['Annex 1'],
    difficulty: 2,
  },
  {
    id: 'docs-006',
    topicId: 'documents',
    question: 'How many penalty points within two years of passing your first driving test will cause your licence to be revoked?',
    options: ['3', '6', '9', '12'],
    correctIndices: [1],
    explanation:
      'Under the New Drivers Act, if you get 6 or more penalty points within two years of passing, your licence is revoked and you must reapply and retake both tests.',
    highwayCodeRefs: ['Annex 5'],
    difficulty: 2,
  },
  {
    id: 'docs-007',
    topicId: 'documents',
    question: 'What is the V5C (registration certificate / logbook) used for?',
    options: [
      'Proof of insurance',
      'Recording the registered keeper and vehicle details',
      'Proof you have passed your test',
      'A record of fuel purchases',
    ],
    correctIndices: [1],
    explanation:
      'The V5C records the registered keeper and the vehicle’s details. You must tell the DVLA when you buy, sell or change details of the vehicle.',
    highwayCodeRefs: ['Annex 3'],
    difficulty: 1,
  },
  {
    id: 'docs-008',
    topicId: 'documents',
    question: 'You make a modification to your car that affects its performance. What must you do?',
    options: [
      'Nothing',
      'Tell your insurance company',
      'Tell the police within 7 days',
      'Re-take your driving test',
    ],
    correctIndices: [1],
    explanation:
      'You must inform your insurer of modifications that could affect the risk, such as performance or appearance changes. Failing to do so can invalidate your cover.',
    difficulty: 2,
  },
  {
    id: 'docs-009',
    topicId: 'documents',
    question: 'You are keeping a vehicle off the road and will not tax or insure it. What must you do?',
    options: [
      'Nothing',
      'Make a SORN (Statutory Off Road Notification) to the DVLA',
      'Sell it within 7 days',
      'Tell your neighbours',
    ],
    correctIndices: [1],
    explanation:
      'If a vehicle is kept off the road and is untaxed, you must declare a SORN to the DVLA. Otherwise it must be taxed and insured.',
    difficulty: 2,
  },
  {
    id: 'docs-010',
    topicId: 'documents',
    question: 'What is the eyesight requirement to drive a car?',
    options: [
      'Read a number plate at 5 metres',
      'Read a new-style number plate at 20 metres (with glasses or lenses if needed)',
      'Read a number plate at 50 metres',
      'No requirement',
    ],
    correctIndices: [1],
    explanation:
      'You must be able to read a current-style number plate from 20 metres, wearing glasses or contact lenses if you need them. If you cannot, you must not drive.',
    highwayCodeRefs: ['Rule 92'],
    difficulty: 1,
  },
];
