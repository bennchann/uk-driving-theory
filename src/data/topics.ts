import type { Topic, TopicId } from '../lib/types';

/**
 * The 14 official DVSA theory test categories, in the standard order.
 * Names follow the DVSA revision syllabus.
 */
export const TOPICS: Topic[] = [
  {
    id: 'alertness',
    name: 'Alertness',
    emoji: '👀',
    description: 'Observation, concentration, anticipation and avoiding distractions.',
  },
  {
    id: 'attitude',
    name: 'Attitude',
    emoji: '🤝',
    description: 'Consideration for others, following distances, priority and courtesy.',
  },
  {
    id: 'safety-and-your-vehicle',
    name: 'Safety and your vehicle',
    emoji: '🔧',
    description: 'Maintenance, safety equipment, security and reducing environmental harm.',
  },
  {
    id: 'safety-margins',
    name: 'Safety margins',
    emoji: '📏',
    description: 'Stopping distances and keeping control in different road and weather conditions.',
  },
  {
    id: 'hazard-awareness',
    name: 'Hazard awareness',
    emoji: '⚠️',
    description: 'Spotting and reacting to developing hazards, including the effects of tiredness, drink and drugs.',
  },
  {
    id: 'vulnerable-road-users',
    name: 'Vulnerable road users',
    emoji: '🚸',
    description: 'Pedestrians, cyclists, motorcyclists, horse riders, children and older people.',
  },
  {
    id: 'other-types-of-vehicle',
    name: 'Other types of vehicle',
    emoji: '🚌',
    description: 'Sharing the road with lorries, buses, motorcycles, trams and slow-moving vehicles.',
  },
  {
    id: 'vehicle-handling',
    name: 'Vehicle handling',
    emoji: '🎛️',
    description: 'Controlling the vehicle in different weather, road surfaces and times of day.',
  },
  {
    id: 'motorway-rules',
    name: 'Motorway rules',
    emoji: '🛣️',
    description: 'Joining, lane discipline, speed, breakdowns and smart-motorway rules.',
  },
  {
    id: 'rules-of-the-road',
    name: 'Rules of the road',
    emoji: '🚦',
    description: 'Speed limits, junctions, parking, lanes and right of way.',
  },
  {
    id: 'road-and-traffic-signs',
    name: 'Road and traffic signs',
    emoji: '🛑',
    description: 'The meaning of signs, signals and road markings.',
  },
  {
    id: 'documents',
    name: 'Documents',
    emoji: '📄',
    description: 'Licences, insurance, MOT, vehicle tax and the documents you must hold.',
  },
  {
    id: 'incidents-accidents-emergencies',
    name: 'Incidents, accidents and emergencies',
    emoji: '🚑',
    description: 'What to do at the scene of a collision, basic first aid and breakdowns.',
  },
  {
    id: 'vehicle-loading',
    name: 'Vehicle loading',
    emoji: '📦',
    description: 'Carrying loads and passengers safely, and towing trailers.',
  },
];

export const TOPIC_BY_ID: Record<TopicId, Topic> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t]),
) as Record<TopicId, Topic>;
