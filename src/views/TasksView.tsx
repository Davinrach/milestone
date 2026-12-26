import { useMemo, useState } from 'react';
import { Modal } from '../components/Modal';
import { PriorityBadge, TaskStatusBadge, XpBadge } from '../components/StatusBadge';
import type { DashboardState, Priority, Task, TaskStatus } from '../types/thesis';
import { formatDateId, getTodayIso, isTaskOverdue } from '../utils/date';
import { computeXpStats } from '../utils/progress';

interface TasksViewProps {
  state: DashboardState;
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onUpdateTask: (taskId: string, patch: Partial<Task>) => void;
  onUpdateTaskStatus: (taskId: string, status: TaskStatus) => void;
  onDeleteTask: (taskId: string) => void;
}

export function TasksView({
  state,
  onAddTask,
  onUpdateTask,
  onUpdateTaskStatus,
  onDeleteTask,
}: TasksViewProps) {
  const todayIso = getTodayIso();
  const [phaseFilter, setPhaseFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [phaseId, setPhaseId] = useState(state.phases[0]?.id ?? 'phase-1');
  const [dueDate, setDueDate] = useState('2027-01-10');
  const [priority, setPriority] = useState<Priority>('Tinggi');
  const [status, setStatus] = useState<TaskStatus>('Belum dimulai');
  const [notes, setNotes] = useState('');
  const [excludedFromProgress, setExcludedFromProgress] = useState(false);
  const [excludeReason, setExcludeReason] = useState('');
  const [formError, setFormError] = useState('');

  const xpStats = useMemo(() => computeXpStats(state.tasks), [state.tasks]);

  const phaseMap = useMemo(
    () => Object.fromEntries(state.phases.map((p) => [p.id, p.name])),
    [state.phases]
  );

  const filteredTasks = useMemo(() => {
    return state.tasks
      .filter((t) => {
        if (phaseFilter !== 'all' && t.phaseId !== phaseFilter) return false;
        if (statusFilter !== 'all' && t.status !== statusFilter) return false;
        if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
        if (overdueOnly && !isTaskOverdue(t.dueDate, t.status, todayIso, t.excludedFromProgress)) {
          return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = t.title.toLowerCase().includes(q);
          const matchDesc = t.description.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc) return false;
        }
        return true;
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [state.tasks, phaseFilter, statusFilter, priorityFilter, overdueOnly, searchQuery, todayIso]);

  const openCreateModal = () => {
    setEditingTask(null);
    setTitle('');
    setDescription('');
    setPhaseId(state.phases[0]?.id ?? 'phase-1');
    setDueDate(todayIso);
    setPriority('Tinggi');
    setStatus('Belum dimulai');
    setNotes('');
    setExcludedFromProgress(false);
    setExcludeReason('');
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setPhaseId(task.phaseId);
    setDueDate(task.dueDate);
    setPriority(task.priority);
    setStatus(task.status);
    setNotes(task.notes ?? '');
    setExcludedFromProgress(Boolean(task.excludedFromProgress));
    setExcludeReason(task.excludeReason ?? '');
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('Nama tugas wajib diisi.');
      return;
    }
    if (excludedFromProgress && !excludeReason.trim()) {
      setFormError('Isi alasan jika tugas dikecualikan dari perhitungan progres.');
      return;
    }

    const payload: Omit<Task, 'id'> = {
      phaseId,
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      status,
      notes: notes.trim() || undefined,
      excludedFromProgress,
      excludeReason: excludedFromProgress ? excludeReason.trim() : undefined,
      completedAt: status === 'Selesai' ? editingTask?.completedAt ?? todayIso : undefined,
    };

    if (editingTask) {
      onUpdateTask(editingTask.id, payload);
    } else {
      onAddTask(payload);
    }
    setModalOpen(false);
  };

  const resetFilters = () => {
    setPhaseFilter('all');
    setStatusFilter('all');
    setPriorityFilter('all');
    setOverdueOnly(false);
    setSearchQuery('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <section className="surface" aria-labelledby="heading-tasks">
        <div className="section-header">
          <div>
            <h1 id="heading-tasks" className="section-title">
              Papan Quest & Daftar Tugas
            </h1>
            <p className="section-subtitle">
              Menampilkan {filteredTasks.length} dari {state.tasks.length} quest | Level {xpStats.level} ({xpStats.totalXp} XP). Menyelesaikan quest menambah XP, membatalkan status Selesai mengurangi XP yang sama.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={openCreateModal}>
            + Tambah Quest Baru
          </button>
        </div>

        {/* Filter Controls */}
        <div
          className="surface-subtle"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <div className="field">
            <label htmlFor="filter-search">Cari Tugas</label>
            <input
              id="filter-search"
              type="search"
              className="input"
              placeholder="Ketik nama tugas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="filter-phase">Fase</label>
            <select
              id="filter-phase"
              className="select"
              value={phaseFilter}
              onChange={(e) => setPhaseFilter(e.target.value)}
            >
              <option value="all">Semua Fase</option>
              {state.phases.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.order}. {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-status">Status</label>
            <select
              id="filter-status"
              className="select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Semua Status</option>
              <option value="Belum dimulai">Belum dimulai</option>
              <option value="Dikerjakan">Dikerjakan</option>
              <option value="Menunggu">Menunggu</option>
              <option value="Tertunda">Tertunda</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-priority">Prioritas</label>
            <select
              id="filter-priority"
              className="select"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="all">Semua Prioritas</option>
              <option value="Tinggi">Tinggi</option>
              <option value="Sedang">Sedang</option>
              <option value="Rendah">Rendah</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                minHeight: '44px',
                fontSize: '0.875rem',
                fontWeight: 600,
              }}
            >
              <input
                type="checkbox"
                checked={overdueOnly}
                onChange={(e) => setOverdueOnly(e.target.checked)}
                style={{ width: '18px', height: '18px' }}
              />
              Hanya terlambat
            </label>
          </div>
        </div>

        {/* Task List */}
        {filteredTasks.length === 0 ? (
          <div className="surface-subtle" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
              Tidak ada tugas yang cocok dengan filter saat ini.
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Atur ulang filter untuk melihat seluruh tugas atau tambahkan tugas baru.
            </p>
            <button type="button" className="btn btn-sm" onClick={resetFilters}>
              Reset Semua Filter
            </button>
          </div>
        ) : (
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {filteredTasks.map((task) => {
              const overdue = isTaskOverdue(
                task.dueDate,
                task.status,
                todayIso,
                task.excludedFromProgress
              );
              return (
                <li
                  key={task.id}
                  className="surface-subtle"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ flex: '1 1 340px', minWidth: 0 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.375rem' }}>
                      <TaskStatusBadge status={task.status} overdue={overdue} />
                      <PriorityBadge priority={task.priority} />
                      <XpBadge task={task} />
                      {task.excludedFromProgress && !task.isRestDay && (
                        <span className="badge badge-neutral">Dikecualikan dari progres</span>
                      )}
                      <span className="tabular-nums" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                        Tenggat: {formatDateId(task.dueDate)} | Fase: {phaseMap[task.phaseId] ?? '-'}
                      </span>
                    </div>

                    <strong style={{ fontSize: '1rem', display: 'block' }}>{task.title}</strong>
                    {task.description && (
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        {task.description}
                      </p>
                    )}
                    {task.notes && (
                      <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        Catatan: {task.notes}
                      </p>
                    )}
                    {task.excludedFromProgress && task.excludeReason && (
                      <p style={{ fontSize: '0.8125rem', color: 'var(--status-amber-text)', marginTop: '0.25rem' }}>
                        Alasan pengecualian: {task.excludeReason}
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                    <label htmlFor={`task-status-${task.id}`} className="sr-only">
                      Status tugas {task.title}
                    </label>
                    <select
                      id={`task-status-${task.id}`}
                      className="select"
                      style={{ width: 'auto', minWidth: '145px' }}
                      value={task.status}
                      onChange={(e) => onUpdateTaskStatus(task.id, e.target.value as TaskStatus)}
                    >
                      <option value="Belum dimulai">Belum dimulai</option>
                      <option value="Dikerjakan">Dikerjakan</option>
                      <option value="Menunggu">Menunggu</option>
                      <option value="Tertunda">Tertunda</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                    <button type="button" className="btn btn-sm" onClick={() => openEditModal(task)}>
                      Edit
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Add / Edit Task Modal */}
      <Modal
        open={modalOpen}
        title={editingTask ? 'Edit Detail Tugas' : 'Tambah Tugas Baru'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="form-grid">
          {formError && (
            <div className="callout callout-red" role="alert">
              {formError}
            </div>
          )}

          <div className="field">
            <label htmlFor="task-title">Nama Tugas</label>
            <input
              id="task-title"
              type="text"
              className="input"
              placeholder="Contoh: Uji enkripsi AES-256-GCM 1.000 data"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="task-desc">Deskripsi</label>
            <textarea
              id="task-desc"
              className="textarea"
              placeholder="Jelaskan ruang lingkup pekerjaan atau hasil yang diharapkan..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid-2col">
            <div className="field">
              <label htmlFor="task-phase">Fase Terkait</label>
              <select
                id="task-phase"
                className="select"
                value={phaseId}
                onChange={(e) => setPhaseId(e.target.value)}
              >
                {state.phases.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.order}. {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="task-due">Tenggat</label>
              <input
                id="task-due"
                type="date"
                className="input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-2col">
            <div className="field">
              <label htmlFor="task-priority">Prioritas</label>
              <select
                id="task-priority"
                className="select"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
              >
                <option value="Tinggi">Tinggi</option>
                <option value="Sedang">Sedang</option>
                <option value="Rendah">Rendah</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="task-status-modal">Status</label>
              <select
                id="task-status-modal"
                className="select"
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
              >
                <option value="Belum dimulai">Belum dimulai</option>
                <option value="Dikerjakan">Dikerjakan</option>
                <option value="Menunggu">Menunggu</option>
                <option value="Tertunda">Tertunda</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="task-notes">Catatan / Referensi (Opsional)</label>
            <input
              id="task-notes"
              type="text"
              className="input"
              placeholder="Link draf, catatan dosen, atau referensi..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="surface-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={excludedFromProgress}
                onChange={(e) => setExcludedFromProgress(e.target.checked)}
                style={{ width: '18px', height: '18px' }}
              />
              Kecualikan tugas ini dari perhitungan progres (dibatalkan / tidak relevan)
            </label>
            {excludedFromProgress && (
              <div className="field">
                <label htmlFor="task-exclude-reason">Alasan Pengecualian</label>
                <input
                  id="task-exclude-reason"
                  type="text"
                  className="input"
                  placeholder="Contoh: Diganti oleh jalur Plan B2"
                  value={excludeReason}
                  onChange={(e) => setExcludeReason(e.target.value)}
                />
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            {editingTask ? (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  onDeleteTask(editingTask.id);
                  setModalOpen(false);
                }}
              >
                Hapus Tugas
              </button>
            ) : (
              <span />
            )}

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="button" className="btn" onClick={() => setModalOpen(false)}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                {editingTask ? 'Simpan Perubahan' : 'Tambah Tugas'}
              </button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
