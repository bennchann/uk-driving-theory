import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { questionsForTopic } from '../data/questions';
import { TOPIC_BY_ID } from '../data/topics';
import { shuffle } from '../lib/shuffle';
import { QuizRunner } from '../components/QuizRunner';
import type { TopicId } from '../lib/types';

export function TopicRunner() {
  const { topicId } = useParams<{ topicId: TopicId }>();
  const topic = topicId ? TOPIC_BY_ID[topicId] : undefined;

  // Shuffle once per mount so each visit varies the order.
  const questions = useMemo(
    () => (topic ? shuffle(questionsForTopic(topic.id)) : []),
    [topic],
  );

  if (!topic) {
    return (
      <div className="card text-center">
        <p>That topic could not be found.</p>
        <Link to="/learn" className="btn-primary mt-4">
          Back to topics
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm">
        <Link to="/learn" className="text-brand-700 hover:underline dark:text-brand-300">
          Learn
        </Link>
        <span className="text-slate-400">/</span>
        <span className="text-slate-600 dark:text-slate-300">{topic.name}</span>
      </div>
      <QuizRunner questions={questions} title={`${topic.emoji} ${topic.name}`} backTo="/learn" backLabel="Back to topics" />
    </div>
  );
}
