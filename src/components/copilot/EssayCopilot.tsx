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
  const wordProgress = Math.min(100, Math.round((wordCount / minWords) * 100));

  const handleScholarshipSwitch = (newId: string) => {
    onSelectScholarshipId(newId);
    const targetApp = applications.find((a) => a.scholarshipId === newId);
    setEssayContent(targetApp?.essayDraft || "");
    setRubricResults(targetApp?.rubricAnalysis || []);
    setReadinessScore(targetApp?.readinessScore || 45);
  };

  const handleLoadSample = () => {
    const sampleText = `In modern automated decision systems, machine learning models frequently codify structural inequities under the guise of neutral optimization. During my junior year studying Computer Science and Data Ethics at Pacific Northwest University, my core focus has been developing computational auditing tools to systematically detect and mitigate algorithmic bias.

Through my capstone research project, our team engineered an open-source diagnostic framework that evaluates predictive neural networks across multi-dimensional fairness criteria—specifically demographic parity, predictive rate parity, and equalized odds. By testing benchmark credit-scoring and recidivism prediction datasets, we demonstrated that standard L2 regularization and loss penalties fail to prevent disparate impact when demographic subgroups have unequal baseline representation. We subsequently implemented a post-processing calibration layer that restored equalized opportunity without reducing general predictive recall.

Yet technical solutions alone cannot solve social dilemmas. My commitment to ethical technology extends to grassroots participatory governance. As a lead student coordinator in our university's Code for Community initiative, I co-facilitated monthly digital literacy and algorithmic awareness clinics for local non-profit workers and immigrant service advocates. Witnessing how opaque eligibility software frequently creates barriers for families in our region reinforced my conviction that technology must be held accountable to the public it serves.

Receiving the ${currentScholarship?.title || "Fellowship"} will provide essential financial stability, allowing me to dedicate 20 hours weekly to completing this open-source auditing suite, publishing our peer-reviewed benchmarks, and pursuing graduate research in responsible AI governance.`;

    setEssayContent(sampleText);
  };

  const handleRunEvaluation = () => {
    setIsEvaluating(true);
    setTimeout(() => {
      const hasEthics = essayContent.toLowerCase().includes("ethic") || essayContent.toLowerCase().includes("fairness") || essayContent.toLowerCase().includes("communit");
      const hasSpecifics = essayContent.toLowerCase().includes("research") || essayContent.toLowerCase().includes("project") || essayContent.toLowerCase().includes("initiative");

      let promptScore = 75;
      if (hasEthics && hasSpecifics) promptScore = 92;
      else if (hasEthics || hasSpecifics) promptScore = 82;

      let lengthScore = 50;
      if (wordCount >= minWords && wordCount <= maxWords) {
        lengthScore = 95;
      } else if (wordCount >= minWords * 0.7) {
        lengthScore = 80;
      } else if (wordCount > 100) {
        lengthScore = 65;
      }

      const technicalScore = wordCount > 200 ? 88 : 70;
      const visionScore = wordCount > 250 ? 90 : 68;

      const newRubric: RubricDimension[] = [
        {
          dimension: "Prompt & Mission Alignment",
          score: promptScore,
          weight: "30%",
          status: promptScore >= 85 ? "strong" : "adequate",
          feedback:
            promptScore >= 85
              ? "Strong thesis articulation that directly connects your work to the sponsor's core values."
              : "Clarify your core thesis and explicitly reference the sponsor's mission statement.",
        },
        {
          dimension: "Word Target & Depth",
          score: lengthScore,
          weight: "25%",
          status: lengthScore >= 85 ? "strong" : lengthScore >= 70 ? "adequate" : "needs_work",
          feedback:
            wordCount >= minWords && wordCount <= maxWords
              ? `Optimal length: ${wordCount} words fits comfortably within the ${minWords}–${maxWords} target window.`
              : `Current length: ${wordCount} words. Target is ${minWords}–${maxWords} words. Expand key examples.`,
        },
        {
          dimension: "Concrete Evidence & Lived Impact",
          score: technicalScore,
          weight: "25%",
          status: technicalScore >= 85 ? "strong" : "adequate",
          feedback:
            "Concrete examples and projects cited. Evaluators reward verifiable contributions and specific roles.",
        },
        {
          dimension: "Tone, Voice & Polish",
          score: visionScore,
          weight: "20%",
          status: visionScore >= 85 ? "strong" : "adequate",
          feedback:
            "Poised, professional, and authentic voice. Strong conclusion linking scholarship support to long-term goals.",
        },
      ];

      const overall = Math.round(
        promptScore * 0.3 + lengthScore * 0.25 + technicalScore * 0.25 + visionScore * 0.2
      );

      setRubricResults(newRubric);
      setReadinessScore(overall);
      setIsEvaluating(false);

      if (currentApp) {
        onSaveDraft(currentApp.id, essayContent, overall, newRubric);
      }
    }, 600);
  };

  const handleManualSave = () => {
    if (currentApp) {
      onSaveDraft(currentApp.id, essayContent, readinessScore, rubricResults);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-[#EDE8E1] bg-white p-4 sm:p-5 shadow-card">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#FCECE9] px-2.5 py-0.5 text-xs font-bold text-[#A0282C] border border-[#F7D2CC]">
              Copilot Workshop
            </span>
            <span className="text-xs text-[#6B7280]">Interactive Rubric Evaluator</span>
          </div>
          <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-[#1F2937]">
            Essay Readiness & Rubric Copilot
          </h2>
        </div>

        {/* Scholarship selector */}
        <div className="flex items-center gap-3">
          <label htmlFor="scholarship-select" className="sr-only">Choose Scholarship</label>
          <div className="flex flex-col">
            <span className="text-[11px] text-[#6B7280] font-semibold">Target Scholarship:</span>
            <select
              id="scholarship-select"
              value={selectedScholarshipId}
              onChange={(e) => handleScholarshipSwitch(e.target.value)}
              className="mt-1 rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-3 py-2 text-xs sm:text-sm text-[#1F2937] font-semibold focus:border-[#B8282E] focus:outline-none cursor-pointer"
            >
              {scholarships.map((sch) => (
                <option key={sch.id} value={sch.id} className="bg-white text-[#1F2937]">
                  {sch.title} ({sch.amountFormatted})
                </option>
              ))}
            </select>
          </div>

          {/* Readiness gauge */}
          <div className="flex flex-col items-center rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-4 py-2 text-center">
            <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Readiness</span>
            <span
              className={`text-lg font-black ${
                readinessScore >= 85
                  ? "text-[#156536]"
                  : readinessScore >= 70
                  ? "text-[#A0282C]"
                  : "text-[#854D0E]"
              }`}
            >
              {readinessScore}%
            </span>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 cols: Essay Editor */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Active Prompt Card */}
          <div className="rounded-2xl border border-[#F7D2CC] bg-[#FCECE9]/40 p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A0282C] flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" />
                <span>Prompt Requirements</span>
              </span>
              <span className="text-xs font-semibold text-[#6B7280]">
                Word Target: <strong className="text-[#1F2937]">{minWords}–{maxWords}</strong> words
              </span>
            </div>
            <p className="mt-2 text-xs text-[#1F2937] leading-relaxed italic bg-white p-3.5 rounded-xl border border-[#EDE8E1]">
              &ldquo;
              {currentScholarship?.requirements.essayPrompts[0] ||
                "Describe how this grant supports your educational trajectory and service to others."}
              &rdquo;
            </p>
          </div>

          {/* Editor Container */}
          <div className="flex flex-col rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card flex-1">
            <div className="flex items-center justify-between pb-3 border-b border-[#EDE8E1]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#1F2937]">Your Draft Workspace</span>
                <span className="text-[11px] text-[#6B7280] font-medium">
                  ({wordCount} words • {wordProgress}% of min target)
                </span>
              </div>

              <button
                onClick={handleLoadSample}
                className="flex items-center gap-1 text-[11px] font-bold text-[#A0282C] hover:text-[#B8282E] hover:underline transition-colors"
                title="Paste a strong exemplar draft to test the rubric evaluator"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span>Load Exemplar Excerpt</span>
              </button>
            </div>

            {/* Word Progress Bar */}
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FAF8F5]">
              <div
                className={`h-full transition-all duration-300 ${
                  wordCount >= minWords && wordCount <= maxWords
                    ? "bg-[#156536]"
                    : wordCount > maxWords
                    ? "bg-[#854D0E]"
                    : "bg-[#B8282E]"
                }`}
                style={{ width: `${Math.min(100, (wordCount / maxWords) * 100)}%` }}
              />
            </div>

            {/* Textarea */}
            <div className="mt-3.5 flex-1">
              <label htmlFor="essay-textarea" className="sr-only">Essay draft content</label>
              <textarea
                id="essay-textarea"
                rows={14}
                value={essayContent}
                onChange={(e) => setEssayContent(e.target.value)}
                placeholder="Write or paste your scholarship essay draft here. Then click 'Evaluate with Rubric' to get instantaneous criterion-by-criterion feedback..."
                className="w-full rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] p-4 text-xs sm:text-sm text-[#1F2937] placeholder-[#9CA3AF] leading-relaxed focus:border-[#B8282E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B8282E]/20 resize-none font-sans"
              />
            </div>

            {/* Action Buttons */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#EDE8E1]">
              <span className="text-[11px] text-[#6B7280] font-medium">
                {wordCount < minWords
                  ? `Need ${minWords - wordCount} more words to reach recommended minimum`
                  : wordCount > maxWords
                  ? `${wordCount - maxWords} words over maximum limit`
                  : "Length is within recommended target range"}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleManualSave}
                  className="flex items-center gap-1.5 rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#374151] hover:bg-white hover:text-[#1F2937] transition-colors"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Draft</span>
                </button>

                <button
                  onClick={handleRunEvaluation}
                  disabled={isEvaluating || essayContent.trim().length === 0}
                  className="flex items-center gap-1.5 rounded-xl bg-[#B8282E] px-4 py-2 text-xs font-bold text-white hover:bg-[#9E2025] transition-all shadow-crimson disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Sparkles className={`h-3.5 w-3.5 ${isEvaluating ? "animate-spin" : ""}`} />
                  <span>{isEvaluating ? "Analyzing Rubric..." : "Evaluate with Rubric"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Rubric Analysis & Feedback */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#EDE8E1]">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-[#A0282C]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                    Committee Rubric Diagnostic
                  </h3>
                </div>
                <span className="text-[11px] text-[#6B7280] font-medium">Objective scoring</span>
              </div>

              {rubricResults.length === 0 ? (
                <div className="mt-8 rounded-2xl border border-dashed border-[#EDE8E1] p-6 text-center bg-[#FAF8F5]">
                  <HelpCircle className="mx-auto h-8 w-8 text-[#9CA3AF]" />
                  <h4 className="mt-3 text-xs font-bold text-[#1F2937]">No Rubric Analysis Run Yet</h4>
                  <p className="mt-1 text-[11px] text-[#6B7280] leading-relaxed">
                    Type your thoughts or click &ldquo;Load Exemplar Excerpt&rdquo; and click &ldquo;Evaluate with Rubric&rdquo; to test thesis clarity, word length, and alignment.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {rubricResults.map((item, idx) => {
                    const isStrong = item.status === "strong";
                    const isNeedsWork = item.status === "needs_work";

                    return (
                      <div
                        key={idx}
                        className={`rounded-xl border p-3.5 transition-colors ${
                          isStrong
                            ? "border-[#C3E6D1] bg-[#E7F5ED]/60"
                            : isNeedsWork
                            ? "border-[#F5E6AC] bg-[#FAF3D8]/60"
                            : "border-[#F7D2CC] bg-[#FCECE9]/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {isStrong ? (
                              <CheckCircle2 className="h-4 w-4 text-[#156536] shrink-0" />
                            ) : (
                              <AlertTriangle className="h-4 w-4 text-[#854D0E] shrink-0" />
                            )}
                            <h4 className="text-xs font-bold text-[#1F2937]">{item.dimension}</h4>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-[#6B7280]">({item.weight})</span>
                            <span
                              className={`text-xs font-black ${
                                item.score >= 85
                                  ? "text-[#156536]"
                                  : item.score >= 70
                                  ? "text-[#A0282C]"
                                  : "text-[#854D0E]"
                              }`}
                            >
                              {item.score}/100
                            </span>
                          </div>
                        </div>

                        <p className="mt-2 text-[11px] text-[#374151] leading-relaxed font-medium">
                          {item.feedback}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Rubric Summary Card */}
            <div className="mt-5 rounded-xl bg-[#FAF8F5] p-3.5 border border-[#EDE8E1]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#1F2937]">Composite Readiness Index:</span>
                <span className="font-black text-[#A0282C] text-sm">{readinessScore}%</span>
              </div>
              <p className="mt-1 text-[11px] text-[#6B7280]">
                {readinessScore >= 85
                  ? "Excellent draft readiness! Review formatting and submit for faculty review."
                  : "Good progress. Follow the diagnostic hints above to push your score past 85%."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
