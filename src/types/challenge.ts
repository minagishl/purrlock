export type ChallengeType = 'math' | 'logic' | 'pattern';

export interface Challenge {
  id: string;
  type: ChallengeType;
  question: string;
  answer: string | string[];
  hint?: string;
}
