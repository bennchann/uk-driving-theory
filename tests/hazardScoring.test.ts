import { describe, it, expect } from 'vitest';
import { scoreClick, scoreClip, maxScoreForWindows } from '../src/lib/hazardScoring';
import type { HazardWindow } from '../src/lib/types';

const windows: HazardWindow[] = [{ startMs: 1000, endMs: 2000, label: 'hazard' }];

describe('scoreClick', () => {
  it('scores 5 at the start of the window, falling to 1 by the end', () => {
    expect(scoreClick(windows, 1000).score).toBe(5);
    expect(scoreClick(windows, 1990).score).toBe(1);
    expect(scoreClick(windows, 1500).score).toBe(3);
  });

  it('scores 0 outside the window', () => {
    expect(scoreClick(windows, 500).score).toBe(0);
    expect(scoreClick(windows, 2500).windowIndex).toBe(-1);
  });
});

describe('scoreClip', () => {
  it('takes the best score per window and ignores extra clicks in the same window', () => {
    const r = scoreClip(windows, [1800, 1100]); // best is the 1100 click (=5)
    expect(r.score).toBe(5);
    expect(r.flaggedSpam).toBe(false);
  });

  it('flags excessive clicking and zeroes the score', () => {
    const spam = Array.from({ length: 20 }, (_, i) => 1000 + i * 10);
    const r = scoreClip(windows, spam);
    expect(r.flaggedSpam).toBe(true);
    expect(r.score).toBe(0);
  });

  it('reports the maximum score as 5 per window', () => {
    expect(maxScoreForWindows(windows)).toBe(5);
    expect(maxScoreForWindows([...windows, ...windows])).toBe(10);
  });
});
