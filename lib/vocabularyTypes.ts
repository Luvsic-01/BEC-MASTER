export type Vocabulary = { id: string; word: string; phonetic: string; phoneticUs: string; phoneticUk: string; partOfSpeech: string; meaningZh: string; example: string; exampleZh: string; collocations: string[]; derivatives: string[]; level: string; levelCode: string; levelName: string; topic: string; status: 'new' | 'learning' | 'mastered'; isFavorite: boolean; correctCount: number; wrongCount: number; streak: number; intervalDays: number; ease: number; nextReviewAt: string | null; lastStudiedAt: string | null };
export type VocabularyFilter = { search: string; level: string; status: string };
export type VocabularyStats = { total: number; mastered: number; due: number; studied: number };
export type VocabularyLevelStats = { levelCode: string; levelName: string; total: number; mastered: number; studied: number; due: number };
export type VocabularyAction = 'known' | 'unknown' | 'fuzzy' | 'favorite';
