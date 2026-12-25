import { useState } from 'react';
import type { DashboardState, NoteCategory, ResearchNote, WeeklyReview } from '../types/thesis';
import { formatDateId, getTodayIso } from '../utils/date';

interface NotesReviewsViewProps {
  state: DashboardState;
  onAddNote: (note: Omit<ResearchNote, 'id'>) => void;
  onDeleteNote: (noteId: string) => void;
  onAddWeeklyReview: (review: Omit<WeeklyReview, 'id'>) => void;
}

const CATEGORIES: NoteCategory[] = [
  'Observasi sekolah',
  'Wawancara',
  'Konsultasi dosen',
  'Keputusan penelitian',
  'Kendala dan tindak lanjut',
];

export function NotesReviewsView({
  state,
  onAddNote,
  onDeleteNote,
  onAddWeeklyReview,
}: NotesReviewsViewProps) {
  const [activeTab, setActiveTab] = useState<'notes' | 'reviews'>('notes');
  const [catFilter, setCatFilter] = useState<string>('all');

  // Note form state
  const [noteDate, setNoteDate] = useState(getTodayIso());
  const [noteCategory, setNoteCategory] = useState<NoteCategory>('Konsultasi dosen');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteFollowUp, setNoteFollowUp] = useState('');

  // Weekly Review form state
  const [weekStart, setWeekStart] = useState(getTodayIso());
  const [weekEnd, setWeekEnd] = useState(getTodayIso());
  const [completedWork, setCompletedWork] = useState('');
  const [unfinishedWork, setUnfinishedWork] = useState('');
  const [blockers, setBlockers] = useState('');
  const [nextWeekPriorities, setNextWeekPriorities] = useState('');
  const [riskEscalation, setRiskEscalation] = useState('');

  const filteredNotes =
    catFilter === 'all' ? state.notes : state.notes.filter((n) => n.category === catFilter);

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    onAddNote({
      date: noteDate,
      category: noteCategory,
      title: noteTitle.trim(),
      content: noteContent.trim(),
      followUp: noteFollowUp.trim(),
    });
    setNoteTitle('');
    setNoteContent('');
    setNoteFollowUp('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!completedWork.trim() || !nextWeekPriorities.trim()) return;
    onAddWeeklyReview({
      weekStart,
      weekEnd,
      completedWork: completedWork.trim(),
      unfinishedWork: unfinishedWork.trim(),
      blockers: blockers.trim(),
      nextWeekPriorities: nextWeekPriorities.trim(),
      riskEscalation: riskEscalation.trim(),
    });
    setCompletedWork('');
    setUnfinishedWork('');
    setBlockers('');
    setNextWeekPriorities('');
    setRiskEscalation('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="callout callout-red" role="note">
        <strong>Batasan Privasi Data:</strong> Jangan menyimpan NIK, Nomor KK, atau data pribadi peserta didik asli di dashboard ini. Gunakan ringkasan alur, kebutuhan sistem, atau data tiruan saja.
      </div>

      {/* Sub-navigation Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }} role="tablist" aria-label="Pilih jenis catatan">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'notes'}
          className={activeTab === 'notes' ? 'btn btn-primary' : 'btn'}
          onClick={() => setActiveTab('notes')}
        >
          Catatan Penelitian & Konsultasi ({state.notes.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'reviews'}
          className={activeTab === 'reviews' ? 'btn btn-primary' : 'btn'}
          onClick={() => setActiveTab('reviews')}
        >
          Evaluasi Mingguan ({state.weeklyReviews.length})
        </button>
      </div>

      {activeTab === 'notes' ? (
        <div className="grid-overview-top" style={{ alignItems: 'start' }}>
          {/* Notes List */}
          <section className="surface" aria-labelledby="heading-notes-list">
            <div className="section-header">
              <div>
                <h2 id="heading-notes-list" className="section-title">
                  Arsip Catatan
                </h2>
                <p className="section-subtitle">
                  Dokumentasi observasi, wawancara, konsultasi dosen, dan tindak lanjut.
                </p>
              </div>
              <div style={{ minWidth: '200px' }}>
                <label htmlFor="filter-note-cat" className="sr-only">
                  Filter kategori catatan
                </label>
                <select
                  id="filter-note-cat"
                  className="select"
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                >
                  <option value="all">Semua Kategori</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="surface-subtle">
                <p style={{ fontWeight: 600 }}>Belum ada catatan pada kategori ini.</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  Gunakan formulir di samping untuk menambahkan catatan observasi atau hasil konsultasi dosen.
                </p>
              </div>
            ) : (
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {filteredNotes.map((note) => (
                  <li key={note.id} className="surface-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                        <span className="badge badge-blue">{note.category}</span>
                        <span className="tabular-nums" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                          {formatDateId(note.date)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => onDeleteNote(note.id)}
                        aria-label={`Hapus catatan ${note.title}`}
                      >
                        Hapus
                      </button>
                    </div>
                    <strong style={{ fontSize: '1rem' }}>{note.title}</strong>
                    <p style={{ fontSize: '0.9375rem', whiteSpace: 'pre-wrap' }}>{note.content}</p>
                    {note.followUp && (
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                        <strong>Tindak lanjut:</strong> {note.followUp}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Add Note Form */}
          <section className="surface" aria-labelledby="heading-add-note">
            <h2 id="heading-add-note" className="section-title" style={{ marginBottom: '1rem' }}>
              Tambah Catatan Baru
            </h2>
            <form onSubmit={handleNoteSubmit} className="form-grid">
              <div className="grid-2col">
                <div className="field">
                  <label htmlFor="note-date">Tanggal</label>
                  <input
                    id="note-date"
                    type="date"
                    className="input"
                    value={noteDate}
                    onChange={(e) => setNoteDate(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="note-cat">Kategori</label>
                  <select
                    id="note-cat"
                    className="select"
                    value={noteCategory}
                    onChange={(e) => setNoteCategory(e.target.value as NoteCategory)}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="note-title">Judul Catatan</label>
                <input
                  id="note-title"
                  type="text"
                  className="input"
                  placeholder="Contoh: Hasil konsultasi Bab I dengan pembimbing"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="note-content">Isi Catatan</label>
                <textarea
                  id="note-content"
                  className="textarea"
                  placeholder="Tuliskan poin penting, keputusan, atau ringkasan alur..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="note-followup">Tindak Lanjut (Opsional)</label>
                <input
                  id="note-followup"
                  type="text"
                  className="input"
                  placeholder="Langkah konkret berikutnya..."
                  value={noteFollowUp}
                  onChange={(e) => setNoteFollowUp(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Simpan Catatan
              </button>
            </form>
          </section>
        </div>
      ) : (
        <div className="grid-overview-top" style={{ alignItems: 'start' }}>
          {/* Weekly Review History */}
          <section className="surface" aria-labelledby="heading-review-history">
            <h2 id="heading-review-history" className="section-title" style={{ marginBottom: '0.25rem' }}>
              Riwayat Evaluasi Mingguan
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
              Membantu mendeteksi hambatan lebih awal sebelum menumpuk.
            </p>

            {state.weeklyReviews.length === 0 ? (
              <div className="surface-subtle">
                <p style={{ fontWeight: 600 }}>Belum ada evaluasi mingguan tersimpan.</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  Isi lima pertanyaan evaluasi di formulir samping pada akhir setiap minggu pengerjaan.
                </p>
              </div>
            ) : (
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                {state.weeklyReviews.map((rev) => (
                  <li key={rev.id} className="surface-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9375rem' }}>
                    <strong className="tabular-nums" style={{ color: 'var(--accent-text)' }}>
                      Periode: {formatDateId(rev.weekStart)} - {formatDateId(rev.weekEnd)}
                    </strong>
                    <p><strong>1. Selesai minggu ini:</strong> {rev.completedWork}</p>
                    <p><strong>2. Belum selesai:</strong> {rev.unfinishedWork || '-'}</p>
                    <p><strong>3. Hambatan:</strong> {rev.blockers || '-'}</p>
                    <p><strong>4. Tiga target minggu depan:</strong> {rev.nextWeekPriorities}</p>
                    <p><strong>5. Eskalasi risiko:</strong> {rev.riskEscalation || 'Tidak ada'}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Weekly Review Form (5 questions from FR-08) */}
          <section className="surface" aria-labelledby="heading-add-review">
            <h2 id="heading-add-review" className="section-title" style={{ marginBottom: '1rem' }}>
              Isi Evaluasi Mingguan
            </h2>
            <form onSubmit={handleReviewSubmit} className="form-grid">
              <div className="grid-2col">
                <div className="field">
                  <label htmlFor="rev-start">Mulai Minggu</label>
                  <input
                    id="rev-start"
                    type="date"
                    className="input"
                    value={weekStart}
                    onChange={(e) => setWeekStart(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="rev-end">Akhir Minggu</label>
                  <input
                    id="rev-end"
                    type="date"
                    className="input"
                    value={weekEnd}
                    onChange={(e) => setWeekEnd(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="rev-completed">1. Apa yang selesai minggu ini?</label>
                <textarea
                  id="rev-completed"
                  className="textarea"
                  placeholder="Daftar tugas atau bagian naskah yang tuntas..."
                  value={completedWork}
                  onChange={(e) => setCompletedWork(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="rev-unfinished">2. Apa yang belum selesai?</label>
                <textarea
                  id="rev-unfinished"
                  className="textarea"
                  placeholder="Pekerjaan yang tertunda atau bergeser..."
                  value={unfinishedWork}
                  onChange={(e) => setUnfinishedWork(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="rev-blockers">3. Hambatan apa yang muncul?</label>
                <input
                  id="rev-blockers"
                  type="text"
                  className="input"
                  placeholder="Kendala teknis, izin sekolah, atau jadwal..."
                  value={blockers}
                  onChange={(e) => setBlockers(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="rev-next">4. Apa tiga target utama minggu depan?</label>
                <textarea
                  id="rev-next"
                  className="textarea"
                  placeholder="1) ... 2) ... 3) ..."
                  value={nextWeekPriorities}
                  onChange={(e) => setNextWeekPriorities(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="rev-risk">5. Apakah ada risiko yang perlu dinaikkan statusnya?</label>
                <input
                  id="rev-risk"
                  type="text"
                  className="input"
                  placeholder="Contoh: Naikkan risiko izin sekolah ke Terjadi jika belum ada balasan"
                  value={riskEscalation}
                  onChange={(e) => setRiskEscalation(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Simpan Evaluasi Mingguan
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
