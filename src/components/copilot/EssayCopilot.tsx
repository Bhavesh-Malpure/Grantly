"use client";

import React, { useState } from "react";
import { 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Save, 
  HelpCircle, 
  BookOpen, 
  BarChart3,
  Lightbulb
} from "lucide-react";
import { ApplicationRecord, RubricDimension } from "@/types/application";
import { Scholarship } from "@/types/scholarship";

interface EssayCopilotProps {
  applications: ApplicationRecord[];
  scholarships: Scholarship[];
  selectedScholarshipId: string;
  onSelectScholarshipId: (id: string) => void;
  onSaveDraft: (appId: string, essay: string, readiness: number, rubric: RubricDimension[]) => void;
}

export function EssayCopilot({
  applications,
  scholarships,
  selectedScholarshipId,
  onSelectScholarshipId,
  onSaveDraft,
}: EssayCopilotProps) {
  const currentScholarship = scholarships.find((s) => s.id === selectedScholarshipId) || scholarships[0];
  const currentApp = applications.find((a) => a.scholarshipId === currentScholarship?.id);

  const [essayContent, setEssayContent] = useState<string>(
    currentApp?.essayDraft || ""
  );
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [rubricResults, setRubricResults] = useState<RubricDimension[]>(
    currentApp?.rubricAnalysis && currentApp.rubricAnalysis.length > 0
      ? currentApp.rubricAnalysis
      : []
  );
  const [readinessScore, setReadinessScore] = useState<number>(
    currentApp?.readinessScore || 45
  );

  const wordCount = essayContent.trim() ? essayContent.trim().split(/\s+/).length : 0;
  const minWords = currentScholarship?.requirements.minWords || 400;
  const maxWords = currentScholarship?.requirements.maxWords || 750;
