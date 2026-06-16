import { describe, it, expect } from 'vitest';
import { isAnswerCorrect, isPass, MOCK_PASS_MARK } from '../src/lib/scoring';

describe('isAnswerCorrect', () => {
  it('matches a single correct answer', () => {
    expect(isAnswerCorrect([2], [2])).toBe(true);
    expect(isAnswerCorrect([2], [1])).toBe(false);
  });

  it('requires an exact set for multi-answer questions', () => {
    expect(isAnswerCorrect([0, 2], [2, 0])).toBe(true); // order independent
    expect(isAnswerCorrect([0, 2], [0])).toBe(false); // too few
    expect(isAnswerCorrect([0, 2], [0, 1, 2])).toBe(false); // too many
  });

  it('treats an empty selection as incorrect', () => {
    expect(isAnswerCorrect([1], [])).toBe(false);
  });
});

describe('isPass', () => {
  it('uses the DVSA pass mark of 43/50 by default', () => {
    expect(isPass(MOCK_PASS_MARK)).toBe(true);
    expect(isPass(42)).toBe(false);
    expect(isPass(50)).toBe(true);
  });
});
