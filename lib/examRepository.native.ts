import { useCallback, useEffect, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import type { ExamAnswerMap, ExamAttempt, ExamDraft, ExamSummary, StoredExamPaper } from './examTypes';
const decode = (value: string) => JSON.parse(value) as StoredExamPaper;

export function useExamPapers() {
  const db = useSQLiteContext(); const [items, setItems] = useState<StoredExamPaper[]>([]);
  useEffect(() => { db.getAllAsync<{ payload: string }>('SELECT payload FROM exam_papers ORDER BY id').then((rows) => setItems(rows.map((row) => decode(row.payload)))); }, [db]);
  return { items, loading: false };
}
export function useExamPaper(id: string) {
  const db = useSQLiteContext(); const [item, setItem] = useState<StoredExamPaper | null>(null); const [draft, setDraft] = useState<ExamDraft | null>(null);
  useEffect(() => { Promise.all([db.getFirstAsync<{ payload: string }>('SELECT payload FROM exam_papers WHERE id = ?', id), db.getFirstAsync<any>('SELECT * FROM exam_drafts WHERE paper_id = ?', id)]).then(([paper, row]) => { setItem(paper ? decode(paper.payload) : null); setDraft(row ? { paperId: row.paper_id, answers: JSON.parse(row.answers || '{}'), elapsedSeconds: row.elapsed_seconds, startedAt: row.started_at, updatedAt: row.updated_at } : null); }); }, [db, id]);
  return { item, draft, loading: !item };
}
export function useExamActions() {
  const db = useSQLiteContext();
  const saveDraft = useCallback(async (paperId: string, answers: ExamAnswerMap, elapsedSeconds: number, startedAt: string) => { const now = new Date().toISOString(); await db.runAsync('INSERT INTO exam_drafts (paper_id, answers, elapsed_seconds, started_at, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(paper_id) DO UPDATE SET answers = excluded.answers, elapsed_seconds = excluded.elapsed_seconds, updated_at = excluded.updated_at', paperId, JSON.stringify(answers), elapsedSeconds, startedAt, now); }, [db]);
  const submitExam = useCallback(async (paperId: string, answers: ExamAnswerMap, objectiveScore: number, objectiveTotal: number, elapsedSeconds: number, startedAt: string) => { await db.runAsync('INSERT INTO exam_attempts (paper_id, answers, objective_score, objective_total, elapsed_seconds, started_at, submitted_at) VALUES (?, ?, ?, ?, ?, ?, ?)', paperId, JSON.stringify(answers), objectiveScore, objectiveTotal, elapsedSeconds, startedAt, new Date().toISOString()); await db.runAsync('DELETE FROM exam_drafts WHERE paper_id = ?', paperId); }, [db]);
  return { saveDraft, submitExam };
}
export function useExamHistory() { const db = useSQLiteContext(); const [items, setItems] = useState<ExamAttempt[]>([]); useEffect(() => { db.getAllAsync<any>('SELECT * FROM exam_attempts ORDER BY submitted_at DESC').then((rows) => setItems(rows.map((row) => ({ id: row.id, paperId: row.paper_id, answers: JSON.parse(row.answers || '{}'), objectiveScore: row.objective_score, objectiveTotal: row.objective_total, elapsedSeconds: row.elapsed_seconds, startedAt: row.started_at, submittedAt: row.submitted_at })))); }, [db]); return items; }
export function useExamSummary(): ExamSummary { const db = useSQLiteContext(); const [summary, setSummary] = useState<ExamSummary>({ attempts: 0, objectiveAccuracy: 0, averageSeconds: 0 }); useEffect(() => { db.getFirstAsync<any>('SELECT COUNT(*) attempts, COALESCE(SUM(objective_score),0) score, COALESCE(SUM(objective_total),0) total, COALESCE(AVG(elapsed_seconds),0) avg_seconds FROM exam_attempts').then((row) => setSummary({ attempts: row.attempts, objectiveAccuracy: row.total ? Math.round(row.score / row.total * 100) : 0, averageSeconds: Math.round(row.avg_seconds || 0) })); }, [db]); return summary; }
