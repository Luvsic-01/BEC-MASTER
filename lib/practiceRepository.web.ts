import { useMemo, useState } from 'react';
import { readingSeed } from '@/data/reading';
import { listeningSeed } from '@/data/listening';
import type { ListeningMaterial, PracticeSummary, ReadingMaterial } from './practiceTypes';
export function useReadingMaterials() { return { items: readingSeed, loading: false }; }
export function useReadingMaterial(id: string) { return { item: useMemo(() => readingSeed.find((item) => item.id === id) || null, [id]), loading: false }; }
export function useListeningMaterials() { return { items: listeningSeed, loading: false }; }
export function useListeningMaterial(id: string) { return { item: useMemo(() => listeningSeed.find((item) => item.id === id) || null, [id]), loading: false }; }
export function usePracticeActions() { const [, setTick] = useState(0); return { saveAttempt: async (_module: 'reading' | 'listening', _materialId: string, _answers: number[], _score: number, _total: number) => setTick((value) => value + 1), favoriteVocabulary: async (_wordId: string) => setTick((value) => value + 1) }; }
export function usePracticeSummary(): PracticeSummary { return { readingAttempts: 0, readingAccuracy: 0, listeningAttempts: 0, listeningAccuracy: 0 }; }
