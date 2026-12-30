import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Role } from './validation.ts';

/**
 * Phase 1 only: lets you walk through each role's screens without an account.
 * Held in memory, grants no data access. Phase 2 replaces this with Supabase Auth.
 */
type Preview = { role: Role | null; setRole: (role: Role | null) => void };
const PreviewContext = createContext<Preview | null>(null);

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(null);
  return <PreviewContext value={{ role, setRole }}>{children}</PreviewContext>;
}

export function usePreview() {
  const value = useContext(PreviewContext);
  if (!value) throw new Error('usePreview must be used inside PreviewProvider');
  return value;
}
