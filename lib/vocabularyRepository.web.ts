import { useCallback, useMemo, useState } from 'react';
import { vocabularySeed } from '@/data/vocabulary';
import type { Vocabulary, VocabularyAction, VocabularyFilter, VocabularyStats } from './vocabularyTypes';

const initial = vocabularySeed.map((item): Vocabulary => ({ ...item, status: 'new', isFavorite: false, correctCount: 0, wrongCount: 0, streak: 0, intervalDays: 1, ease: 2.5, nextReviewAt: null, lastStudiedAt: null }));
export function useVocabulary(filter: VocabularyFilter) { const [items, setItems] = useState(initial); const words = useMemo(() => items.filter((item) => (!filter.search || `${item.word} ${item.meaningZh}`.toLowerCase().includes(filter.search.toLowerCase())) && (!filter.level || item.level === filter.level) && (!filter.status || item.status === filter.status)), [filter, items]); const stats = getStats(items); return { words, stats, loading: false, refresh: async () => setItems([...items]) }; }
export function useVocabularyActions() { const [, setTick] = useState(0); return { recordReview: async (_id: string, _action: VocabularyAction) => setTick((v) => v + 1), toggleFavorite: async (_id: string) => setTick((v) => v + 1) }; }
function getStats(items: Vocabulary[]): VocabularyStats { return { total: items.length, mastered: items.filter((item) => item.status === 'mastered').length, due: items.filter((item) => !item.nextReviewAt || new Date(item.nextReviewAt) <= new Date()).length, studied: items.filter((item) => item.status !== 'new').length }; }
