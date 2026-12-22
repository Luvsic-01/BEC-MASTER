export type PracticeQuestion = { id: string; prompt: string; options: string[]; answerIndex: number; explanation: string };
export type ReadingMaterial = { id: string; title: string; levelCode: string; levelName: string; body: string; translation: string; keyVocabulary: string[]; questions: PracticeQuestion[] };
export type ListeningMaterial = { id: string; title: string; levelCode: string; levelName: string; script: string; translation: string; keyVocabulary: string[]; questions: PracticeQuestion[] };
export type PracticeSummary = { readingAttempts: number; readingAccuracy: number; listeningAttempts: number; listeningAccuracy: number };
