import { useState } from 'react';
import { useThesisStore } from './store/useThesisStore';
import type { NavSection } from './types/thesis';
import { formatDateId, getTodayIso } from './utils/date';
import { NotesReviewsView } from './views/NotesReviewsView';
import { OverviewView } from './views/OverviewView';
import { PlanBRisksView } from './views/PlanBRisksView';
import { SettingsView } from './views/SettingsView';
import { TasksView } from './views/TasksView';
import { TimelineView } from './views/TimelineView';

const NAV_ITEMS: Array<{ id: NavSection; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'planb', label: 'Plan B & Risks' },
  { id: 'notes', label: 'Research Notes' },
  { id: 'settings', label: 'Settings' },
];

export function App() {
  const [section, setSection] = useState<NavSection>('overview');
  const {
    state,
    theme,
    lastXpEvent,
    toggleTheme,
    updateTaskStatus,
    addTask,
    updateTask,
    deleteTask,
    updatePhase,
    togglePhaseChecklist,
    updateMilestone,
    setActivePlan,
    togglePlanBTrigger,
    addRisk,
    updateRisk,
    addNote,
    deleteNote,
    addWeeklyReview,
    updateProject,
    resetToBaseline,
    importState,
  } = useThesisStore();

  const todayIso = getTodayIso();

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <header className="top-header">
        <div className="top-header-inner">
          <div className="brand-block">
            <span className="brand-title">Dashboard Progress Skripsi 2027</span>
            <span className="brand-meta tabular-nums">
              Hari ini: {formatDateId(todayIso)} | Target akhir: {formatDateId(state.project.targetEndDate)}
            </span>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-sm"
              onClick={toggleTheme}
              aria-label={`Ubah tema ke ${theme === 'light' ? 'mode gelap' : 'mode terang'}`}
            >
              {theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}
            </button>
          </div>
        </div>

        <nav className="nav-bar" aria-label="Navigasi utama">
          <div className="nav-bar-inner">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="nav-tab"
                aria-current={section === item.id ? 'page' : undefined}
                onClick={() => setSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main id="main-content" className="main-content">
        {section === 'overview' && (
          <OverviewView
            state={state}
            onNavigate={setSection}
            onUpdateTaskStatus={updateTaskStatus}
            onConfirmTitle={() => updateProject({ titleConfirmedWithAdvisor: true })}
          />
        )}

        {section === 'timeline' && (
          <TimelineView
            state={state}
            onUpdatePhase={updatePhase}
            onToggleChecklist={togglePhaseChecklist}
            onUpdateMilestone={updateMilestone}
          />
        )}

        {section === 'tasks' && (
          <TasksView
            state={state}
            onAddTask={addTask}
            onUpdateTask={updateTask}
            onUpdateTaskStatus={updateTaskStatus}
            onDeleteTask={deleteTask}
          />
        )}

        {section === 'planb' && (
          <PlanBRisksView
            state={state}
            onSetActivePlan={setActivePlan}
            onToggleTrigger={togglePlanBTrigger}
            onAddRisk={addRisk}
            onUpdateRisk={updateRisk}
          />
        )}

        {section === 'notes' && (
          <NotesReviewsView
            state={state}
            onAddNote={addNote}
            onDeleteNote={deleteNote}
            onAddWeeklyReview={addWeeklyReview}
          />
        )}

        {section === 'settings' && (
          <SettingsView
            state={state}
            theme={theme}
            onToggleTheme={toggleTheme}
            onUpdateProject={updateProject}
            onResetBaseline={resetToBaseline}
            onImportState={importState}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="app-footer-inner">
          <span>
            Alat pelacakan pribadi (bukan sistem akademik kampus). Jadwal pribadi tidak menggantikan kalender resmi program studi.
          </span>
          <span>Data tersimpan secara lokal di browser ini.</span>
        </div>
      </footer>

      {lastXpEvent && (
        <div
          className={`xp-toast ${state.project.questAnimationsEnabled ? 'xp-toast-animated' : ''}`}
          role="status"
          aria-live="polite"
        >
          <strong style={{ display: 'block', fontSize: '0.875rem' }}>
            {lastXpEvent.delta > 0 ? `+${lastXpEvent.delta} XP Diperoleh` : `${lastXpEvent.delta} XP Dibatalkan`}
          </strong>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            {lastXpEvent.title}
          </span>
        </div>
      )}
    </div>
  );
}

export default App;
