import type { Question, TopicId } from '../../lib/types';
import { alertnessQuestions } from './alertness';
import { attitudeQuestions } from './attitude';
import { safetyAndYourVehicleQuestions } from './safety-and-your-vehicle';
import { safetyMarginsQuestions } from './safety-margins';
import { hazardAwarenessQuestions } from './hazard-awareness';
import { vulnerableRoadUsersQuestions } from './vulnerable-road-users';
import { otherTypesOfVehicleQuestions } from './other-types-of-vehicle';
import { vehicleHandlingQuestions } from './vehicle-handling';
import { motorwayRulesQuestions } from './motorway-rules';
import { rulesOfTheRoadQuestions } from './rules-of-the-road';
import { roadAndTrafficSignsQuestions } from './road-and-traffic-signs';
import { documentsQuestions } from './documents';
import { incidentsAccidentsEmergenciesQuestions } from './incidents-accidents-emergencies';
import { vehicleLoadingQuestions } from './vehicle-loading';

/** Every question in the bank, in topic order. */
export const ALL_QUESTIONS: Question[] = [
  ...alertnessQuestions,
  ...attitudeQuestions,
  ...safetyAndYourVehicleQuestions,
  ...safetyMarginsQuestions,
  ...hazardAwarenessQuestions,
  ...vulnerableRoadUsersQuestions,
  ...otherTypesOfVehicleQuestions,
  ...vehicleHandlingQuestions,
  ...motorwayRulesQuestions,
  ...rulesOfTheRoadQuestions,
  ...roadAndTrafficSignsQuestions,
  ...documentsQuestions,
  ...incidentsAccidentsEmergenciesQuestions,
  ...vehicleLoadingQuestions,
];

const byId = new Map<string, Question>(ALL_QUESTIONS.map((q) => [q.id, q]));

const byTopic = ALL_QUESTIONS.reduce<Record<string, Question[]>>((acc, q) => {
  (acc[q.topicId] ??= []).push(q);
  return acc;
}, {});

export function getQuestionById(id: string): Question | undefined {
  return byId.get(id);
}

export function questionsForTopic(topicId: TopicId): Question[] {
  return byTopic[topicId] ?? [];
}

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;
