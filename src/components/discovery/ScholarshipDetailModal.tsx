"use client";

import React, { useEffect } from "react";
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  BookmarkCheck, 
  Bookmark, 
  FileEdit,
  HelpCircle,
  ShieldCheck
} from "lucide-react";
import { Scholarship } from "@/types/scholarship";
import { formatCurrency, getDaysRemainingLabel, getMatchScoreTheme } from "@/lib/utils";

interface ScholarshipDetailModalProps {
  scholarship: Scholarship | null;
  isOpen: boolean;
  onClose: () => void;
  isTracked: boolean;
  onToggleTrack: (scholarship: Scholarship) => void;
  onOpenInCopilot: (scholarship: Scholarship) => void;
}

export function ScholarshipDetailModal({
  scholarship,
  isOpen,
  onClose,
  isTracked,
  onToggleTrack,
  onOpenInCopilot,
}: ScholarshipDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !scholarship) return null;
  const matchTheme = getMatchScoreTheme(scholarship.matchScore);
  const deadlineInfo = getDaysRemainingLabel(scholarship.deadlineDays);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-scholarship-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/40 backdrop-blur-sm animate-in fade-in"
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl border border-[#EDE8E1] bg-white p-6 sm:p-8 shadow-modal max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-[#6B7280] hover:bg-[#FAF8F5] hover:text-[#1F2937] transition-colors focus-visible:ring-2 focus-visible:ring-[#B8282E]"
          aria-label="Close dialog"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Top Header */}
        <div className="flex flex-wrap items-center gap-2 pr-10">
          <span className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#4B5563] border border-[#EDE8E1]">
            {scholarship.category}
          </span>
          <div className={`flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-bold border ${matchTheme.badgeBg}`}>
            <Sparkles className="h-3.5 w-3.5" />
            <span>{scholarship.matchScore}% Match Index</span>
          </div>
          {scholarship.renewable && (
            <span className="rounded-lg bg-[#E7F5ED] px-2.5 py-1 text-xs font-bold text-[#156536] border border-[#C3E6D1]">
              Renewable Annually
            </span>
          )}
        </div>

        <div className="mt-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#A0282C]">
            {scholarship.provider}
          </p>
          <h2
            id="modal-scholarship-title"
            className="mt-1 text-xl sm:text-2xl font-extrabold text-[#1F2937]"
          >
            {scholarship.title}
          </h2>
        </div>
        {/* Financial and Timeline Overview Bar */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-2xl border border-[#EDE8E1] bg-[#FAF8F5] p-4">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Award Amount</span>
            <div className="text-xl font-black text-[#A0282C]">{scholarship.amountFormatted}</div>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Deadline</span>
            <div className={`text-sm font-bold mt-0.5 ${deadlineInfo.urgent ? "text-[#B8282E]" : "text-[#1F2937]"}`}>
              {scholarship.deadline}
            </div>
            <span className="text-[10px] text-[#6B7280]">({deadlineInfo.text})</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Complexity</span>
            <div className="text-sm font-bold text-[#1F2937] mt-0.5">
              {scholarship.complexity} Effort
            </div>
            <span className="text-[10px] text-[#6B7280]">~{scholarship.estimatedHours} hrs to finish</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Recipients</span>
            <div className="text-sm font-bold text-[#1F2937] mt-0.5">
              {scholarship.annualRecipients} Scholars
            </div>
            <span className="text-[10px] text-[#6B7280]">Annual cohort</span>
          </div>
        </div>
        {/* Section 1: Algorithmic Match Breakdown & Eligibility Matrix */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1F2937] flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#A0282C]" />
              <span>Eligibility & Match Matrix (Transparency View)</span>
            </h3>
            <span className="text-xs text-[#A0282C] font-semibold">Verified from your student profile</span>
          </div>

          <div className="mt-3 space-y-2.5">
            {scholarship.matchCriteria.map((criterion) => {
              const isMatched = criterion.status === "matched";
              const isGap = criterion.status === "gap";

              return (
                <div
                  key={criterion.id}
                  className={`rounded-xl border p-3.5 transition-colors ${
                    isMatched
                      ? "border-[#C3E6D1] bg-[#E7F5ED]/50"
                      : isGap
                      ? "border-[#F5E6AC] bg-[#FAF3D8]/60"
                      : "border-[#EDE8E1] bg-[#FAF8F5]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      {isMatched ? (
                        <CheckCircle2 className="h-4 w-4 text-[#156536] mt-0.5 shrink-0" />
                      ) : isGap ? (
                        <AlertTriangle className="h-4 w-4 text-[#854D0E] mt-0.5 shrink-0" />
                      ) : (
                        <HelpCircle className="h-4 w-4 text-[#6B7280] mt-0.5 shrink-0" />
                      )}
                      <div>
                        <h4 className="text-xs font-bold text-[#1F2937]">{criterion.label}</h4>
                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                          <span className="text-[#6B7280]">
                            Required: <strong className="text-[#1F2937]">{criterion.requiredValue}</strong>
                          </span>
                          <span className="text-[#6B7280]">
                            Your Profile: <strong className={isMatched ? "text-[#156536]" : isGap ? "text-[#854D0E]" : "text-[#1F2937]"}>{criterion.studentValue}</strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
                        isMatched
                          ? "bg-[#E7F5ED] text-[#156536] border border-[#C3E6D1]"
                          : isGap
                          ? "bg-[#FAF3D8] text-[#854D0E] border border-[#F5E6AC]"
                          : "bg-[#F3F4F6] text-[#4B5563] border border-[#E5E7EB]"
                      }`}
                    >
                      {isMatched ? "Met" : isGap ? "Action Needed" : "Optional"}
                    </span>
                  </div>

                  {criterion.tip && (
                    <div className="mt-2.5 rounded-lg bg-white p-2.5 text-[11px] text-[#374151] border border-[#F7D2CC]">
                      <strong className="text-[#A0282C]">Pro Tip: </strong>
                      {criterion.tip}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Application Packet Blueprint */}
        <div className="mt-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#1F2937] flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#A0282C]" />
            <span>Required Application Deliverables</span>
          </h3>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] p-3.5">
              <span className="text-[10px] uppercase font-bold text-[#6B7280]">Transcripts</span>
              <p className="mt-0.5 text-xs font-bold text-[#1F2937]">
                {scholarship.requirements.transcriptsRequired ? "Official University .PDF" : "Not Required"}
              </p>
            </div>
            <div className="rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] p-3.5">
              <span className="text-[10px] uppercase font-bold text-[#6B7280]">Faculty Recommendations</span>
              <p className="mt-0.5 text-xs font-bold text-[#1F2937]">
                {scholarship.requirements.lettersOfRecommendation > 0
                  ? `${scholarship.requirements.lettersOfRecommendation} Endorsement Letters`
                  : "None Required"}
              </p>
            </div>
            <div className="rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] p-3.5">
              <span className="text-[10px] uppercase font-bold text-[#6B7280]">Essays</span>
              <p className="mt-0.5 text-xs font-bold text-[#1F2937]">
                {scholarship.requirements.essayCount} Prompt ({scholarship.requirements.minWords}–{scholarship.requirements.maxWords} words)
              </p>
            </div>
          </div>
        </div>

                {/* Section 3: Essay Prompts */}
        {scholarship.requirements.essayPrompts.length > 0 && (
          <div className="mt-6 rounded-2xl border border-[#F7D2CC] bg-[#FCECE9]/40 p-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#A0282C] flex items-center gap-1.5">
                <FileEdit className="h-4 w-4 text-[#A0282C]" />
                <span>Scholarship Prompt (Ready for Copilot)</span>
              </h4>
              <span className="text-[11px] text-[#6B7280] font-medium">
                Target: {scholarship.requirements.minWords}–{scholarship.requirements.maxWords} words
              </span>
            </div>
            <p className="mt-2 text-xs text-[#1F2937] italic leading-relaxed bg-white p-3.5 rounded-xl border border-[#EDE8E1]">
              &ldquo;{scholarship.requirements.essayPrompts[0]}&rdquo;
            </p>
          </div>
        )}


        {/* Modal Action Footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#EDE8E1]">
          <button
            onClick={() => onOpenInCopilot(scholarship)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-[#EDE8E1] bg-white px-4 py-2.5 text-xs font-bold text-[#A0282C] hover:bg-[#FCECE9] transition-all focus-visible:ring-2 focus-visible:ring-[#B8282E]"
          >
            <FileEdit className="h-4 w-4" />
            <span>Open in Essay Copilot</span>
          </button>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold text-[#4B5563] hover:bg-white hover:text-[#1F2937] transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => onToggleTrack(scholarship)}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all focus-visible:ring-2 focus-visible:ring-[#B8282E] ${
                isTracked
                  ? "border border-[#F7D2CC] bg-[#FCECE9] text-[#A0282C]"
                  : "bg-[#B8282E] text-white hover:bg-[#9E2025] shadow-crimson"
              }`}
            >
              {isTracked ? (
                <>
                  <BookmarkCheck className="h-4 w-4 text-[#A0282C]" />
                  <span>Tracked in Sprint</span>
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" />
                  <span>Add to Application Sprint</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
