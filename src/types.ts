export interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  illustrationId?: string;
}

export type Team = 'blue' | 'red';

export interface TeamState {
  score: number;
  currentQuestionIndex: number;
  freezeUntil: number | null; // Timestamp when freeze ends
  answerStatus: 'idle' | 'correct' | 'incorrect';
  selectedOptionIndex: number | null;
}

export type GamePhase = 'start' | 'playing' | 'ended';

export interface GameState {
  phase: GamePhase;
  timeLeft: number;
  winner: 'blue' | 'red' | 'draw' | null;
  pullOffset: number; // -3 (fully blue) to +3 (fully red)
}
