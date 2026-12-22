import { useMemo, useState } from 'react';
import { writingSeed } from '@/data/writing';
import { speakingSeed } from '@/data/speaking';
import type { SpeakingMaterial, WritingDraft, WritingMaterial, WritingSpeakingSummary } from './writingTypes';
export function useWritingMaterials() { return { items: writingSeed, loading: false }; }
export function useWritingMaterial(id: string) { const [draft, setDraft] = useState<WritingDraft>({ materialId: id, answer: '', updatedAt: '', submitted: false, submittedAt: null }); return { item: useMemo(() => writingSeed.find((item) => item.id === id) || null, [id]), draft, loading: false }; }
export function useWritingActions() { const [, setTick] = useState(0); return { saveDraft: async (_id: string, _answer: string) => setTick((value) => value + 1), submitWriting: async (_id: string, _answer: string) => setTick((value) => value + 1), saveSpeakingAttempt: async (_id: string, _rating: string[], _uri: string | null, _duration: number) => setTick((value) => value + 1) }; }
export function useWritingSpeakingSummary(): WritingSpeakingSummary { return { writingAttempts: 0, speakingAttempts: 0 }; }
export function useSpeakingMaterials() { return { items: speakingSeed, loading: false }; }
export function useSpeakingMaterial(id: string) { return { item: useMemo(() => speakingSeed.find((item) => item.id === id) || null, [id]), loading: false }; }
