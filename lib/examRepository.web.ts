import { useMemo, useState } from 'react';
import { examPaperSeed } from '@/data/exam';
import type { ExamAnswerMap, ExamAttempt, ExamDraft, ExamSummary } from './examTypes';
export function useExamPapers() { return { items: examPaperSeed, loading: false }; }
export function useExamPaper(id: string): { item: (typeof examPaperSeed)[number] | null; draft: ExamDraft | null; loading: boolean } { return { item: useMemo(() => examPaperSeed.find((paper) => paper.id === id) || null, [id]), draft: null, loading: false }; }
export function useExamActions() { const [, setTick] = useState(0); return { saveDraft: async (_id: string, _answers: ExamAnswerMap, _seconds: number, _started: string) => setTick((value) => value + 1), submitExam: async (_id: string, _answers: ExamAnswerMap, _score: number, _total: number, _seconds: number, _started: string) => setTick((value) => value + 1) }; }
export function useExamHistory(): ExamAttempt[] { return []; }
export function useExamSummary(): ExamSummary { return { attempts: 0, objectiveAccuracy: 0, averageSeconds: 0 }; }
