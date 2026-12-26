export type TaskStatus = 'Belum dimulai' | 'Dikerjakan' | 'Menunggu' | 'Tertunda' | 'Selesai';
export type Priority = 'Tinggi' | 'Sedang' | 'Rendah';
export type PlanId = 'A' | 'B1' | 'B2';
export type RiskLevel = 'Rendah' | 'Sedang' | 'Tinggi';
export type RiskStatus = 'Dipantau' | 'Terjadi' | 'Ditangani' | 'Ditutup';
export type NoteCategory =
  | 'Observasi sekolah'
  | 'Wawancara'
  | 'Konsultasi dosen'
  | 'Keputusan penelitian'
  | 'Kendala dan tindak lanjut';

export type NavSection = 'overview' | 'timeline' | 'tasks' | 'planb' | 'notes' | 'settings';

export interface ProjectInfo {
  id: string;
  version: string;
  title: string;
  shortTitle: string;
  caseStudy: string;
  startDate: string;
  targetEndDate: string;
  currentPlan: PlanId;
  planActivationReason: string;
  titleConfirmedWithAdvisor: boolean;
  questAnimationsEnabled: boolean;
}

export interface PhaseChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface Phase {
  id: string;
  order: number;
  name: string;
  regionName: string;
  startDate: string;
  endDate: string;
  description: string;
  deliverables: string[];
  checklist: PhaseChecklistItem[];
  blockers: string;
  status: TaskStatus;
  isOfficialSchedule: boolean;
}

export interface Task {
  id: string;
  phaseId: string;
  title: string;
  description: string;
  startDate?: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
  completedAt?: string;
  notes?: string;
  isRestDay?: boolean;
  excludedFromProgress?: boolean;
  excludeReason?: string;
}

export interface Milestone {
  id: string;
  title: string;
  targetDate: string;
  actualDate?: string;
  status: 'Belum dimulai' | 'Dikerjakan' | 'Selesai';
  isOfficialSchedule: boolean;
  isBoss?: boolean;
  bossTitle?: string;
  notes?: string;
}

export interface Risk {
  id: string;
  title: string;
  description: string;
  probability: RiskLevel;
  impact: RiskLevel;
  mitigation: string;
  triggerDate: string;
  status: RiskStatus;
}

export interface PlanBTrigger {
  id: string;
  checkDate: string;
  condition: string;
  action: string;
  resolved: boolean;
}

export interface ResearchNote {
  id: string;
  date: string;
  category: NoteCategory;
  title: string;
  content: string;
  followUp: string;
}

export interface WeeklyReview {
  id: string;
  weekStart: string;
  weekEnd: string;
  completedWork: string;
  unfinishedWork: string;
  blockers: string;
  nextWeekPriorities: string;
  riskEscalation: string;
}

export interface DashboardState {
  project: ProjectInfo;
  phases: Phase[];
  tasks: Task[];
  milestones: Milestone[];
  risks: Risk[];
  planBTriggers: PlanBTrigger[];
  notes: ResearchNote[];
  weeklyReviews: WeeklyReview[];
}
