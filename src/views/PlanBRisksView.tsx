import { useState } from 'react';
import { Modal } from '../components/Modal';
import { RiskStatusBadge } from '../components/StatusBadge';
import type { DashboardState, PlanId, Risk, RiskLevel, RiskStatus } from '../types/thesis';
import { formatDateId, getTodayIso } from '../utils/date';

interface PlanBRisksViewProps {
  state: DashboardState;
  onSetActivePlan: (plan: PlanId, reason: string) => void;
  onToggleTrigger: (triggerId: string) => void;
  onAddRisk: (risk: Omit<Risk, 'id'>) => void;
  onUpdateRisk: (riskId: string, patch: Partial<Risk>) => void;
}

const PLAN_DETAILS: Array<{
  id: PlanId;
  title: string;
  subtitle: string;
  steps: string[];
}> = [
  {
    id: 'A',
    title: 'Plan A: SMK Barunawati Surabaya',
    subtitle: 'Jalur utama penelitian sesuai surat izin awal.',
    steps: [
      'Menyerahkan surat izin dan mendapatkan konfirmasi sekolah.',
      'Melakukan observasi alur SPMB dan wawancara panitia.',
      'Memvalidasi kebutuhan sistem tanpa meminta data pribadi siswa asli.',
      'Membangun dan menguji prototipe AES-256-GCM + HMAC-SHA256 sesuai rancangan.',
    ],
  },
  {
    id: 'B1',
    title: 'Plan B1: Objek Sekolah Alternatif',
    subtitle: 'Diaktifkan jika sekolah utama tidak memberikan izin/akses observasi.',
    steps: [
      'Mencari sekolah alternatif dengan alur SPMB yang relevan.',
      'Memastikan kesediaan objek secara tertulis.',
      'Mengurus surat izin penelitian baru.',
      'Menyesuaikan deskripsi studi kasus dan validasi kebutuhan sistem.',
    ],
  },
  {
    id: 'B2',
    title: 'Plan B2: Perubahan Pendekatan',
    subtitle: 'Diaktifkan hanya setelah konsultasi dan persetujuan dosen pembimbing.',
    steps: [
      'Mendiskusikan kendala objek dan opsi perubahan pendekatan dengan pembimbing.',
      'Mempertahankan fokus perlindungan NIK dan Nomor KK jika disetujui.',
      'Menggunakan data sintetis untuk validasi dan pengujian prototipe.',
      'Menyesuaikan judul, rumusan masalah, metode, dan validasi kebutuhan sesuai arahan pembimbing.',
    ],
  },
];

export function PlanBRisksView({
  state,
  onSetActivePlan,
  onToggleTrigger,
  onAddRisk,
  onUpdateRisk,
}: PlanBRisksViewProps) {
  const [planModalTarget, setPlanModalTarget] = useState<PlanId | null>(null);
  const [planReason, setPlanReason] = useState('');
  const [planError, setPlanError] = useState('');

  const [riskModalOpen, setRiskModalOpen] = useState(false);
  const [riskTitle, setRiskTitle] = useState('');
  const [riskDesc, setRiskDesc] = useState('');
  const [riskProb, setRiskProb] = useState<RiskLevel>('Sedang');
  const [riskImpact, setRiskImpact] = useState<RiskLevel>('Tinggi');
  const [riskMitigation, setRiskMitigation] = useState('');
  const [riskTriggerDate, setRiskTriggerDate] = useState(getTodayIso());

  const openPlanSwitch = (target: PlanId) => {
    setPlanModalTarget(target);
    setPlanReason(target === 'A' ? '' : state.project.planActivationReason);
    setPlanError('');
  };

  const handleConfirmPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planModalTarget) return;
    if (planModalTarget !== 'A' && !planReason.trim()) {
      setPlanError('Catat alasan aktivasi Plan B sebelum mengonfirmasi perpindahan jalur.');
      return;
    }
    onSetActivePlan(planModalTarget, planReason.trim());
    setPlanModalTarget(null);
  };

  const handleAddRisk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!riskTitle.trim() || !riskMitigation.trim()) return;
    onAddRisk({
      title: riskTitle.trim(),
      description: riskDesc.trim(),
      probability: riskProb,
      impact: riskImpact,
      mitigation: riskMitigation.trim(),
      triggerDate: riskTriggerDate,
      status: 'Dipantau',
    });
    setRiskTitle('');
    setRiskDesc('');
    setRiskMitigation('');
    setRiskModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Plan A / B1 / B2 */}
      <section className="surface" aria-labelledby="heading-plans">
        <div className="section-header">
          <div>
            <h1 id="heading-plans" className="section-title">
              Skenario Jalur Penelitian (Plan A, Plan B1, Plan B2)
            </h1>
            <p className="section-subtitle">
              Plan B tidak aktif otomatis hanya karena tanggal terlewati. Pengguna harus mengonfirmasi keputusan dan mencatat alasannya.
            </p>
          </div>
        </div>

        {state.project.currentPlan !== 'A' && state.project.planActivationReason && (
          <div className="callout callout-amber" style={{ marginBottom: '1rem' }}>
            <strong>Alasan Aktivasi Plan {state.project.currentPlan}:</strong> {state.project.planActivationReason}
          </div>
        )}

        <div className="grid-3col">
          {PLAN_DETAILS.map((plan) => {
            const isActive = state.project.currentPlan === plan.id;
            return (
              <div
                key={plan.id}
                className="surface-subtle"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                  borderWidth: isActive ? '2px' : '1px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <h2 style={{ fontSize: '1.0625rem' }}>{plan.title}</h2>
                    {isActive && <span className="badge badge-blue">Aktif</span>}
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                    {plan.subtitle}
                  </p>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', fontSize: '0.875rem' }}>
                    {plan.steps.map((step, i) => (
                      <li key={i}>• {step}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className={isActive ? 'btn btn-sm' : 'btn btn-primary btn-sm'}
                  disabled={isActive}
                  onClick={() => openPlanSwitch(plan.id)}
                >
                  {isActive ? 'Sedang Digunakan' : `Aktifkan Plan ${plan.id}`}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Plan B Trigger Rules */}
      <section className="surface" aria-labelledby="heading-triggers">
        <div className="section-header">
          <div>
            <h2 id="heading-triggers" className="section-title">
              Aturan Pemicu Evaluasi Plan B
            </h2>
            <p className="section-subtitle">
              Pengingat manajemen proyek pribadi untuk mencegah keterlambatan izin berlarut-larut (bukan ketentuan resmi kampus).
            </p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Status</th>
                <th>Tanggal Pemeriksaan</th>
                <th>Kondisi</th>
                <th>Tindakan yang Disarankan</th>
              </tr>
            </thead>
            <tbody>
              {state.planBTriggers.map((pb) => (
                <tr key={pb.id}>
                  <td>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', minHeight: '36px' }}>
                      <input
                        type="checkbox"
                        checked={pb.resolved}
                        onChange={() => onToggleTrigger(pb.id)}
                        style={{ width: '18px', height: '18px' }}
                      />
                      <span style={{ fontSize: '0.8125rem' }}>{pb.resolved ? 'Ditinjau' : 'Menunggu'}</span>
                    </label>
                  </td>
                  <td className="tabular-nums" style={{ fontWeight: 600 }}>
                    {formatDateId(pb.checkDate)}
                  </td>
                  <td>{pb.condition}</td>
                  <td>{pb.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Risk Register */}
      <section className="surface" aria-labelledby="heading-risks">
        <div className="section-header">
          <div>
            <h2 id="heading-risks" className="section-title">
              Risk Register Penelitian
            </h2>
            <p className="section-subtitle">
              Pantau kemungkinan, dampak, tanggal pemeriksaan, dan strategi mitigasi risiko.
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setRiskModalOpen(true)}>
            + Tambah Risiko
          </button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Risiko</th>
                <th>Kemungkinan / Dampak</th>
                <th>Tanggal Periksa</th>
                <th>Strategi Mitigasi</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {state.risks.map((risk) => (
                <tr key={risk.id}>
                  <td>
                    <strong>{risk.title}</strong>
                    {risk.description && (
                      <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.125rem' }}>
                        {risk.description}
                      </p>
                    )}
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8125rem' }}>
                      <span>Kemungkinan: <strong>{risk.probability}</strong></span>
                      <span>Dampak: <strong>{risk.impact}</strong></span>
                    </div>
                  </td>
                  <td className="tabular-nums">{formatDateId(risk.triggerDate)}</td>
                  <td style={{ fontSize: '0.875rem' }}>{risk.mitigation}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                      <RiskStatusBadge status={risk.status} />
                      <label htmlFor={`risk-status-${risk.id}`} className="sr-only">
                        Status risiko {risk.title}
                      </label>
                      <select
                        id={`risk-status-${risk.id}`}
                        className="select"
                        style={{ minHeight: '36px', width: 'auto' }}
                        value={risk.status}
                        onChange={(e) => onUpdateRisk(risk.id, { status: e.target.value as RiskStatus })}
                      >
                        <option value="Dipantau">Dipantau</option>
                        <option value="Terjadi">Terjadi</option>
                        <option value="Ditangani">Ditangani</option>
                        <option value="Ditutup">Ditutup</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Confirm Plan Switch Modal */}
      <Modal
        open={Boolean(planModalTarget)}
        title={planModalTarget ? `Konfirmasi Aktivasi Plan ${planModalTarget}` : ''}
        onClose={() => setPlanModalTarget(null)}
      >
        <form onSubmit={handleConfirmPlan} className="form-grid">
          {planError && (
            <div className="callout callout-red" role="alert">
              {planError}
            </div>
          )}
          <p style={{ fontSize: '0.9375rem' }}>
            {planModalTarget === 'A'
              ? 'Anda akan kembali menggunakan Plan A (SMK Barunawati Surabaya) sebagai jalur utama.'
              : `Pastikan keputusan mengaktifkan Plan ${planModalTarget} telah dipertimbangkan dan dikonsultasikan sesuai aturan akademik.`}
          </p>
          <div className="field">
            <label htmlFor="plan-reason">
              Alasan Aktivasi {planModalTarget === 'A' ? '(Opsional)' : '(Wajib)'}
            </label>
            <textarea
              id="plan-reason"
              className="textarea"
              placeholder="Catat alasan keputusan dan hasil diskusi dengan pembimbing..."
              value={planReason}
              onChange={(e) => setPlanReason(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <button type="button" className="btn" onClick={() => setPlanModalTarget(null)}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              Konfirmasi Plan {planModalTarget}
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Risk Modal */}
      <Modal open={riskModalOpen} title="Tambah Risiko Baru" onClose={() => setRiskModalOpen(false)}>
        <form onSubmit={handleAddRisk} className="form-grid">
          <div className="field">
            <label htmlFor="risk-title">Nama Risiko</label>
            <input
              id="risk-title"
              type="text"
              className="input"
              placeholder="Contoh: Revisi mayor pasca sempro"
              value={riskTitle}
              onChange={(e) => setRiskTitle(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="risk-desc">Deskripsi</label>
            <textarea
              id="risk-desc"
              className="textarea"
              placeholder="Jelaskan potensi dampak terhadap jadwal..."
              value={riskDesc}
              onChange={(e) => setRiskDesc(e.target.value)}
            />
          </div>
          <div className="grid-3col">
            <div className="field">
              <label htmlFor="risk-prob">Kemungkinan</label>
              <select
                id="risk-prob"
                className="select"
                value={riskProb}
                onChange={(e) => setRiskProb(e.target.value as RiskLevel)}
              >
                <option value="Rendah">Rendah</option>
                <option value="Sedang">Sedang</option>
                <option value="Tinggi">Tinggi</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="risk-impact">Dampak</label>
              <select
                id="risk-impact"
                className="select"
                value={riskImpact}
                onChange={(e) => setRiskImpact(e.target.value as RiskLevel)}
              >
                <option value="Rendah">Rendah</option>
                <option value="Sedang">Sedang</option>
                <option value="Tinggi">Tinggi</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="risk-date">Tanggal Periksa</label>
              <input
                id="risk-date"
                type="date"
                className="input"
                value={riskTriggerDate}
                onChange={(e) => setRiskTriggerDate(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="risk-mitigation">Strategi Mitigasi</label>
            <textarea
              id="risk-mitigation"
              className="textarea"
              placeholder="Langkah pencegahan atau penanganan..."
              value={riskMitigation}
              onChange={(e) => setRiskMitigation(e.target.value)}
              required
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <button type="button" className="btn" onClick={() => setRiskModalOpen(false)}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              Simpan Risiko
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
