import { describe, it, expect } from 'vitest';
import {
  defaultStat,
  updateStat,
  reviewWeight,
  selectWeakQuestions,
  topicMastery,
  MAX_BOX,
  LEARNED_BOX,
} from '../src/lib/spacedRepetition';
import type { Question } from '../src/lib/types';

const q = (id: string): Question => ({
  id,
  topicId: 'alertness',
  question: 'q',
  options: ['a', 'b'],
  correctIndices: [0],
  explanation: 'e',
});

describe('updateStat', () => {
  it('promotes the box on a correct answer and resets to 1 on a wrong one', () => {
    let s = defaultStat();
    s = updateStat(s, true);
    expect(s.box).toBe(2);
    expect(s.correct).toBe(1);
    s = updateStat(s, true);
    expect(s.box).toBe(3);
    s = updateStat(s, false);
    expect(s.box).toBe(1);
    expect(s.incorrect).toBe(1);
  });

  it('never exceeds MAX_BOX', () => {
    let s = defaultStat();
    for (let i = 0; i < 10; i++) s = updateStat(s, true);
    expect(s.box).toBe(MAX_BOX);
  });
});

describe('reviewWeight', () => {
  it('ranks unseen and low-box questions above well-learned ones', () => {
    expect(reviewWeight(undefined)).toBeGreaterThan(reviewWeight({ seen: 5, correct: 5, incorrect: 0, box: 5, lastSeen: 0 }));
    const box1 = { seen: 1, correct: 0, incorrect: 1, box: 1, lastSeen: 0 };
    const box4 = { seen: 4, correct: 4, incorrect: 0, box: 4, lastSeen: 0 };
    expect(reviewWeight(box1)).toBeGreaterThan(reviewWeight(box4));
  });
});

describe('selectWeakQuestions', () => {
  it('prioritises weak/unseen questions and returns the requested count', () => {
    const questions = [q('a'), q('b'), q('c'), q('d')];
    const stats = {
      a: { seen: 3, correct: 3, incorrect: 0, box: 5, lastSeen: 0 }, // well learned
      b: { seen: 1, correct: 0, incorrect: 1, box: 1, lastSeen: 0 }, // weak
      // c, d unseen
    };
    const picked = selectWeakQuestions(questions, stats, 2);
    expect(picked).toHaveLength(2);
    expect(picked.map((x) => x.id)).not.toContain('a');
  });
});

describe('topicMastery', () => {
  it('is the percentage of questions at or above the learned box', () => {
    const questions = [q('a'), q('b'), q('c'), q('d')];
    const stats = {
      a: { seen: 3, correct: 3, incorrect: 0, box: LEARNED_BOX, lastSeen: 0 },
      b: { seen: 3, correct: 3, incorrect: 0, box: 5, lastSeen: 0 },
      // c, d not learned
    };
    expect(topicMastery(questions, stats)).toBe(50);
    expect(topicMastery([], stats)).toBe(0);
  });
});
