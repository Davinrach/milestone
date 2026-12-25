import type { Phase, Task } from '../types/thesis';

export interface PhaseProgress {
  phaseId: string;
  completedCount: number;
  activeCount: number;
  excludedCount: number;
  percent: number;
}

export function computePhaseProgress(phaseId: string, tasks: Task[]): PhaseProgress {
  const phaseTasks = tasks.filter((t) => t.phaseId === phaseId);
  const activeTasks = phaseTasks.filter((t) => !t.excludedFromProgress);
  const completedCount = activeTasks.filter((t) => t.status === 'Selesai').length;
  const activeCount = activeTasks.length;
  const excludedCount = phaseTasks.length - activeCount;
  const percent = activeCount === 0 ? 0 : Math.round((completedCount / activeCount) * 100);

  return {
    phaseId,
    completedCount,
    activeCount,
    excludedCount,
    percent,
  };
}

/**
 * Equal-weight average across all phases (PRD Section 12):
 * A phase that has not started contributes 0% regardless of the current date.
 */
export function computeOverallProgress(phases: Phase[], tasks: Task[]): number {
  if (phases.length === 0) return 0;
  const sum = phases.reduce((acc, phase) => acc + computePhaseProgress(phase.id, tasks).percent, 0);
  return Math.round(sum / phases.length);
}
