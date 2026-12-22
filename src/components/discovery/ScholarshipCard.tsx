"use client";

import React from "react";
import { 
  CheckCircle2, 
  Clock, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles, 
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import { Scholarship } from "@/types/scholarship";
import { formatCurrency, getDaysRemainingLabel, getMatchScoreTheme } from "@/lib/utils";

interface ScholarshipCardProps {
  scholarship: Scholarship;
  isTracked: boolean;
  onOpenDetails: (scholarship: Scholarship) => void;
  onToggleTrack: (scholarship: Scholarship) => void;
}

export function ScholarshipCard({
  scholarship,
  isTracked,
  onOpenDetails,
  onToggleTrack,
}: ScholarshipCardProps) {
  const matchTheme = getMatchScoreTheme(scholarship.matchScore);
  const deadlineInfo = getDaysRemainingLabel(scholarship.deadlineDays);


  
  return (
    <article
      className="group relative flex flex-col justify-between rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-[#F7D2CC] hover:shadow-card-hover"
      aria-labelledby={`scholarship-title-${scholarship.id}`}
    >
      <div>
        {/* Header row: Category & Match pill */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="rounded-lg bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#4B5563] border border-[#EDE8E1]">
              {scholarship.category}
            </span>
            {scholarship.renewable && (
              <span className="rounded-lg bg-[#E7F5ED] px-2.5 py-0.5 text-[11px] font-bold text-[#156536] border border-[#C3E6D1]">
                Renewable
              </span>
            )}
          </div>

                    {/* Match Score Badge */}
          <div
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold border ${matchTheme.badgeBg}`}
            title={`Algorithmic match score: ${scholarship.matchScore}%`}
          >
            <Sparkles className="h-3 w-3" />
            <span>{scholarship.matchScore}% Match</span>
          </div>
        </div>

        {/* Title & Provider */}
        <div className="mt-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
            {scholarship.provider}
          </p>
          <h3
            id={`scholarship-title-${scholarship.id}`}
            onClick={() => onOpenDetails(scholarship)}
            className="mt-1 text-base font-bold text-[#1F2937] group-hover:text-[#A0282C] transition-colors leading-snug cursor-pointer"
          >
            {scholarship.title}
          </h3>
        </div>

        {/* Value and Deadline stats */}
        <div className="mt-4 flex items-baseline justify-between border-y border-[#EDE8E1] py-3 bg-[#FAF8F5]/60 -mx-5 px-5">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">
              Award Value
            </span>
            <div className="text-xl font-extrabold text-[#A0282C] tracking-tight">
              {formatCurrency(scholarship.amount)}
            </div>
          </div>

          
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">
              Deadline
            </span>
            <div
              className={`flex items-center justify-end gap-1 text-xs font-bold mt-0.5 px-2 py-0.5 rounded-md border ${deadlineInfo.badgeClass}`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{deadlineInfo.text}</span>
            </div>
          </div>
        </div>

        {/* Transparent Match Reason preview */}
        <div className="mt-3.5 rounded-xl bg-[#FAF8F5] p-3 border border-[#EDE8E1]">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#A0282C]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#A0282C] shrink-0" />
            <span>Transparent Match Signals:</span>
          </div>
          <ul className="mt-1.5 space-y-1 text-[11px] text-[#4B5563] pl-4 list-disc font-medium">
            {scholarship.matchReasons.slice(0, 2).map((reason, idx) => (
              <li key={idx} className="leading-tight">
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </div>

            {/* Footer action buttons */}
      <div className="mt-5 flex items-center gap-2 pt-2 border-t border-[#EDE8E1]">
        <button
          onClick={() => onOpenDetails(scholarship)}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-[#EDE8E1] bg-white px-3 py-2 text-xs font-semibold text-[#374151] transition-all hover:border-[#A0282C]/50 hover:bg-[#FAF8F5] hover:text-[#A0282C] focus-visible:ring-2 focus-visible:ring-[#B8282E]"
          aria-label={`Inspect eligibility criteria for ${scholarship.title}`}
        >
          <span>Inspect Criteria</span>
          <ChevronRight className="h-3.5 w-3.5 text-[#6B7280] group-hover:text-[#A0282C]" />
        </button>

        <button
          onClick={() => onToggleTrack(scholarship)}
          className={`flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all focus-visible:ring-2 focus-visible:ring-[#B8282E] ${
            isTracked
              ? "bg-[#FCECE9] text-[#A0282C] border border-[#F7D2CC]"
              : "bg-[#B8282E] text-white hover:bg-[#9E2025] shadow-crimson"
          }`}
          aria-label={isTracked ? `Tracked in Sprint: ${scholarship.title}` : `Add ${scholarship.title} to Sprint`}
        >
          {isTracked ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5 text-[#A0282C]" />
              <span>In Sprint</span>
            </>
          ) : (
            <>
              <Bookmark className="h-3.5 w-3.5" />
              <span>Track in Sprint</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
