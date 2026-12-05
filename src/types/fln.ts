export type BranchId = 'grade1_2' | 'grade3_5';

export type LearningLevel = 'Stream' | 'Mountain' | 'Sky';

export interface DifferentiatedSubjectPlan {
  topic: string;
  timing: string;
  durationMins: number;
  activityName: string;
  stream: string;
  mountain: string;
  sky: string;
  tlm: string[];
  practiceItems: {
    stream: string[];
    mountain: string[];
    sky: string[];
  };
}

export interface TeacherNoteBlock {
  pedagogicalObjective: string;
  classroomHook: string;
  remediationTip: string;
  tlmChecklist: string[];
  parentHomeTask: string;
  latestContextExample: string;
}

export interface DayPlan {
  day: number;
  date: string;
  weekday: string;
  monthLabel: string;
  isGamificationOrSurveyDay: boolean;
  badgeLabel: string;
  english: DifferentiatedSubjectPlan;
  math: DifferentiatedSubjectPlan;
  telugu: DifferentiatedSubjectPlan;
  teacherNotes: TeacherNoteBlock;
}

export interface BranchMetadata {
  id: BranchId;
  title: string;
  subtitle: string;
  teluguTitle: string;
  classesLabel: string;
  timingsSummary: string;
  totalMins: number;
  pdfUrl: string;
  pdfFileName: string;
  timetableSlots: Array<{
    slot: string;
    subject: string;
    duration: string;
    isBreak?: boolean;
  }>;
  kpis: Array<{
    grade: string;
    telugu: string;
    english: string;
    math: string;
  }>;
}

export interface CustomWorksheetResponse {
  worksheetTitle: string;
  newsConnectionBanner: string;
  englishExercises: Array<{
    level: string;
    instruction: string;
    items: string[];
  }>;
  mathExercises: Array<{
    level: string;
    instruction: string;
    items: string[];
  }>;
  teluguExercises: Array<{
    level: string;
    instruction: string;
    items: string[];
  }>;
  teacherNotes: {
    pedagogicalObjective: string;
    tlmChecklist: string[];
    classroomHook: string;
    remediationTip: string;
    parentHomeTask: string;
  };
  newsSources?: Array<{ title: string; uri: string }>;
}
