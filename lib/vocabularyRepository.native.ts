import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { nextReview } from './review';
import type { Vocabulary, VocabularyAction, VocabularyFilter, VocabularyLevelStats, VocabularyStats } from './vocabularyTypes';

const selectSql = `SELECT v.id, v.word, v.phonetic, COALESCE(v.phonetic_us, v.phonetic) as phoneticUs, COALESCE(v.phonetic_uk, v.phonetic) as phoneticUk, v.part_of_speech as partOfSpeech, v.meaning_zh as meaningZh, v.example, COALESCE(v.example_zh, '') as exampleZh, v.collocations, COALESCE(v.derivatives, '[]') as derivatives, v.level, COALESCE(v.level_code, v.level) as levelCode, COALESCE(v.level_name, v.level) as levelName, v.topic, COALESCE(p.status, 'new') as status, COALESCE(p.is_favorite, 0) as isFavorite, COALESCE(p.correct_count, 0) as correctCount, COALESCE(p.wrong_count, 0) as wrongCount, COALESCE(p.streak, 0) as streak, COALESCE(p.interval_days, 1) as intervalDays, COALESCE(p.ease, 2.5) as ease, p.next_review_at as nextReviewAt, p.last_studied_at as lastStudiedAt FROM vocabulary v LEFT JOIN vocabulary_progress p ON p.word_id = v.id`;
function mapRow(row: any): Vocabulary { return { ...row, collocations: JSON.parse(row.collocations || '[]'), derivatives: JSON.parse(row.derivatives || '[]'), isFavorite: Boolean(row.isFavorite) }; }
function isDue(item: Vocabulary, now: Date) { return !item.nextReviewAt || new Date(item.nextReviewAt) <= now; }
function filterItems(items: Vocabulary[], filter: VocabularyFilter) { const now = new Date(); return items.filter((item) => (!filter.search || `${item.word} ${item.meaningZh} ${item.example}`.toLowerCase().includes(filter.search.toLowerCase())) && (!filter.level || item.levelCode === filter.level) && (!filter.status || (filter.status === 'due' ? isDue(item, now) : filter.status === 'favorite' ? item.isFavorite : item.status === filter.status))); }
function getStats(items: Vocabulary[]): VocabularyStats { const now = new Date(); return { total: items.length, mastered: items.filter((i) => i.status === 'mastered').length, due: items.filter((i) => isDue(i, now)).length, studied: items.filter((i) => i.status !== 'new').length }; }
function getLevelStats(items: Vocabulary[]): VocabularyLevelStats[] { const now = new Date(); return ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((levelCode) => { const group = items.filter((i) => i.levelCode === levelCode); return { levelCode, levelName: group[0]?.levelName || levelCode, total: group.length, mastered: group.filter((i) => i.status === 'mastered').length, studied: group.filter((i) => i.status !== 'new').length, due: group.filter((i) => isDue(i, now)).length }; }); }

export function useVocabulary(filter: VocabularyFilter) {
  const db = useSQLiteContext(); const [items, setItems] = useState<Vocabulary[]>([]); const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => { setLoading(true); const rows = await db.getAllAsync<any>(`${selectSql} ORDER BY v.level_code, v.word`); setItems(rows.map(mapRow)); setLoading(false); }, [db]);
  useEffect(() => { refresh(); }, [refresh]);
  return { words: useMemo(() => filterItems(items, filter), [filter, items]), stats: getStats(items), levelStats: getLevelStats(items), loading, refresh };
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
