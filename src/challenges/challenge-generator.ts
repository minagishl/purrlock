import type { Challenge } from '@/types/challenge';
import { mathChallenges } from './math-challenges';
import { logicChallenges } from './logic-challenges';
import { patternChallenges } from './pattern-challenges';

const USED_CHALLENGES_KEY = 'usedChallenges';
const MAX_USED_HISTORY = 10;

export async function generateChallenge(): Promise<Challenge> {
  const usedIds = await getUsedChallengeIds();

  const allChallenges = [
    ...mathChallenges,
    ...logicChallenges,
    ...patternChallenges,
  ];

  const availableChallenges = allChallenges.filter(
    (_, index) => !usedIds.includes(index)
  );

  const pool =
    availableChallenges.length > 0 ? availableChallenges : allChallenges;

  const weights = [0.3, 0.4, 0.3];
  const random = Math.random();
  let challengeType: 'math' | 'logic' | 'pattern';

  if (random < weights[0]) {
    challengeType = 'math';
  } else if (random < weights[0] + weights[1]) {
    challengeType = 'logic';
  } else {
    challengeType = 'pattern';
  }

  const typedChallenges = pool.filter((c) => c.type === challengeType);
  const selectedPool = typedChallenges.length > 0 ? typedChallenges : pool;

  const randomIndex = Math.floor(Math.random() * selectedPool.length);
  const selected = selectedPool[randomIndex];

  const challengeIndex = allChallenges.findIndex(
    (c) => c.question === selected.question
  );

  await trackUsedChallenge(challengeIndex);

  return {
    id: crypto.randomUUID(),
    ...selected,
  };
}

export function validateAnswer(challenge: Challenge, userAnswer: string): boolean {
  const normalized = userAnswer.trim().toLowerCase();

  if (Array.isArray(challenge.answer)) {
    return challenge.answer.some(
      (ans) => ans.toLowerCase() === normalized
    );
  }

  return challenge.answer.toLowerCase() === normalized;
}

async function getUsedChallengeIds(): Promise<number[]> {
  try {
    const result = await chrome.storage.local.get(USED_CHALLENGES_KEY);
    return result[USED_CHALLENGES_KEY] || [];
  } catch (error) {
    return [];
  }
}

async function trackUsedChallenge(id: number): Promise<void> {
  try {
    const used = await getUsedChallengeIds();
    used.unshift(id);

    if (used.length > MAX_USED_HISTORY) {
      used.splice(MAX_USED_HISTORY);
    }

    await chrome.storage.local.set({ [USED_CHALLENGES_KEY]: used });
  } catch (error) {
    console.error('Failed to track used challenge:', error);
  }
}
