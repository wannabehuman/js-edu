export interface ChoiceQuestion {
  id: string;
  kind: 'choice';
  prompt: string;
  code?: string;
  choices: string[];
  answer: number;
  explain: string;
}

export interface OutputQuestion {
  id: string;
  kind: 'output';
  prompt: string;
  code: string;
  choices: string[];
  answer: number;
  explain: string;
}

export type Question = ChoiceQuestion | OutputQuestion;

export interface Quiz {
  id: string;
  title: string;
  track: string;
  chapter: string;
  questions: Question[];
}
