import type { Priority, RiskStatus, TaskStatus } from '../types/thesis';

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
