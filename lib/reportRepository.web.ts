import type { ReportSummary, ReportWindow } from './reportTypes';
const empty: ReportSummary = { vocabularyActions: 0, vocabularyMastered: 0, vocabularyTotal: 0, studySeconds: 0, readingAttempts: 0, readingAccuracy: 0, listeningAttempts: 0, listeningAccuracy: 0, writingAttempts: 0, speakingAttempts: 0, examAttempts: 0, examAccuracy: 0 };
export function useReportSummary(_window: ReportWindow) { return empty; }
