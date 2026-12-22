export type ScholarshipCategory =
  | 'All'
  | 'STEM'
  | 'First-Gen'
  | 'Merit-Based'
  | 'Need-Based'
  | 'Underrepresented'
  | 'Arts & Humanities';

export type ApplicationComplexity = 'Low' | 'Medium' | 'High';

export interface MatchCriterion {
  id: string;
  label: string;
  studentValue: string;
  requiredValue: string;
  status: 'matched' | 'gap' | 'optional';
  tip?: string;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  badge: string;
  amount: number;
  amountFormatted: string;
  category: ScholarshipCategory;
  deadline: string;
  deadlineDays: number;
  matchScore: number;
  matchReasons: string[];
  matchCriteria: MatchCriterion[];
  summary: string;
  description: string;
  eligibility: {
    minGpa: number;
    majors: string[];
    academicLevel: string[];
    residency: string;
    firstGenOnly?: boolean;
    financialNeedRequired?: boolean;
  };
  requirements: {
    transcriptsRequired: boolean;
    lettersOfRecommendation: number;
    essayCount: number;
    essayPrompts: string[];
    minWords: number;
    maxWords: number;
    proofOfNeed: boolean;
  };
  complexity: ApplicationComplexity;
  estimatedHours: number;
  renewable: boolean;
  annualRecipients: number;
  featured?: boolean;
}
