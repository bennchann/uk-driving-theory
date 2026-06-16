import { describe, it, expect } from 'vitest';
import { ALL_QUESTIONS } from '../src/data/questions';
import { SIGN_BY_ID } from '../src/data/signs';
import { prepareQuestion } from '../src/lib/prepareQuestions';
import { isAnswerCorrect } from '../src/lib/scoring';

describe('question bank integrity', () => {
  it('has a healthy number of questions', () => {
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(140);
  });

  it('has unique ids', () => {
    const ids = new Set(ALL_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(ALL_QUESTIONS.length);
  });

  it('every question has valid options and correct indices', () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.correctIndices.length).toBeGreaterThanOrEqual(1);
      for (const ci of q.correctIndices) {
        expect(ci).toBeGreaterThanOrEqual(0);
        expect(ci).toBeLessThan(q.options.length);
      }
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it('only references signs that exist', () => {
    for (const q of ALL_QUESTIONS) {
      if (q.signId) expect(SIGN_BY_ID.has(q.signId)).toBe(true);
    }
  });
});

describe('prepareQuestion', () => {
  it('shuffles options but keeps the correct answer correct', () => {
    for (const q of ALL_QUESTIONS.slice(0, 30)) {
      const p = prepareQuestion(q);
      // Same set of option texts
      expect([...p.options].sort()).toEqual([...q.options].sort());
      // The remapped correct indices still point at the originally-correct text
      const originalCorrectText = q.correctIndices.map((i) => q.options[i]).sort();
      const preparedCorrectText = p.correctIndices.map((i) => p.options[i]).sort();
      expect(preparedCorrectText).toEqual(originalCorrectText);
      // And selecting them passes the scorer
      expect(isAnswerCorrect(p.correctIndices, p.correctIndices)).toBe(true);
    }
  });
});
