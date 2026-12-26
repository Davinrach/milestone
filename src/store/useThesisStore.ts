import { useCallback, useEffect, useState } from 'react';
import { BASELINE_STATE } from '../data/baseline';
import type {
  DashboardState,
  Milestone,
  Phase,
  PlanId,
  ResearchNote,
  Risk,
  Task,
  TaskStatus,
  WeeklyReview,
} from '../types/thesis';
import { getTodayIso } from '../utils/date';
import { getTaskXp } from '../utils/progress';

const STORAGE_KEY = 'skripsi_dashboard_2027_v1_1';
const THEME_KEY = 'skripsi_dashboard_theme_v1';

export type ThemeMode = 'light' | 'dark';

export interface XpEvent {
  id: number;
  title: string;
  delta: number;
}

function loadInitialState(): DashboardState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return BASELINE_STATE;
    const parsed = JSON.parse(raw) as Partial<DashboardState>;
    if (!parsed.project || !Array.isArray(parsed.phases) || !Array.isArray(parsed.tasks)) {
      return BASELINE_STATE;
    }
    return {
      ...BASELINE_STATE,
      ...parsed,
      project: {
        ...BASELINE_STATE.project,
        ...parsed.project,
      },
    };
  } catch {
    return BASELINE_STATE;
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function useThesisStore() {
  const [state, setState] = useState<DashboardState>(loadInitialState);
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [lastXpEvent, setLastXpEvent] = useState<XpEvent | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    if (!lastXpEvent) return;
    const timer = window.setTimeout(() => setLastXpEvent(null), 3200);
    return () => window.clearTimeout(timer);
  }, [lastXpEvent]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const updateTaskStatus = useCallback((taskId: string, status: TaskStatus) => {
    setState((prev) => {
      const target = prev.tasks.find((t) => t.id === taskId);
      if (target && target.status !== status) {
        const xpValue = getTaskXp(target);
        if (xpValue > 0) {
          if (status === 'Selesai') {
            setLastXpEvent({ id: Date.now(), title: target.title, delta: xpValue });
          } else if (target.status === 'Selesai') {
            setLastXpEvent({ id: Date.now(), title: target.title, delta: -xpValue });
          }
        }
      }

      return {
        ...prev,
        tasks: prev.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                status,
                completedAt: status === 'Selesai' ? getTodayIso() : undefined,
              }
            : t
        ),
      };
    });
  }, []);

  const addTask = useCallback((task: Omit<Task, 'id'>) => {
    const id = `t-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      tasks: [...prev.tasks, { ...task, id }],
    }));
  }, []);

  const updateTask = useCallback((taskId: string, patch: Partial<Task>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, ...patch } : t)),
    }));
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  }, []);

  const updatePhase = useCallback((phaseId: string, patch: Partial<Phase>) => {
    setState((prev) => ({
      ...prev,
      phases: prev.phases.map((p) => (p.id === phaseId ? { ...p, ...patch } : p)),
    }));
  }, []);

  const togglePhaseChecklist = useCallback((phaseId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      phases: prev.phases.map((p) =>
        p.id === phaseId
          ? {
              ...p,
              checklist: p.checklist.map((c) => (c.id === itemId ? { ...c, done: !c.done } : c)),
            }
          : p
      ),
    }));
  }, []);

  const updateMilestone = useCallback((milestoneId: string, patch: Partial<Milestone>) => {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) => (m.id === milestoneId ? { ...m, ...patch } : m)),
    }));
  }, []);

  const setActivePlan = useCallback((plan: PlanId, reason: string) => {
    setState((prev) => ({
      ...prev,
      project: {
        ...prev.project,
        currentPlan: plan,
        planActivationReason: reason,
      },
    }));
  }, []);

  const togglePlanBTrigger = useCallback((triggerId: string) => {
    setState((prev) => ({
      ...prev,
      planBTriggers: prev.planBTriggers.map((pb) =>
        pb.id === triggerId ? { ...pb, resolved: !pb.resolved } : pb
      ),
    }));
  }, []);

  const addRisk = useCallback((risk: Omit<Risk, 'id'>) => {
    setState((prev) => ({
      ...prev,
      risks: [...prev.risks, { ...risk, id: `r-${Date.now()}` }],
    }));
  }, []);

  const updateRisk = useCallback((riskId: string, patch: Partial<Risk>) => {
    setState((prev) => ({
      ...prev,
      risks: prev.risks.map((r) => (r.id === riskId ? { ...r, ...patch } : r)),
    }));
  }, []);

  const addNote = useCallback((note: Omit<ResearchNote, 'id'>) => {
    setState((prev) => ({
      ...prev,
      notes: [{ ...note, id: `n-${Date.now()}` }, ...prev.notes],
    }));
  }, []);

  const deleteNote = useCallback((noteId: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  }, []);

  const addWeeklyReview = useCallback((review: Omit<WeeklyReview, 'id'>) => {
    setState((prev) => ({
      ...prev,
      weeklyReviews: [{ ...review, id: `wr-${Date.now()}` }, ...prev.weeklyReviews],
    }));
  }, []);

  const updateProject = useCallback((patch: Partial<DashboardState['project']>) => {
    setState((prev) => ({
      ...prev,
      project: { ...prev.project, ...patch },
    }));
  }, []);

  const resetToBaseline = useCallback(() => {
    setState(BASELINE_STATE);
    setLastXpEvent(null);
  }, []);

  const importState = useCallback((next: DashboardState) => {
    setState({
      ...BASELINE_STATE,
      ...next,
      project: {
        ...BASELINE_STATE.project,
        ...next.project,
      },
    });
  }, []);

  return {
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
  };
}
