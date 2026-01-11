import React, { useState, useEffect } from 'react';
import type { Challenge } from '@/types/challenge';
import { generateChallenge, validateAnswer } from '@/challenges/challenge-generator';

interface LogicChallengeProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function LogicChallenge({ onSuccess, onCancel }: LogicChallengeProps) {
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChallenge();
  }, []);

  const loadChallenge = async () => {
    setLoading(true);
    const newChallenge = await generateChallenge();
    setChallenge(newChallenge);
    setUserAnswer('');
    setAttempts(0);
    setFeedback('');
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!challenge || !userAnswer.trim()) {
      return;
    }

    const isCorrect = validateAnswer(challenge, userAnswer);

    if (isCorrect) {
      setFeedback('Correct! Unlocking for 5 minutes...');
      setTimeout(() => {
        onSuccess();
      }, 1000);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= 3) {
        setFeedback('Too many attempts. Generating new challenge...');
        setTimeout(() => {
          loadChallenge();
        }, 1500);
      } else {
        setFeedback(`Incorrect. ${3 - newAttempts} attempts remaining.`);
        setUserAnswer('');
      }
    }
  };

  if (loading || !challenge) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="text-center text-gray-600">Loading challenge...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Solve the Puzzle
        </h2>

        <div className="mb-6">
          <div className="text-sm text-gray-500 mb-2 uppercase">
            {challenge.type} Challenge
          </div>
          <p className="text-lg text-gray-800 leading-relaxed">
            {challenge.question}
          </p>
          {challenge.hint && (
            <p className="text-sm text-gray-500 mt-2 italic">
              Hint: {challenge.hint}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Your answer"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary mb-4"
            autoFocus
          />

          {feedback && (
            <div
              className={`mb-4 p-3 rounded-lg ${
                feedback.includes('Correct')
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {feedback}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-medium"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium"
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="mt-4 text-sm text-gray-500 text-center">
          {3 - attempts} attempts remaining
        </div>
      </div>
    </div>
  );
}
