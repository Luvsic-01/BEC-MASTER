import { listeningSeed } from './listening';
import { readingSeed } from './reading';
import { speakingSeed } from './speaking';
import { writingSeed } from './writing';

export type ExamPaper = {
  id: string;
  title: string;
  description: string;
  suggestedMinutes: number;
  isReduced: boolean;
  reading: typeof readingSeed;
  listening: typeof listeningSeed;
  writing: typeof writingSeed;
  speaking: typeof speakingSeed;
};

// Reuses the existing offline materials instead of duplicating or copying exam questions.
export const examPaperSeed: ExamPaper[] = [{
  id: 'bec-vantage-reduced-001',
  title: 'BEC Vantage 商务场景练习样卷 1',
  description: '原创缩减版练习样卷：覆盖四科完整流程，用于验证计时、答题、判分和复盘。不是官方完整模拟考试。',
  suggestedMinutes: 25,
  isReduced: true,
  reading: readingSeed.filter((item) => ['reading-l4-supplier', 'reading-l6-stakeholders'].includes(item.id)),
  listening: listeningSeed.filter((item) => ['listening-l4-negotiation', 'listening-l6-change'].includes(item.id)),
  writing: writingSeed.filter((item) => item.id === 'writing-l6-proposal'),
  speaking: speakingSeed.filter((item) => item.id === 'speaking-l6-bec'),
}];
