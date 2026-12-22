export type WritingMaterial = { id: string; title: string; levelCode: string; levelName: string; task: string; guidance: string; reference: string; selfCheck: string[] };
export type WritingDraft = { materialId: string; answer: string; updatedAt: string; submitted: boolean; submittedAt: string | null };
export type SpeakingMaterial = { id: string; title: string; levelCode: string; levelName: string; prompt: string; sample: string; prepSeconds: number; checklist: string[] };
export type WritingSpeakingSummary = { writingAttempts: number; speakingAttempts: number };
