import type { PropsWithChildren } from 'react';
// TypeScript fallback; Metro selects the .native.tsx implementation on iOS.
export function DatabaseProvider({ children }: PropsWithChildren) { return children; }
