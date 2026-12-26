import { TaskStatusBadge } from './StatusBadge';
import type { DashboardState, NavSection } from '../types/thesis';
import { formatDateShortId } from '../utils/date';
import { computeBadges, computePhaseProgress, computeXpStats } from '../utils/progress';

interface AdventureMapProps {
  state: DashboardState;
  activePhaseId: string | undefined;
  onNavigate: (section: NavSection) => void;
}

/**
 * Original geometric academic explorer emblem representing the student's current position.
 */
function ExplorerAvatarSvg() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <polygon points="12,5 15,13 12,11 9,13" fill="currentColor" />
      <circle cx="12" cy="15.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function BossEmblemSvg({ defeated }: { defeated: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3L4 7v5c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V7l-8-4z"
        stroke="currentColor"
        strokeWidth="2"
        fill={defeated ? 'currentColor' : 'none'}
        fillOpacity={defeated ? 0.2 : 0}
      />
      {defeated && (
        <path
          d="M8.5 12.5l2.2 2.2 4.8-4.8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function BadgeSealSvg({ unlocked }: { unlocked: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="10"
        r="6"
        stroke="currentColor"
        strokeWidth="2"
        fill={unlocked ? 'currentColor' : 'none'}
        fillOpacity={unlocked ? 0.2 : 0}
      />
      <path d="M9 15l-1 6 4-2 4 2-1-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function AdventureMap({ state, activePhaseId, onNavigate }: AdventureMapProps) {
  const xp = computeXpStats(state.tasks);
  const bosses = state.milestones.filter((m) => m.isBoss);
  const badges = computeBadges(state.tasks, state.milestones);
  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const isPlanB = state.project.currentPlan !== 'A';

  return (
    <section className="surface" aria-labelledby="heading-world-map">
      <div className="section-header">
        <div>
          <h2 id="heading-world-map" className="section-title">
            Peta Dunia: Petualangan Skripsi
          </h2>
          <p className="section-subtitle">
            8 wilayah fase berurutan, status Boss akademik, dan lencana pencapaian. Tanpa hukuman penalti XP atau hangus streak; hari istirahat sah.
          </p>
        </div>

        {/* XP & Level Summary */}
        <div
          className="surface-subtle"
          style={{
            minWidth: '240px',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.375rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem' }}>
            <strong className="tabular-nums" style={{ fontSize: '1rem' }}>
              Level {xp.level}
            </strong>
            <span className="tabular-nums" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--accent-text)' }}>
              {xp.totalXp} XP
            </span>
          </div>
          <div className="progress-track" aria-label={`XP menuju level ${xp.level + 1}`}>
            <div className="progress-fill" style={{ width: `${xp.levelPercent}%` }} />
          </div>
          <p className="tabular-nums" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            {xp.currentLevelXp}/100 XP ke Level {xp.level + 1} (XP hanya hiburan; progres resmi tetap per fase)
          </p>
        </div>
      </div>

      {/* 8 Regions Map */}
      <div className="world-map-grid">
        {state.phases.map((phase) => {
          const prog = computePhaseProgress(phase.id, state.tasks);
          const isCurrent = phase.id === activePhaseId;
          const isDone = phase.status === 'Selesai';
          return (
            <div
              key={phase.id}
              className={`region-node ${isCurrent ? 'region-node-active' : ''} ${isDone ? 'region-node-done' : ''}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span className="tabular-nums" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  Wilayah {phase.order}/8
                </span>
                <TaskStatusBadge status={phase.status} />
              </div>

              {isCurrent && (
                <div className="avatar-pill">
                  <ExplorerAvatarSvg />
                  <span>Posisi Anda</span>
                </div>
              )}

              <div>
                <strong style={{ fontSize: '0.9375rem', display: 'block' }}>{phase.name}</strong>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block' }}>
                  {phase.regionName}
                </span>
                <span className="tabular-nums" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  {formatDateShortId(phase.startDate)} - {formatDateShortId(phase.endDate)}
                </span>
              </div>

              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
              </div>
              <span className="tabular-nums" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                {prog.completedCount}/{prog.activeCount} quest ({prog.percent}%)
              </span>
            </div>
          );
        })}
      </div>

      {/* Alternate Route (Plan B) Branch */}
      <div className={`alt-route-branch ${isPlanB ? 'alt-route-branch-active' : ''}`}>
        <div>
          <strong style={{ fontSize: '0.875rem', display: 'block' }}>
            Rute Alternatif di Peta: Plan B1 (Objek Alternatif) / Plan B2 (Perubahan Pendekatan)
          </strong>
          <p style={{ fontSize: '0.8125rem', marginTop: '0.125rem' }}>
            {isPlanB
              ? `Aktif sekarang: Plan ${state.project.currentPlan}. Alasan: ${state.project.planActivationReason || 'Tercatat di Plan B & Risks'}`
              : 'Status: Siaga (tidak aktif). Rute alternatif hanya aktif setelah dikonfirmasi oleh pengguna.'}
          </p>
        </div>
        <button type="button" className="btn btn-sm" onClick={() => onNavigate('planb')}>
          Lihat Rute Plan B
        </button>
      </div>

      {/* Bosses & Badges Row */}
      <div className="grid-2col" style={{ marginTop: '1rem' }}>
        <div className="surface-subtle">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.625rem' }}>
            <h3 style={{ fontSize: '0.9375rem' }}>Boss Akademik (3 Tahap Ujian)</h3>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('timeline')}>
              Perbarui Status Boss
            </button>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {bosses.map((boss) => {
              const defeated = boss.status === 'Selesai';
              return (
                <li
                  key={boss.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.875rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: defeated ? 'var(--status-green-text)' : 'var(--text-secondary)', display: 'inline-flex' }}>
                      <BossEmblemSvg defeated={defeated} />
                    </span>
                    <div>
                      <strong>{boss.bossTitle ?? boss.title}</strong>
                      <span className="tabular-nums" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        Target: {formatDateShortId(boss.targetDate)}
                      </span>
                    </div>
                  </div>
                  <span className={defeated ? 'badge badge-green' : 'badge badge-neutral'}>
                    {defeated ? 'Tuntas Dilaksanakan' : boss.status}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="surface-subtle">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.625rem' }}>
            <h3 style={{ fontSize: '0.9375rem' }}>
              Lencana Pencapaian ({unlockedCount}/{badges.length})
            </h3>
          </div>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.5rem' }}>
            {badges.map((badge) => (
              <li
                key={badge.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  padding: '0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: badge.unlocked ? 'var(--status-green-bg)' : 'var(--bg-surface)',
                  color: badge.unlocked ? 'var(--status-green-text)' : 'var(--text-secondary)',
                  fontSize: '0.8125rem',
                }}
              >
                <span style={{ marginTop: '2px', flexShrink: 0 }}>
                  <BadgeSealSvg unlocked={badge.unlocked} />
                </span>
                <div>
                  <strong style={{ display: 'block', color: badge.unlocked ? 'var(--status-green-text)' : 'var(--text-primary)' }}>
                    {badge.name}
                  </strong>
                  <span>{badge.unlocked ? 'Terbuka' : badge.criteria}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
