import type { Question, TopicId } from './types';
import { shuffle } from './shuffle';

/** A question with its options shuffled and correct indices remapped to match. */
export interface PreparedQuestion {
  id: string;
  topicId: TopicId;
  question: string;
  signId?: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
  highwayCodeRefs?: string[];
}

export function prepareQuestion(q: Question): PreparedQuestion {
  const order = shuffle(q.options.map((_, i) => i));
  const options = order.map((i) => q.options[i]);
  const correctIndices = q.correctIndices
    .map((ci) => order.indexOf(ci))
    .sort((a, b) => a - b);
  return {
    id: q.id,
    topicId: q.topicId,
    question: q.question,
    signId: q.signId,
    options,
    correctIndices,
    explanation: q.explanation,
    highwayCodeRefs: q.highwayCodeRefs,
  };
}

export function prepareQuestions(qs: readonly Question[]): PreparedQuestion[] {
  return qs.map(prepareQuestion);
}
