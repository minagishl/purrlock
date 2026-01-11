import type { Challenge } from '@/types/challenge';

export const patternChallenges: Omit<Challenge, 'id'>[] = [
  {
    type: 'pattern',
    question: 'What comes next: A, C, E, G, ?',
    answer: ['i', 'I'],
  },
  {
    type: 'pattern',
    question: 'What comes next: 1, 1, 2, 3, 5, 8, ?',
    answer: '13',
    hint: 'Fibonacci sequence',
  },
  {
    type: 'pattern',
    question: 'What comes next: Z, Y, X, W, ?',
    answer: ['v', 'V'],
  },
  {
    type: 'pattern',
    question: 'What comes next: Monday, Wednesday, Friday, ?',
    answer: ['sunday', 'Sunday'],
  },
  {
    type: 'pattern',
    question: 'What comes next: 3, 6, 9, 12, ?',
    answer: '15',
  },
  {
    type: 'pattern',
    question: 'What comes next: Red, Blue, Red, Blue, ?',
    answer: ['red', 'Red'],
  },
  {
    type: 'pattern',
    question: 'What comes next: 100, 50, 25, ?',
    answer: ['12.5', '12,5'],
  },
  {
    type: 'pattern',
    question: 'What comes next: AZ, BY, CX, ?',
    answer: ['dw', 'DW'],
  },
  {
    type: 'pattern',
    question: 'What comes next: 1, 4, 9, 16, 25, ?',
    answer: '36',
    hint: 'Perfect squares',
  },
  {
    type: 'pattern',
    question: 'What comes next: J, F, M, A, M, J, ?',
    answer: ['j', 'J'],
    hint: 'Months of the year',
  },
  {
    type: 'pattern',
    question: 'What comes next: 5, 10, 20, 40, ?',
    answer: '80',
  },
  {
    type: 'pattern',
    question: 'What comes next: O, T, T, F, F, S, S, ?',
    answer: ['e', 'E'],
    hint: 'First letters of numbers',
  },
  {
    type: 'pattern',
    question: 'What comes next: 2, 3, 5, 7, 11, ?',
    answer: '13',
    hint: 'Prime numbers',
  },
  {
    type: 'pattern',
    question: 'What comes next: 64, 32, 16, 8, ?',
    answer: '4',
  },
  {
    type: 'pattern',
    question: 'What comes next: AB, CD, EF, GH, ?',
    answer: ['ij', 'IJ'],
  },
];
