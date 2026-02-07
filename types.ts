
export enum Screen {
  WELCOME = 'WELCOME',
  CELEBRATION = 'CELEBRATION',
  GIFT_SELECTION = 'GIFT_SELECTION',
  QUIZ = 'QUIZ',
  LETTER = 'LETTER',
  GALLERY = 'GALLERY',
  FINAL = 'FINAL'
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  successMessage: string;
  failureMessage: string;
}

export interface Memory {
  id: number;
  imageUrl: string;
  caption: string;
  rotate: string;
}
