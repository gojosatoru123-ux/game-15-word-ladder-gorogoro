export interface Level {
  id: number;
  startWord: string;
  targetWord: string;
  difficulty: 'easy' | 'medium' | 'hard';
  optimalSteps: number;
  solution: string[];
}

export interface WordDefinition {
  word: string;
  phonetic?: string;
  meanings: {
    partOfSpeech: string;
    definitions: {
      definition: string;
      example?: string;
    }[];
  }[];
}

export interface GameState {
  currentLevelId: number;
  history: string[];
  isWin: boolean;
  startTime: number;
  endTime?: number;
}
