import type { HazardWindow } from './types';

/**
 * Hazard perception scoring, modelled on the real DVSA test.
 *
 * Each developing hazard has a scoring window. We divide that window into five
 * equal bands: a click in the earliest band scores 5, the next 4, down to 1 in
 * the final band. The earlier you correctly spot the *developing* hazard, the
 * more you score. Clicking outside any window scores nothing.
 *
 * Anti-cheat: clicking far too many times (metronomic clicking) flags the clip
 * and zeroes its score — exactly as the real test does.
 */

/** Score a single click time against the windows. Returns the band score (0 if outside all). */
export function scoreClick(
  windows: readonly HazardWindow[],
  tMs: number,
): { windowIndex: number; score: number } {
  for (let i = 0; i < windows.length; i++) {
    const w = windows[i];
    if (tMs >= w.startMs && tMs <= w.endMs) {
      const span = Math.max(1, w.endMs - w.startMs);
      const frac = (tMs - w.startMs) / span; // 0..1 through the window
      const score = 5 - Math.floor(frac * 5); // 5,4,3,2,1
      return { windowIndex: i, score: Math.max(1, Math.min(5, score)) };
    }
  }
  return { windowIndex: -1, score: 0 };
}

export interface ClipScore {
  score: number;
  perWindow: number[];
  flaggedSpam: boolean;
}

/**
 * Score a whole clip from the list of click times (ms from clip start).
 * Only the best score per hazard window counts (extra clicks in the same window
 * don't add up), but excessive total clicking flags the clip as cheating.
 */
export function scoreClip(
  windows: readonly HazardWindow[],
  clickTimesMs: readonly number[],
  opts: { spamThreshold?: number } = {},
): ClipScore {
  const spamThreshold = opts.spamThreshold ?? Math.max(8, windows.length * 4 + 4);
  const perWindow = windows.map(() => 0);

  for (const t of clickTimesMs) {
    const { windowIndex, score } = scoreClick(windows, t);
    if (windowIndex >= 0) {
      perWindow[windowIndex] = Math.max(perWindow[windowIndex], score);
    }
  }

  if (clickTimesMs.length > spamThreshold) {
    return { score: 0, perWindow: perWindow.map(() => 0), flaggedSpam: true };
  }
  return {
    score: perWindow.reduce((a, b) => a + b, 0),
    perWindow,
    flaggedSpam: false,
  };
}

/** Maximum achievable score for a scenario (5 per hazard window). */
export function maxScoreForWindows(windows: readonly HazardWindow[]): number {
  return windows.length * 5;
}
