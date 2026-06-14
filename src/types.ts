export type MissionId = 'numeros' | 'operaciones' | 'dinero' | 'izquierda-derecha' | 'logica' | 'problemas' | 'repaso';

export type ExerciseType = 'MULTIPLE_CHOICE' | 'MATCHING' | 'FILL_IN';

export type VisualContent = 
  | { type: 'money'; items: number[] }
  | { type: 'base10'; tens: number; units: number }
  | { type: 'emoji'; symbol: string; count: number }
  | { type: 'chart100'; missing: number; neighbors: {top?: number, bottom?: number, left?: number, right?: number} }
  | { type: 'boy-ball'; hand: 'left' | 'right'; direction: 'front' | 'back' }
  | { type: 'suitcase'; color: string }
  | { type: 'suitcase-series'; colors: string[] };

export interface BaseExercise {
  id: string;
  type: ExerciseType;
  instruction: string;
  clue: string;
}

export interface ChoiceOption {
  id: string;
  label?: string;   // Text to display
  visual?: VisualContent; // Drawn visuals
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'MULTIPLE_CHOICE';
  options: ChoiceOption[];
  correctOptionId: string;
  questionVisual?: VisualContent; // Visuals for the question itself
}

export interface MatchingExercise extends BaseExercise {
  type: 'MATCHING';
  items: { id: string; left: ChoiceOption; right: ChoiceOption }[];
}

export type Exercise = MultipleChoiceExercise | MatchingExercise;

export interface Mission {
  id: MissionId;
  title: string;
  iconName: string;
  color: string;
  lessonTitle: string;
  lessonText: string;
  exercises: Exercise[];
}

export interface UserProgress {
  stars: number;
  stickers: string[];
  completedMissions: MissionId[];
}
