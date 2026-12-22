import type { ExamPaper } from '@/data/exam';

export type ExamAnswerMap = Record<string, number | string>;
export type ExamDraft = { paperId: string; answers: ExamAnswerMap; elapsedSeconds: number; startedAt: string; updatedAt: string };
export type ExamAttempt = { id: number; paperId: string; answers: ExamAnswerMap; objectiveScore: number; objectiveTotal: number; elapsedSeconds: number; startedAt: string; submittedAt: string };
export type ExamSummary = { attempts: number; objectiveAccuracy: number; averageSeconds: number };
export type StoredExamPaper = ExamPaper;
