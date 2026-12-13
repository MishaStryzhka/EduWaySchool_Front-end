import type { Lesson } from './course';
type Identity = Pick<Lesson, 'id' | 'version' | 'slug'>;
export type Step = 0 | 1 | 2 | 3;
type Progress = {
  id: string;
  version: number;
  step: Step;
  status: 'active' | 'completed';
  attempts: number;
  completions: number;
  lastActivity: number;
};
const key = (l: Identity) => `eduway:progress:${l.id}:v${l.version}`;
const validCount = (n: number) => Number.isSafeInteger(n) && n >= 0;

export function readProgress(l: Identity): Progress | null {
  try {
    const raw = localStorage.getItem(key(l));
    if (raw) {
      const p: Progress = JSON.parse(raw);
      if (
        p.id !== l.id ||
        p.version !== l.version ||
        ![0, 1, 2, 3].includes(p.step) ||
        ![p.attempts, p.completions, p.lastActivity].every(validCount) ||
        p.status !== (p.step === 3 ? 'completed' : 'active') ||
        (p.step === 3 && !p.completions)
      )
        return null;
      return p;
    }
    if (l.version !== 1) return null;
    const old = localStorage.getItem(`eduway:${l.slug}:v1`);
    if (old === null || !/^[0-3]$/.test(old)) return null;
    return saveProgress(l, Number(old) as Step, null);
  } catch {
    return null;
  }
}

export function saveProgress(
  l: Identity,
  step: Step,
  previous: Progress | null,
  attempt = false
): Progress {
  const data: Progress = {
    id: l.id,
    version: l.version,
    step,
    status: step === 3 ? 'completed' : 'active',
    attempts: (previous?.attempts ?? 0) + Number(attempt),
    completions:
      (previous?.completions ?? 0) + Number(step === 3 && previous?.step !== 3),
    lastActivity: Date.now(),
  };
  try {
    localStorage.setItem(key(l), JSON.stringify(data));
  } catch {
    /* Learning remains available without storage. */
  }
  return data;
}
