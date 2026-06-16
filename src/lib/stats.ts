import { ALL_QUESTIONS, questionsForTopic } from '../data/questions';
import { TOPICS } from '../data/topics';
import { topicMastery } from './spacedRepetition';
import type { QuestionStat, Topic } from './types';

export type StatsMap = Record<string, QuestionStat | undefined>;

export interface TopicProgress {
  topic: Topic;
  total: number;
  seen: number;
  mastery: number; // % learned
}

/** Overall test-readiness as the % of all questions reaching the "learned" box. */
export function overallReadiness(stats: StatsMap): number {
  return topicMastery(ALL_QUESTIONS, stats);
}

export function perTopicProgress(stats: StatsMap): TopicProgress[] {
  return TOPICS.map((topic) => {
    const qs = questionsForTopic(topic.id);
    const seen = qs.filter((q) => (stats[q.id]?.seen ?? 0) > 0).length;
    return {
      topic,
      total: qs.length,
      seen,
      mastery: topicMastery(qs, stats),
    };
  });
}

export function totalSeen(stats: StatsMap): number {
  return ALL_QUESTIONS.filter((q) => (stats[q.id]?.seen ?? 0) > 0).length;
}
