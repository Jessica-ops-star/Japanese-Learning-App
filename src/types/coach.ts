import { JLPTLevel } from '../types';

export type CoachScenario =
  | 'self-introduction'
  | 'daily-life'
  | 'college'
  | 'friends'
  | 'shopping'
  | 'restaurants'
  | 'travel'
  | 'directions'
  | 'job-interview'
  | 'free';

export const COACH_SCENARIOS: { id: CoachScenario; label: string; description: string }[] = [
  { id: 'self-introduction', label: 'Self Introduction', description: 'Meet someone new and introduce yourself' },
  { id: 'daily-life', label: 'Daily Life', description: 'Talk about your routine, hobbies, and day' },
  { id: 'college', label: 'College', description: 'Classes, campus life, and studying' },
  { id: 'friends', label: 'Friends', description: 'Casual chat with a friend' },
  { id: 'shopping', label: 'Shopping', description: 'Asking prices, sizes, and buying items' },
  { id: 'restaurants', label: 'Restaurants', description: 'Ordering food and asking about the menu' },
  { id: 'travel', label: 'Travel', description: 'Hotels, sightseeing, and tickets' },
  { id: 'directions', label: 'Asking for Directions', description: 'Finding stations, places, and routes' },
  { id: 'job-interview', label: 'Job Interviews', description: 'Polite keigo/formal interview practice' },
  { id: 'free', label: 'Free Conversation', description: 'Open topic at your JLPT level' },
];

export type EvaluationStatus = 'correct' | 'unnatural' | 'incorrect';

export interface SentenceEvaluation {
  status: EvaluationStatus;
  whatYouWrote: string;
  isGrammaticallyCorrect: boolean;
  // For unnatural
  naturalAlternative?: string;
  whyNatural?: string;
  meaningChanges?: boolean;
  explanation?: string;
  // For incorrect
  correctedSentence?: string;
  englishMeaning?: string;
  whyCorrect?: string;
  whatWasWrong?: string;
  anotherExample?: {
    japanese: string;
    reading?: string;
    english: string;
  };
}

export interface CoachMessage {
  id: string;
  role: 'ai' | 'user';
  japanese: string;
  reading?: string;
  english?: string;
  evaluation?: SentenceEvaluation;
  timestamp: number;
}

export interface CoachSession {
  id: string;
  level: JLPTLevel;
  scenario: CoachScenario;
  messages: CoachMessage[];
  createdAt: number;
}
