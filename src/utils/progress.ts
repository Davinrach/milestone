import type { Milestone, Phase, Priority, Task } from '../types/thesis';

export interface PhaseProgress {
  phaseId: string;
  completedCount: number;
  activeCount: number;
  excludedCount: number;
  percent: number;
}

export const XP_BY_PRIORITY: Record<Priority, number> = {
  Tinggi: 30,
  Sedang: 20,
  Rendah: 10,
};

export const XP_PER_LEVEL = 100;

export function getTaskXp(task: Task): number {
  if (task.isRestDay || task.excludedFromProgress) return 0;
  return XP_BY_PRIORITY[task.priority] ?? 10;
}

/**
 * Deterministic XP calculation (PRD v1.1 Section 10 & 14):
 * - Tinggi = 30 XP, Sedang = 20 XP, Rendah = 10 XP.
 * - Completing a quest adds its XP; un-completing it subtracts the exact same XP.
 * - No XP penalty for overdue tasks or rest days.
 * - XP is entertainment only; official progress stays based on completed tasks per phase.
 */
export function computeXpStats(tasks: Task[]) {
  const totalXp = tasks.reduce((sum, task) => {
    if (task.status !== 'Selesai') return sum;
    return sum + getTaskXp(task);
  }, 0);

  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const currentLevelXp = totalXp % XP_PER_LEVEL;
  const xpToNextLevel = XP_PER_LEVEL - currentLevelXp;
  const levelPercent = Math.round((currentLevelXp / XP_PER_LEVEL) * 100);

  return {
    totalXp,
    level,
    currentLevelXp,
    xpToNextLevel,
    levelPercent,
  };
}

export interface AchievementBadge {
  id: string;
  name: string;
  criteria: string;
  unlocked: boolean;
}

export function computeBadges(tasks: Task[], milestones: Milestone[]): AchievementBadge[] {
  const isTaskDone = (id: string) => tasks.some((t) => t.id === id && t.status === 'Selesai');
  const isMilestoneDone = (id: string) =>
    milestones.some((m) => m.id === id && m.status === 'Selesai');

  return [
    {
      id: 'badge-surat',
      name: 'Surat Terkirim',
      criteria: 'Antar surat izin ke SMK Barunawati Surabaya',
      unlocked: isTaskDone('t-3') || isMilestoneDone('m-1'),
    },
    {
      id: 'badge-observasi',
      name: 'Observasi Perdana',
      criteria: 'Selesaikan observasi awal alur SPMB di sekolah',
      unlocked: isTaskDone('t-12'),
    },
    {
      id: 'badge-proposal',
      name: 'Proposal Siap',
      criteria: 'Draft Bab I sampai III siap konsultasi',
      unlocked: isMilestoneDone('m-2') || (isTaskDone('t-15') && isTaskDone('t-16') && isTaskDone('t-17')),
    },
    {
      id: 'badge-sempro',
      name: 'Penakluk Sempro',
      criteria: 'Selesaikan Boss 1: Seminar Proposal',
      unlocked: isMilestoneDone('m-3'),
    },
    {
      id: 'badge-prototipe',
      name: 'Prototipe Terenkripsi',
      criteria: 'Selesaikan prototipe AES-256-GCM + HMAC-SHA256',
      unlocked: isMilestoneDone('m-4'),
    },
    {
      id: 'badge-semhas',
      name: 'Penakluk Semhas',
      criteria: 'Selesaikan Boss 2: Seminar Hasil',
      unlocked: isMilestoneDone('m-5'),
    },
    {
      id: 'badge-sidang',
      name: 'Tuntas Skripsi',
      criteria: 'Selesaikan Boss 3: Sidang Akhir & Administrasi',
      unlocked: isMilestoneDone('m-6'),
    },
  ];
}

export function computePhaseProgress(phaseId: string, tasks: Task[]): PhaseProgress {
  const phaseTasks = tasks.filter((t) => t.phaseId === phaseId);
  const activeTasks = phaseTasks.filter((t) => !t.excludedFromProgress && !t.isRestDay);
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
