import { PriorityBadge, RiskStatusBadge, TaskStatusBadge } from '../components/StatusBadge';
import type { DashboardState, NavSection, Priority, TaskStatus } from '../types/thesis';
import { daysBetween, formatDateId, formatDateShortId, getTodayIso, isTaskOverdue } from '../utils/date';
import { computeOverallProgress, computePhaseProgress } from '../utils/progress';

interface OverviewViewProps {
  state: DashboardState;
  onNavigate: (section: NavSection) => void;
  onUpdateTaskStatus: (taskId: string, status: TaskStatus) => void;
  onConfirmTitle: () => void;
}

const PRIORITY_WEIGHT: Record<Priority, number> = {
  Tinggi: 0,
  Sedang: 1,
  Rendah: 2,
};

export function OverviewView({
  state,
  onNavigate,
  onUpdateTaskStatus,
  onConfirmTitle,
}: OverviewViewProps) {
  const todayIso = getTodayIso();
  const daysRemaining = daysBetween(todayIso, state.project.targetEndDate);
  const overallProgress = computeOverallProgress(state.phases, state.tasks);

  const activePhase =
    state.phases.find((p) => p.status === 'Dikerjakan') ??
    state.phases.find((p) => p.status !== 'Selesai') ??
    state.phases[0];

  const nextMilestone = state.milestones.find((m) => m.status !== 'Selesai');

  const activeTasks = state.tasks.filter((t) => !t.excludedFromProgress && t.status !== 'Selesai');
  const overdueTasks = activeTasks.filter((t) => isTaskOverdue(t.dueDate, t.status, todayIso));

  const topThreeTasks = [...activeTasks]
    .sort((a, b) => {
      if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      return PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
    })
    .slice(0, 3);

  const activeRisks = state.risks.filter((r) => r.status === 'Dipantau' || r.status === 'Terjadi');
  const pendingTriggers = state.planBTriggers.filter((pb) => !pb.resolved);
  const latestReview = state.weeklyReviews[0];

  const phaseNameById = Object.fromEntries(state.phases.map((p) => [p.id, p.name]));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {!state.project.titleConfirmedWithAdvisor && (
        <div className="callout callout-amber" role="status">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center' }}>
            <div>
              <strong>Catatan Penyelarasan Judul:</strong> Judul pada surat izin masih lebih umum daripada judul kerja penelitian. Konfirmasikan kesesuaian judul kepada dosen pembimbing sebelum proposal difinalisasi.
            </div>
            <button type="button" className="btn btn-sm" onClick={onConfirmTitle}>
              Tandai Sudah Dikonfirmasi
            </button>
          </div>
        </div>
      )}

      {/* Primary Focus: Thesis Progress & Target */}
      <section className="grid-overview-top" aria-label="Ringkasan posisi skripsi">
        <div className="surface" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Posisi Pengerjaan Skripsi
            </p>
            <h1 style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.625rem)', marginTop: '0.25rem' }}>
              {state.project.shortTitle}
            </h1>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '0.375rem' }}>
              Objek: {state.project.caseStudy} | Jalur aktif: Plan {state.project.currentPlan}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
              <span style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                Progres Keseluruhan (8 Fase)
              </span>
              <span className="tabular-nums" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-text)' }}>
                {overallProgress}%
              </span>
            </div>
            <div className="progress-track" role="progressbar" aria-valuenow={overallProgress} aria-valuemin={0} aria-valuemax={100} aria-label="Progres keseluruhan skripsi">
              <div className="progress-fill" style={{ width: `${overallProgress}%` }} />
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Dihitung dari rata-rata progres tugas selesai di setiap fase (bukan dari berlalunya tanggal).
            </p>
          </div>
        </div>

        <div className="surface" style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Target Akhir</span>
            <span className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.0625rem' }}>
              {formatDateId(state.project.targetEndDate)}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Sisa Waktu</span>
            <span className="tabular-nums" style={{ fontWeight: 700 }}>
              {daysRemaining >= 0 ? `${daysRemaining} hari lagi` : `Lewat ${Math.abs(daysRemaining)} hari`}
            </span>
          </div>
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block' }}>Fase Aktif</span>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.25rem' }}>
              <strong>{activePhase ? `${activePhase.order}. ${activePhase.name}` : '-'}</strong>
              {activePhase && <TaskStatusBadge status={activePhase.status} />}
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block' }}>Milestone Berikutnya</span>
            <div style={{ marginTop: '0.25rem' }}>
              <strong>{nextMilestone ? nextMilestone.title : 'Semua milestone selesai'}</strong>
              {nextMilestone && (
                <p className="tabular-nums" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  Target: {formatDateId(nextMilestone.targetDate)} {nextMilestone.isOfficialSchedule ? '(Menunggu jadwal resmi)' : '(Target pribadi)'}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Overdue Warning */}
      {overdueTasks.length > 0 && (
        <div className="callout callout-red" role="alert">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <div>
              <strong>Perhatian: {overdueTasks.length} tugas melewati tenggat.</strong> Tugas terdekat yang terlambat: {overdueTasks[0].title} (tenggat {formatDateId(overdueTasks[0].dueDate)}).
            </div>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('tasks')}>
              Lihat Daftar Tugas
            </button>
          </div>
        </div>
      )}

      {/* Next 3 Priority Tasks */}
      <section className="surface" aria-labelledby="heading-next-tasks">
        <div className="section-header">
          <div>
            <h2 id="heading-next-tasks" className="section-title">
              Tiga Tugas Terpenting Berikutnya
            </h2>
            <p className="section-subtitle">
              Diurutkan berdasarkan tenggat terdekat dan tingkat prioritas.
            </p>
          </div>
          <button type="button" className="btn btn-sm" onClick={() => onNavigate('tasks')}>
            Kelola Semua Tugas ({activeTasks.length} aktif)
          </button>
        </div>

        {topThreeTasks.length === 0 ? (
          <div className="surface-subtle">
            <p>Semua tugas aktif saat ini sudah selesai. Anda dapat menambah tugas baru atau meninjau fase berikutnya di menu Tasks.</p>
          </div>
        ) : (
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {topThreeTasks.map((task) => {
              const overdue = isTaskOverdue(task.dueDate, task.status, todayIso);
              return (
                <li
                  key={task.id}
                  className="surface-subtle"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ minWidth: '220px', flex: '1 1 320px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <TaskStatusBadge status={task.status} overdue={overdue} />
                      <PriorityBadge priority={task.priority} />
                      <span className="tabular-nums" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                        Tenggat: {formatDateId(task.dueDate)} | Fase: {phaseNameById[task.phaseId] ?? '-'}
                      </span>
                    </div>
                    <strong style={{ fontSize: '1rem', display: 'block' }}>{task.title}</strong>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.125rem' }}>
                      {task.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <label htmlFor={`quick-status-${task.id}`} className="sr-only">
                      Ubah status {task.title}
                    </label>
                    <select
                      id={`quick-status-${task.id}`}
                      className="select"
                      style={{ width: 'auto', minWidth: '150px' }}
                      value={task.status}
                      onChange={(e) => onUpdateTaskStatus(task.id, e.target.value as TaskStatus)}
                    >
                      <option value="Belum dimulai">Belum dimulai</option>
                      <option value="Dikerjakan">Dikerjakan</option>
                      <option value="Menunggu">Menunggu</option>
                      <option value="Tertunda">Tertunda</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Compact Timeline Strip */}
      <section className="surface" aria-labelledby="heading-compact-timeline">
        <div className="section-header">
          <div>
            <h2 id="heading-compact-timeline" className="section-title">
              Ringkasan Timeline (Des 2026 - Jun 2027)
            </h2>
            <p className="section-subtitle">
              Target kerja pribadi per fase; jadwal sempro, semhas, dan sidang dapat disesuaikan di menu Timeline.
            </p>
          </div>
          <button type="button" className="btn btn-sm" onClick={() => onNavigate('timeline')}>
            Buka Detail Fase
          </button>
        </div>

        <div className="grid-3col">
          {state.phases.map((phase) => {
            const prog = computePhaseProgress(phase.id, state.tasks);
            return (
              <div key={phase.id} className="surface-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <strong style={{ fontSize: '0.9375rem' }}>
                    {phase.order}. {phase.name}
                  </strong>
                  <TaskStatusBadge status={phase.status} />
                </div>
                <p className="tabular-nums" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  {formatDateShortId(phase.startDate)} - {formatDateShortId(phase.endDate)}
                </p>
                <div className="progress-track" aria-label={`Progres fase ${phase.name}`}>
                  <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
                </div>
                <p className="tabular-nums" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  {prog.completedCount} dari {prog.activeCount} tugas selesai ({prog.percent}%)
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Plan B & Risks + Latest Weekly Review */}
      <div className="grid-2col">
        <section className="surface" aria-labelledby="heading-planb-risk">
          <div className="section-header">
            <div>
              <h2 id="heading-planb-risk" className="section-title">
                Jalur Plan A/B & Risiko
              </h2>
              <p className="section-subtitle">
                Jalur aktif: <strong>Plan {state.project.currentPlan}</strong> ({state.project.currentPlan === 'A' ? 'SMK Barunawati Surabaya' : state.project.currentPlan === 'B1' ? 'Objek Alternatif' : 'Perubahan Pendekatan'})
              </p>
            </div>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('planb')}>
              Kelola Plan B & Risiko
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {pendingTriggers.length > 0 && (
              <div className="surface-subtle">
                <strong style={{ fontSize: '0.875rem', display: 'block', marginBottom: '0.25rem' }}>
                  Pemicu Evaluasi Plan B Terdekat:
                </strong>
                <p className="tabular-nums" style={{ fontSize: '0.875rem' }}>
                  {formatDateId(pendingTriggers[0].checkDate)}: {pendingTriggers[0].condition} ({pendingTriggers[0].action})
                </p>
              </div>
            )}

            <div>
              <strong style={{ fontSize: '0.875rem', display: 'block', marginBottom: '0.5rem' }}>
                Risiko Aktif ({activeRisks.length})
              </strong>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {activeRisks.slice(0, 3).map((risk) => (
                  <li key={risk.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <span>{risk.title}</span>
                    <RiskStatusBadge status={risk.status} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="surface" aria-labelledby="heading-weekly-summary">
          <div className="section-header">
            <div>
              <h2 id="heading-weekly-summary" className="section-title">
                Evaluasi Mingguan Terakhir
              </h2>
              <p className="section-subtitle">
                Memantau hambatan lebih awal agar target 18 Juni 2027 tetap terjaga.
              </p>
            </div>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('notes')}>
              Isi Evaluasi
            </button>
          </div>

          {!latestReview ? (
            <div className="surface-subtle">
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
                Belum ada evaluasi mingguan yang dicatat. Gunakan menu Research Notes untuk mengisi evaluasi minggu pertama Anda.
              </p>
            </div>
          ) : (
            <div className="surface-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
              <strong className="tabular-nums">
                Minggu {formatDateShortId(latestReview.weekStart)} - {formatDateId(latestReview.weekEnd)}
              </strong>
              <p><strong>Selesai:</strong> {latestReview.completedWork}</p>
              <p><strong>Hambatan:</strong> {latestReview.blockers || 'Tidak ada catatan hambatan'}</p>
              <p><strong>3 Target Minggu Depan:</strong> {latestReview.nextWeekPriorities}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
