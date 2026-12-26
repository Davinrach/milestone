import { useState } from 'react';
import { Modal } from '../components/Modal';
import { TaskStatusBadge } from '../components/StatusBadge';
import type { DashboardState, Milestone, Phase, TaskStatus } from '../types/thesis';
import { formatDateId } from '../utils/date';
import { computePhaseProgress } from '../utils/progress';

interface TimelineViewProps {
  state: DashboardState;
  onUpdatePhase: (phaseId: string, patch: Partial<Phase>) => void;
  onToggleChecklist: (phaseId: string, itemId: string) => void;
  onUpdateMilestone: (milestoneId: string, patch: Partial<Milestone>) => void;
}

export function TimelineView({
  state,
  onUpdatePhase,
  onToggleChecklist,
  onUpdateMilestone,
}: TimelineViewProps) {
  const [editingPhase, setEditingPhase] = useState<Phase | null>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [blockers, setBlockers] = useState('');

  const openPhaseEdit = (phase: Phase) => {
    setEditingPhase(phase);
    setStartDate(phase.startDate);
    setEndDate(phase.endDate);
    setBlockers(phase.blockers);
  };

  const handleSavePhase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPhase) return;
    onUpdatePhase(editingPhase.id, {
      startDate,
      endDate,
      blockers,
    });
    setEditingPhase(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="callout callout-blue">
        <strong>Catatan Jadwal:</strong> Rentang tanggal fase di bawah ini adalah target kerja pribadi (bukan jadwal resmi kampus). Tanggal untuk Sempro, Semhas, dan Sidang dapat diubah kapan saja setelah jadwal resmi program studi diterbitkan tanpa mengubah target akhir 18 Juni 2027 secara otomatis.
      </div>

      {/* Milestones Section */}
      <section className="surface" aria-labelledby="heading-milestones">
        <div className="section-header">
          <div>
            <h2 id="heading-milestones" className="section-title">
              Milestone Utama
            </h2>
            <p className="section-subtitle">
              Tonggak akademik seperti Sempro dan Semhas baru berstatus selesai setelah benar-benar dilaksanakan.
            </p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Milestone</th>
                <th>Target Tanggal</th>
                <th>Jenis Jadwal</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {state.milestones.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                      <strong>{m.title}</strong>
                      {m.isBoss && (
                        <span className={m.status === 'Selesai' ? 'badge badge-green' : 'badge badge-red'}>
                          {m.status === 'Selesai' ? 'Boss Dikalahkan' : m.bossTitle ?? 'Boss'}
                        </span>
                      )}
                    </div>
                    {m.notes && (
                      <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.125rem' }}>
                        {m.notes}
                      </p>
                    )}
                  </td>
                  <td className="tabular-nums">
                    <label htmlFor={`milestone-date-${m.id}`} className="sr-only">
                      Tanggal target {m.title}
                    </label>
                    <input
                      id={`milestone-date-${m.id}`}
                      type="date"
                      className="input"
                      style={{ width: 'auto', minHeight: '38px', padding: '0.25rem 0.5rem' }}
                      value={m.targetDate}
                      onChange={(e) => onUpdateMilestone(m.id, { targetDate: e.target.value })}
                    />
                  </td>
                  <td>
                    <span className={m.isOfficialSchedule ? 'badge badge-amber' : 'badge badge-neutral'}>
                      {m.isOfficialSchedule ? 'Menunggu Jadwal Resmi' : 'Target Pribadi'}
                    </span>
                  </td>
                  <td>
                    <label htmlFor={`milestone-status-${m.id}`} className="sr-only">
                      Status {m.title}
                    </label>
                    <select
                      id={`milestone-status-${m.id}`}
                      className="select"
                      style={{ width: 'auto', minHeight: '38px' }}
                      value={m.status}
                      onChange={(e) =>
                        onUpdateMilestone(m.id, {
                          status: e.target.value as Milestone['status'],
                        })
                      }
                    >
                      <option value="Belum dimulai">Belum dimulai</option>
                      <option value="Dikerjakan">Dikerjakan</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Chronological Phases */}
      <section aria-labelledby="heading-phases" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <h2 id="heading-phases" className="section-title">
            Detail Fase & Checklist (Januari - Juni 2027)
          </h2>
          <p className="section-subtitle">
            Setiap fase menampilkan progres tugas selesai, output yang diharapkan, serta checklist aktivitas.
          </p>
        </div>

        {state.phases.map((phase) => {
          const prog = computePhaseProgress(phase.id, state.tasks);
          return (
            <article key={phase.id} className="surface" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <h3 style={{ fontSize: '1.125rem' }}>
                      Fase {phase.order}: {phase.name}
                    </h3>
                    <TaskStatusBadge status={phase.status} />
                    {phase.isOfficialSchedule && (
                      <span className="badge badge-amber">Melibatkan Jadwal Resmi Kampus</span>
                    )}
                  </div>
                  <p className="tabular-nums" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {formatDateId(phase.startDate)} - {formatDateId(phase.endDate)}
                  </p>
                  <p style={{ fontSize: '0.9375rem', marginTop: '0.375rem' }}>{phase.description}</p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                  <label htmlFor={`phase-status-${phase.id}`} className="sr-only">
                    Ubah status fase {phase.name}
                  </label>
                  <select
                    id={`phase-status-${phase.id}`}
                    className="select"
                    style={{ width: 'auto', minHeight: '44px' }}
                    value={phase.status}
                    onChange={(e) => onUpdatePhase(phase.id, { status: e.target.value as TaskStatus })}
                  >
                    <option value="Belum dimulai">Belum dimulai</option>
                    <option value="Dikerjakan">Dikerjakan</option>
                    <option value="Menunggu">Menunggu</option>
                    <option value="Tertunda">Tertunda</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                  <button type="button" className="btn btn-sm" onClick={() => openPhaseEdit(phase)}>
                    Edit Tanggal & Hambatan
                  </button>
                </div>
              </div>

              {/* Phase Progress */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span>Progres tugas fase</span>
                  <span className="tabular-nums" style={{ fontWeight: 600 }}>
                    {prog.completedCount} / {prog.activeCount} tugas ({prog.percent}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
                </div>
              </div>

              <div className="grid-2col">
                <div className="surface-subtle">
                  <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>Output / Deliverable</h4>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', fontSize: '0.875rem' }}>
                    {phase.deliverables.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="surface-subtle">
                  <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>Checklist Fase</h4>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {phase.checklist.map((item) => (
                      <li key={item.id}>
                        <label
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                            fontSize: '0.875rem',
                            minHeight: '28px',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={item.done}
                            onChange={() => onToggleChecklist(phase.id, item.id)}
                            style={{ width: '18px', height: '18px', marginTop: '2px', flexShrink: 0 }}
                          />
                          <span style={{ textDecoration: item.done ? 'line-through' : 'none', color: item.done ? 'var(--text-secondary)' : 'var(--text-primary)' }}>
                            {item.label}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {phase.blockers && (
                <div className="callout callout-amber">
                  <strong style={{ fontSize: '0.875rem' }}>Catatan Hambatan Fase:</strong>
                  <p style={{ fontSize: '0.875rem' }}>{phase.blockers}</p>
                </div>
              )}
            </article>
          );
        })}
      </section>

      <Modal
        open={Boolean(editingPhase)}
        title={editingPhase ? `Edit Fase ${editingPhase.order}: ${editingPhase.name}` : ''}
        onClose={() => setEditingPhase(null)}
      >
        <form onSubmit={handleSavePhase} className="form-grid">
          <div className="grid-2col">
            <div className="field">
              <label htmlFor="edit-phase-start">Tanggal Mulai</label>
              <input
                id="edit-phase-start"
                type="date"
                className="input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="edit-phase-end">Tanggal Akhir</label>
              <input
                id="edit-phase-end"
                type="date"
                className="input"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="edit-phase-blockers">Catatan Hambatan (Opsional)</label>
            <textarea
              id="edit-phase-blockers"
              className="textarea"
              placeholder="Catat hambatan atau penyesuaian jadwal resmi di fase ini..."
              value={blockers}
              onChange={(e) => setBlockers(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <button type="button" className="btn" onClick={() => setEditingPhase(null)}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              Simpan Perubahan Fase
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
