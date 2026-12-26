import { useState } from 'react';
import type { ThemeMode } from '../store/useThesisStore';
import type { DashboardState, ProjectInfo } from '../types/thesis';

interface SettingsViewProps {
  state: DashboardState;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onUpdateProject: (patch: Partial<ProjectInfo>) => void;
  onResetBaseline: () => void;
  onImportState: (next: DashboardState) => void;
}

const CONFIRMATION_ITEMS = [
  'Apakah observasi awal boleh dilakukan sebelum sempro menurut aturan program studi?',
  'Siapa dosen pembimbing dan kapan konsultasi pertama dapat dilakukan?',
  'Apakah semhas dan sidang akhir merupakan dua tahapan terpisah?',
  'Apakah 18 Juni 2027 adalah batas penyelesaian administrasi, sidang, atau seluruh proses akademik?',
  'Apakah sekolah bersedia menerima penelitian dan memberikan akses observasi?',
  'Apakah judul pada surat izin perlu diselaraskan dengan judul penelitian yang lebih spesifik?',
];

export function SettingsView({
  state,
  theme,
  onToggleTheme,
  onUpdateProject,
  onResetBaseline,
  onImportState,
}: SettingsViewProps) {
  const [shortTitle, setShortTitle] = useState(state.project.shortTitle);
  const [fullTitle, setFullTitle] = useState(state.project.title);
  const [caseStudy, setCaseStudy] = useState(state.project.caseStudy);
  const [targetEndDate, setTargetEndDate] = useState(state.project.targetEndDate);
  const [savedFeedback, setSavedFeedback] = useState('');
  const [importError, setImportError] = useState('');

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProject({
      shortTitle: shortTitle.trim() || state.project.shortTitle,
      title: fullTitle.trim() || state.project.title,
      caseStudy: caseStudy.trim() || state.project.caseStudy,
      targetEndDate,
    });
    setSavedFeedback('Pengaturan proyek berhasil disimpan di browser.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-skripsi-2027-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError('');
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as DashboardState;
        if (!parsed.project || !Array.isArray(parsed.phases) || !Array.isArray(parsed.tasks)) {
          setImportError('Format berkas JSON tidak valid untuk Dashboard Skripsi.');
          return;
        }
        onImportState(parsed);
        setShortTitle(parsed.project.shortTitle);
        setFullTitle(parsed.project.title);
        setCaseStudy(parsed.project.caseStudy);
        setTargetEndDate(parsed.project.targetEndDate);
        setSavedFeedback('Data cadangan berhasil dipulihkan.');
      } catch {
        setImportError('Gagal membaca berkas JSON. Pastikan file tidak rusak.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="grid-overview-top" style={{ alignItems: 'start' }}>
        <section className="surface" aria-labelledby="heading-project-settings">
          <h1 id="heading-project-settings" className="section-title" style={{ marginBottom: '0.25rem' }}>
            Pengaturan Proyek & Target
          </h1>
          <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
            Sesuaikan informasi skripsi dan tanggal target akhir apabila kalender akademik berubah.
          </p>

          {savedFeedback && (
            <div className="callout callout-blue" role="status" style={{ marginBottom: '1rem' }}>
              {savedFeedback}
            </div>
          )}

          <form onSubmit={handleSaveProject} className="form-grid">
            <div className="field">
              <label htmlFor="set-short-title">Judul Singkat (untuk Header & Ringkasan)</label>
              <input
                id="set-short-title"
                type="text"
                className="input"
                value={shortTitle}
                onChange={(e) => setShortTitle(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="set-full-title">Judul Kerja Lengkap</label>
              <textarea
                id="set-full-title"
                className="textarea"
                value={fullTitle}
                onChange={(e) => setFullTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid-2col">
              <div className="field">
                <label htmlFor="set-case-study">Objek Penelitian</label>
                <input
                  id="set-case-study"
                  type="text"
                  className="input"
                  value={caseStudy}
                  onChange={(e) => setCaseStudy(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="set-target-end">Target Akhir Tugas Akhir</label>
                <input
                  id="set-target-end"
                  type="date"
                  className="input"
                  value={targetEndDate}
                  onChange={(e) => setTargetEndDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9375rem' }}>
              <input
                type="checkbox"
                checked={state.project.titleConfirmedWithAdvisor}
                onChange={(e) => onUpdateProject({ titleConfirmedWithAdvisor: e.target.checked })}
                style={{ width: '18px', height: '18px' }}
              />
              Judul pada surat izin sudah dikonfirmasi kesesuaiannya dengan dosen pembimbing
            </label>

            <button type="submit" className="btn btn-primary">
              Simpan Pengaturan Proyek
            </button>
          </form>
        </section>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Theme & Storage */}
          <section className="surface" aria-labelledby="heading-display-storage">
            <h2 id="heading-display-storage" className="section-title" style={{ marginBottom: '0.75rem' }}>
              Tampilan & Penyimpanan Lokal
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="surface-subtle" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                <div>
                  <strong>Tema Antarmuka</strong>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    Saat ini: {theme === 'light' ? 'Kertas Akademik Hangat (Terang)' : 'Tinta Malam (Gelap)'}
                  </p>
                </div>
                <button type="button" className="btn btn-sm" onClick={onToggleTheme}>
                  Ganti ke {theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}
                </button>
              </div>

              <div className="surface-subtle" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                <div>
                  <strong>Animasi Quest Selesai</strong>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    {state.project.questAnimationsEnabled
                      ? 'Aktif (notifikasi singkat saat XP bertambah atau berkurang)'
                      : 'Dimatikan (tampilan tetap statis)'}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() =>
                    onUpdateProject({
                      questAnimationsEnabled: !state.project.questAnimationsEnabled,
                    })
                  }
                >
                  {state.project.questAnimationsEnabled ? 'Matikan Animasi' : 'Aktifkan Animasi'}
                </button>
              </div>

              <div className="callout">
                <strong style={{ fontSize: '0.875rem' }}>Penyimpanan Browser Lokal</strong>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  Dashboard ini berjalan di sisi browser menggunakan localStorage (belum terhubung ke server/cloud). Ekspor JSON secara berkala sebagai cadangan.
                </p>
              </div>

              {importError && (
                <div className="callout callout-red" role="alert">
                  {importError}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <button type="button" className="btn btn-sm" onClick={handleExportJson}>
                  Ekspor Cadangan JSON
                </button>
                <label className="btn btn-sm">
                  Impor JSON
                  <input
                    type="file"
                    accept="application/json"
                    className="sr-only"
                    onChange={handleImportJson}
                  />
                </label>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    onResetBaseline();
                    setSavedFeedback('Data dikembalikan ke baseline awal PRD 2027.');
                  }}
                >
                  Reset ke Baseline PRD
                </button>
              </div>
            </div>
          </section>

          {/* Academic Confirmation Items (Section 15) */}
          <section className="surface" aria-labelledby="heading-confirm-list">
            <h2 id="heading-confirm-list" className="section-title" style={{ marginBottom: '0.25rem' }}>
              Hal yang Perlu Dikonfirmasi
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '0.75rem' }}>
              Daftar pertanyaan akademik sebelum jadwal dianggap final (PRD Bagian 15).
            </p>
            <ol style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', paddingLeft: '1.25rem', listStyle: 'decimal' }}>
              {CONFIRMATION_ITEMS.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
