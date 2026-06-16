// Core domain types for the UK Driving Theory practice app.

export type TopicId =
  | 'alertness'
  | 'attitude'
  | 'safety-and-your-vehicle'
  | 'safety-margins'
  | 'hazard-awareness'
  | 'vulnerable-road-users'
  | 'other-types-of-vehicle'
  | 'vehicle-handling'
  | 'motorway-rules'
  | 'rules-of-the-road'
  | 'road-and-traffic-signs'
  | 'documents'
  | 'incidents-accidents-emergencies'
  | 'vehicle-loading';

export interface Topic {
  id: TopicId;
  name: string;
  emoji: string;
  description: string;
}

export interface Question {
  /** Stable unique id, e.g. "alert-001". Used as the key for progress tracking. */
  id: string;
  topicId: TopicId;
  question: string;
  options: string[];
  /** Indices into `options` that are correct. Length > 1 means "mark N answers". */
  correctIndices: number[];
  /** Why the correct answer is right — shown after answering. */
  explanation: string;
  /** Relevant Highway Code rule(s), e.g. ["Rule 126"]. */
  highwayCodeRefs?: string[];
  /** Optional road sign to display alongside the question. */
  signId?: string;
  difficulty?: 1 | 2 | 3;
}

export type SignCategory =
  | 'warning'
  | 'regulatory'
  | 'information'
  | 'direction'
  | 'roadworks';

export interface RoadSign {
  id: string;
  name: string;
  meaning: string;
  category: SignCategory;
  highwayCodeRefs?: string[];
}

export interface HazardWindow {
  /**
   * Scoring band for a single developing hazard. A click inside [startMs, endMs]
   * scores 5..1 — earliest fifth of the window scores 5, latest fifth scores 1.
   */
  startMs: number;
  endMs: number;
  label: string;
}

export interface HazardScenario {
  id: string;
  title: string;
  description: string;
  /** 'canvas' = animated scene drawn in code (ships with the app). 'video' = user-supplied mp4. */
  kind: 'canvas' | 'video';
  /** Which canvas renderer to use when kind === 'canvas'. */
  canvasId?: string;
  /** Video URL when kind === 'video'. */
  src?: string;
  durationMs: number;
  windows: HazardWindow[];
}

// ---- Persisted progress ----

export type QuizMode = 'learn' | 'practice' | 'mock' | 'review';

export interface QuestionStat {
  seen: number;
  correct: number;
  incorrect: number;
  /** Leitner box 1..5; higher = better learned. */
  box: number;
  lastSeen: number;
}

export interface MockResult {
  id: string;
  date: number;
  score: number;
  total: number;
  passed: boolean;
  durationMs: number;
  perTopic: Partial<Record<TopicId, { correct: number; total: number }>>;
}

export interface HazardResult {
  id: string;
  scenarioId: string;
  date: number;
  score: number;
  maxScore: number;
}
