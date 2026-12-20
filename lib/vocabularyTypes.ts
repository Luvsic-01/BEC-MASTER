export type Vocabulary = { id: string; word: string; phonetic: string; partOfSpeech: string; meaningZh: string; example: string; collocations: string[]; level: string; topic: string; status: 'new' | 'learning' | 'mastered'; isFavorite: boolean; correctCount: number; wrongCount: number; streak: number; intervalDays: number; ease: number; nextReviewAt: string | null; lastStudiedAt: string | null };
export type VocabularyFilter = { search: string; level: string; status: string };
export type VocabularyStats = { total: number; mastered: number; due: number; studied: number };
export type VocabularyAction = 'known' | 'unknown' | 'fuzzy' | 'favorite';
