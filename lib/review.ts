export type ReviewAction = 'known' | 'unknown' | 'fuzzy';
export type ReviewState = { intervalDays: number; ease: number; correctCount: number; wrongCount: number; streak: number };
export function nextReview(state: ReviewState, action: ReviewAction, now = new Date()) {
  const isKnown = action === 'known';
  const isFuzzy = action === 'fuzzy';
  const intervalDays = isKnown ? Math.max(3, Math.round(state.intervalDays * state.ease)) : isFuzzy ? 1 : 0;
  const ease = isKnown ? Math.min(3, state.ease + 0.05) : Math.max(1.3, state.ease - (isFuzzy ? 0.15 : 0.25));
  const next = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
  return { intervalDays, ease, correctCount: state.correctCount + (isKnown ? 1 : 0), wrongCount: state.wrongCount + (isKnown ? 0 : 1), streak: isKnown ? state.streak + 1 : 0, nextReviewAt: next.toISOString(), status: isKnown && state.streak >= 2 ? 'mastered' : 'learning' as const };
}
