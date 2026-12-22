import { Scholarship } from './scholarship';

export type ApplicationStage = 'saved' | 'drafting' | 'review' | 'submitted' | 'awarded';

export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
  required: boolean;
}

export interface RubricDimension {
  dimension: string;
  score: number; // 0 - 100
  weight: string;
  status: 'strong' | 'adequate' | 'needs_work';
  feedback: string;
}

export interface ApplicationRecord {
  id: string;
  scholarshipId: string;
  stage: ApplicationStage;
  dateAdded: string;
  notes: string;
  checklist: ChecklistItem[];
  essayDraft: string;
  essayWordCount: number;
  readinessScore: number;
  rubricAnalysis: RubricDimension[];
}

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  university: string;
  major: string;
  minor: string;
  gpa: number;
  academicStanding: string;
  expectedGraduation: string;
  financialNeedLevel: 'Low' | 'Moderate' | 'High';
  firstGeneration: boolean;
  underrepresentedGroup: boolean;
  communityServiceHours: number;
  totalTuitionAnnual: number;
  existingInstitutionalAid: number;
}
