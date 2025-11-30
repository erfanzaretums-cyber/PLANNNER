
export interface ExamTopic {
  [key: string]: string; // e.g., "زیست": "فصل ۱..."
}

export interface ExamEntry {
  id: string;
  label: string;
  topics: ExamTopic;
}

export interface ExamDatabase {
  [grade: string]: ExamEntry[];
}

export interface WeeklyConfig {
  week: number;
  classDays: string[];
  forcedDays: string[];
}

export interface Subject {
  id: string;
  name: string;
  topic: string;
  base: string; // The grade base for this specific subject (usually same as global)
  source: string;
  totalTests: number;
  totalLearnParts: number;
  classPartCount: number;
  weeklySettings: WeeklyConfig[];
}

export interface WeeklyExamSchedule {
  week: number;
  examDay: string;
  reviewDay: string;
}

export interface AppState {
  studentName: string;
  consultantName: string;
  educationBase: string; // "10", "11", "12"
  numWeeks: number;
  startDate: string;
  testsPerPart: string; // Added: default number of tests per part
  selectedExamId: string;
  weeklyCapacities: number[][]; // Changed from partsPerDay to support weekly variance
  examSchedules: WeeklyExamSchedule[];
  subjects: Subject[];
  consultantNotes: string;
  lastSaved?: string;
  activeProfileName?: string; // Track which profile is currently active
}

export const DEFAULT_STATE: AppState = {
  studentName: '',
  consultantName: '',
  educationBase: '12',
  numWeeks: 2,
  startDate: new Date().toISOString().split('T')[0],
  testsPerPart: '20',
  selectedExamId: 'none',
  weeklyCapacities: [
    [4, 4, 4, 4, 4, 6, 6], // Week 1
    [4, 4, 4, 4, 4, 6, 6]  // Week 2
  ],
  examSchedules: [
    { week: 1, examDay: '', reviewDay: '' },
    { week: 2, examDay: '', reviewDay: '' }
  ],
  subjects: [
    {
      id: 'default_bio',
      name: 'زیست شناسی',
      topic: '',
      base: '12',
      source: 'کتاب درسی',
      totalTests: 160,
      totalLearnParts: 5,
      classPartCount: 0,
      weeklySettings: [
        { week: 1, classDays: [], forcedDays: [] },
        { week: 2, classDays: [], forcedDays: [] }
      ]
    },
    {
      id: 'default_physics',
      name: 'فیزیک',
      topic: '',
      base: '12',
      source: 'کتاب درسی',
      totalTests: 160,
      totalLearnParts: 5,
      classPartCount: 0,
      weeklySettings: [
        { week: 1, classDays: [], forcedDays: [] },
        { week: 2, classDays: [], forcedDays: [] }
      ]
    },
    {
      id: 'default_chem',
      name: 'شیمی',
      topic: '',
      base: '12',
      source: 'کتاب درسی',
      totalTests: 160,
      totalLearnParts: 5,
      classPartCount: 0,
      weeklySettings: [
        { week: 1, classDays: [], forcedDays: [] },
        { week: 2, classDays: [], forcedDays: [] }
      ]
    },
    {
      id: 'default_math',
      name: 'ریاضیات',
      topic: '',
      base: '12',
      source: 'کتاب درسی',
      totalTests: 160,
      totalLearnParts: 5,
      classPartCount: 0,
      weeklySettings: [
        { week: 1, classDays: [], forcedDays: [] },
        { week: 2, classDays: [], forcedDays: [] }
      ]
    }
  ],
  consultantNotes: '',
  activeProfileName: '',
};
