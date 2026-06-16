import type { Question, QuestionStat } from './types';

/**
 * Lightweight Leitner-box spaced repetition.
 * Boxes run 1..5: a wrong answer drops a question to box 1 (resurfaces soon),
 * a correct answer promotes it one box (up to 5). "Weak area" review draws from
 * low boxes and unseen questions first.
 */
export const MAX_BOX = 5;
/** A question is considered "learned" once it reaches this box. */
export const LEARNED_BOX = 3;

export function defaultStat(): QuestionStat {
  return { seen: 0, correct: 0, incorrect: 0, box: 1, lastSeen: 0 };
}

export function updateStat(
  prev: QuestionStat | undefined,
  correct: boolean,
  now: number = Date.now(),
): QuestionStat {
  const s: QuestionStat = prev ? { ...prev } : defaultStat();
  s.seen += 1;
  s.lastSeen = now;
  if (correct) {
    s.correct += 1;
    s.box = Math.min(MAX_BOX, s.box + 1);
  } else {
    s.incorrect += 1;
    s.box = 1;
  }
  return s;
}

/** Higher = should be reviewed sooner. Unseen questions get high priority. */
export function reviewWeight(stat: QuestionStat | undefined): number {
  if (!stat || stat.seen === 0) return MAX_BOX; // unseen ≈ top priority
  return MAX_BOX + 1 - stat.box; // box 1 -> 5, box 5 -> 1
}

/**
 * Pick the `count` questions most in need of review.
 * Sorts by review weight (low boxes / unseen first) with a small random tie-break.
 */
export function selectWeakQuestions(
  questions: readonly Question[],
  stats: Record<string, QuestionStat | undefined>,
  count: number,
): Question[] {
  const scored = questions.map((q) => ({
    q,
    w: reviewWeight(stats[q.id]) + Math.random() * 0.5,
  }));
  scored.sort((a, b) => b.w - a.w);
  return scored.slice(0, Math.max(0, count)).map((x) => x.q);
}

/** Percentage of a topic's questions that have reached the "learned" box. */
export function topicMastery(
  questionsInTopic: readonly Question[],
  stats: Record<string, QuestionStat | undefined>,
): number {
  if (questionsInTopic.length === 0) return 0;
  const learned = questionsInTopic.filter(
    (q) => (stats[q.id]?.box ?? 0) >= LEARNED_BOX,
  ).length;
  return Math.round((learned / questionsInTopic.length) * 100);
}
