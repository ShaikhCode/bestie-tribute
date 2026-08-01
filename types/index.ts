export type PageId =
  | "welcome"
  | "loading"
  | "warning"
  | "reasons"
  | "gallery"
  | "stats"
  | "generator"
  | "quiz"
  | "promise"
  | "final";

export interface PassportStop {
  id: PageId;
  label: string;
  emoji: string;
}

export interface MemoryCard {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  image?: string;
}

export interface StatItem {
  label: string;
  value: number | string;
  emoji: string;
  subtitle?: string;
  count?: boolean;
}

export interface QuizQuestion {
  question: string;
  answers: string[];
}

export interface RandomMemory {
  text: string;
  emoji: string;
}
