import type { Priority, RiskStatus, Task, TaskStatus } from '../types/thesis';
import { getTaskXp } from '../utils/progress';

export function TaskStatusBadge({ status, overdue }: { status: TaskStatus; overdue?: boolean }) {
  if (overdue && status !== 'Selesai') {
    return <span className="badge badge-red">Terlambat</span>;
  }
  switch (status) {
    case 'Belum dimulai':
      return <span className="badge badge-neutral">Belum dimulai</span>;
    case 'Dikerjakan':
      return <span className="badge badge-blue">Dikerjakan</span>;
    case 'Menunggu':
      return <span className="badge badge-amber">Menunggu</span>;
    case 'Tertunda':
      return <span className="badge badge-red">Tertunda</span>;
    case 'Selesai':
      return <span className="badge badge-green">Selesai</span>;
  }
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  switch (priority) {
    case 'Tinggi':
      return <span className="badge badge-red">Prioritas Tinggi</span>;
    case 'Sedang':
      return <span className="badge badge-amber">Prioritas Sedang</span>;
    case 'Rendah':
      return <span className="badge badge-neutral">Prioritas Rendah</span>;
  }
}

export function XpBadge({ task }: { task: Task }) {
  if (task.isRestDay) {
    return <span className="badge badge-neutral">Hari Istirahat (0 XP)</span>;
  }
  const xp = getTaskXp(task);
  if (xp === 0) {
    return <span className="badge badge-neutral">0 XP</span>;
  }
  return <span className="badge badge-blue tabular-nums">{xp} XP</span>;
}

export function RiskStatusBadge({ status }: { status: RiskStatus }) {
  switch (status) {
    case 'Dipantau':
      return <span className="badge badge-blue">Dipantau</span>;
    case 'Terjadi':
      return <span className="badge badge-red">Terjadi</span>;
    case 'Ditangani':
      return <span className="badge badge-amber">Ditangani</span>;
    case 'Ditutup':
      return <span className="badge badge-green">Ditutup</span>;
  }
}
