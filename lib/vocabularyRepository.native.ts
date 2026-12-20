import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { nextReview } from './review';
import type { Vocabulary, VocabularyAction, VocabularyFilter, VocabularyStats } from './vocabularyTypes';

const selectSql = `SELECT v.id, v.word, v.phonetic, v.part_of_speech as partOfSpeech, v.meaning_zh as meaningZh, v.example, v.collocations, v.level, v.topic, COALESCE(p.status, 'new') as status, COALESCE(p.is_favorite, 0) as isFavorite, COALESCE(p.correct_count, 0) as correctCount, COALESCE(p.wrong_count, 0) as wrongCount, COALESCE(p.streak, 0) as streak, COALESCE(p.interval_days, 1) as intervalDays, COALESCE(p.ease, 2.5) as ease, p.next_review_at as nextReviewAt, p.last_studied_at as lastStudiedAt FROM vocabulary v LEFT JOIN vocabulary_progress p ON p.word_id = v.id`;
function mapRow(row: any): Vocabulary { return { ...row, collocations: JSON.parse(row.collocations || '[]'), isFavorite: Boolean(row.isFavorite) }; }
export function useVocabulary(filter: VocabularyFilter) {
  const db = useSQLiteContext(); const [items, setItems] = useState<Vocabulary[]>([]); const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => { setLoading(true); const rows = await db.getAllAsync<any>(`${selectSql} ORDER BY CASE v.level WHEN '基础' THEN 1 WHEN '初级商务' THEN 2 ELSE 3 END, v.word`); setItems(rows.map(mapRow)); setLoading(false); }, [db]);
  useEffect(() => { refresh(); }, [refresh]);
  const words = useMemo(() => items.filter((item) => (!filter.search || `${item.word} ${item.meaningZh} ${item.example}`.toLowerCase().includes(filter.search.toLowerCase())) && (!filter.level || item.level === filter.level) && (!filter.status || item.status === filter.status)), [filter, items]);
  const now = new Date(); const stats: VocabularyStats = { total: items.length, mastered: items.filter((i) => i.status === 'mastered').length, due: items.filter((i) => !i.nextReviewAt || new Date(i.nextReviewAt) <= now).length, studied: items.filter((i) => i.status !== 'new').length };
  return { words, stats, loading, refresh };
}
export function useVocabularyActions() {
  const db = useSQLiteContext();
  const recordReview = useCallback(async (id: string, action: VocabularyAction) => {
    const word = await db.getFirstAsync<any>(`${selectSql} WHERE v.id = ?`, id); if (!word) return;
    const now = new Date().toISOString();
    if (action === 'favorite') { await db.runAsync('UPDATE vocabulary_progress SET is_favorite = CASE is_favorite WHEN 1 THEN 0 ELSE 1 END WHERE word_id = ?', id); return; }
    const result = nextReview({ intervalDays: word.intervalDays || 1, ease: word.ease || 2.5, correctCount: word.correctCount || 0, wrongCount: word.wrongCount || 0, streak: word.streak || 0 }, action, new Date());
    await db.withTransactionAsync(async () => { await db.runAsync(`UPDATE vocabulary_progress SET status = ?, correct_count = ?, wrong_count = ?, streak = ?, interval_days = ?, ease = ?, next_review_at = ?, last_studied_at = ? WHERE word_id = ?`, result.status, result.correctCount, result.wrongCount, result.streak, result.intervalDays, result.ease, result.nextReviewAt, now, id); await db.runAsync(`INSERT INTO learning_records (word_id, action, occurred_at, previous_interval, next_interval, next_review_at) VALUES (?, ?, ?, ?, ?, ?)`, id, action, now, word.intervalDays || 1, result.intervalDays, result.nextReviewAt); });
  }, [db]);
  return { recordReview, toggleFavorite: (id: string) => recordReview(id, 'favorite') };
}
