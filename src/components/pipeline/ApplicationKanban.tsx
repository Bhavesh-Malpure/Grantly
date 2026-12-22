"use client";

import React from "react";
import { 
  Plus, 
  Clock, 
  ArrowRight, 
  ArrowLeft, 
  Trash2, 
  FileEdit, 
  Sparkles, 
  Award
} from "lucide-react";
import { ApplicationRecord, ApplicationStage } from "@/types/application";
import { Scholarship } from "@/types/scholarship";
import { formatCurrency, getDaysRemainingLabel } from "@/lib/utils";

interface ApplicationKanbanProps {
  applications: ApplicationRecord[];
  scholarships: Scholarship[];
  onUpdateStage: (appId: string, newStage: ApplicationStage) => void;
  onToggleChecklist: (appId: string, checkId: string) => void;
  onDeleteApplication: (appId: string) => void;
  onOpenCopilot: (scholarship: Scholarship) => void;
  onOpenDetails: (scholarship: Scholarship) => void;
  onNavigateToDiscover: () => void;
}

const STAGES: { id: ApplicationStage; label: string; desc: string; badge: string }[] = [
  { id: "saved", label: "Saved", desc: "Opportunities queued for evaluation", badge: "bg-[#F3F4F6] text-[#4B5563]" },
  { id: "drafting", label: "Drafting", desc: "Writing essays & assembling packet", badge: "bg-[#FCECE9] text-[#A0282C]" },
  { id: "review", label: "In Review", desc: "Faculty endorsements & final proof", badge: "bg-[#FAF3D8] text-[#854D0E]" },
  { id: "submitted", label: "Submitted", desc: "Under committee review", badge: "bg-[#FAF8F5] text-[#1F2937]" },
  { id: "awarded", label: "Awarded", desc: "Secured educational aid!", badge: "bg-[#E7F5ED] text-[#156536]" },
];

export function ApplicationKanban({
  applications,
  scholarships,
  onUpdateStage,
  onToggleChecklist,
  onDeleteApplication,
  onOpenCopilot,
  onOpenDetails,
  onNavigateToDiscover,
}: ApplicationKanbanProps) {
  const getAppsForStage = (stage: ApplicationStage) => {
    return applications.filter((app) => app.stage === stage);
  };


  const totalPipelineValue = applications.reduce((sum, app) => {
    const sch = scholarships.find((s) => s.id === app.scholarshipId);
    return sum + (sch ? sch.amount : 0);
  }, 0);

  const awardedValue = applications
    .filter((app) => app.stage === "awarded")
    .reduce((sum, app) => {
      const sch = scholarships.find((s) => s.id === app.scholarshipId);
      return sum + (sch ? sch.amount : 0);
    }, 0);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Pipeline Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#EDE8E1] bg-white p-4 sm:p-5 shadow-card">
          <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Active Applications</span>
          <div className="mt-1 text-2xl font-black text-[#1F2937]">{applications.length} Grants</div>
          <span className="text-[11px] text-[#6B7280]">across 5 sprint stages</span>
        </div>

        <div className="rounded-2xl border border-[#EDE8E1] bg-white p-4 sm:p-5 shadow-card">
          <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Sprint Pipeline Value</span>
          <div className="mt-1 text-2xl font-black text-[#A0282C]">{formatCurrency(totalPipelineValue)}</div>
          <span className="text-[11px] text-[#6B7280]">Total potential funding</span>
        </div>

        <div className="rounded-2xl border border-[#EDE8E1] bg-white p-4 sm:p-5 shadow-card">
          <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Awarded Aid</span>
          <div className="mt-1 text-2xl font-black text-[#156536]">{formatCurrency(awardedValue)}</div>
          <span className="text-[11px] text-[#156536] font-semibold">Locked educational capital</span>
        </div>

        <div className="rounded-2xl border border-[#EDE8E1] bg-white p-4 sm:p-5 shadow-card flex flex-col justify-between">
          <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">Sprint Action</span>
          <button
            onClick={onNavigateToDiscover}
            className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-[#B8282E] px-3 py-2 text-xs font-bold text-white hover:bg-[#9E2025] transition-colors shadow-crimson"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Discover More Grants</span>
          </button>
        </div>
      </div>

      {/* Empty State if no applications */}
      {applications.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#EDE8E1] bg-white p-12 text-center shadow-card">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCECE9] text-[#A0282C]">
            <Sparkles className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-[#1F2937]">Your Application Sprint is Empty</h3>
          <p className="mt-1.5 max-w-md mx-auto text-xs text-[#6B7280] leading-relaxed">
            Discover verified scholarships tailored to your GPA, major, and background, then click
            &ldquo;Track in Sprint&rdquo; to organize your deadlines, tasks, and essay drafts.
          </p>
          <button
            onClick={onNavigateToDiscover}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#B8282E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#9E2025] transition-all shadow-crimson"
          >
            <span>Browse Matched Scholarships</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        /* Kanban Columns */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
          {STAGES.map((stage) => {
            const stageApps = getAppsForStage(stage.id);
            return (
              <div
                key={stage.id}
                className="flex flex-col rounded-2xl border border-[#EDE8E1] bg-[#FAF8F5] p-3.5 min-w-[260px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between border-b border-[#EDE8E1] pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#1F2937]">{stage.label}</span>
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${stage.badge}`}>
                      {stageApps.length}
                    </span>
                  </div>
                  {stage.id === "awarded" && (
                    <Award className="h-4 w-4 text-[#156536]" />
                  )}
                </div>
                <p className="mt-1 text-[10px] text-[#6B7280]">{stage.desc}</p>

                {/* Cards List */}
                <div className="mt-3 flex flex-col gap-3 flex-1">
                  {stageApps.map((app) => {
                    const sch = scholarships.find((s) => s.id === app.scholarshipId);
                    if (!sch) return null;

                    const deadlineInfo = getDaysRemainingLabel(sch.deadlineDays);
                    const completedTasks = app.checklist.filter((c) => c.completed).length;
                    const totalTasks = app.checklist.length;
                    const taskPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

                    const stageIndex = STAGES.findIndex((s) => s.id === stage.id);
                    const canMovePrev = stageIndex > 0;
                    const canMoveNext = stageIndex < STAGES.length - 1;

                    return (
                      <div
                        key={app.id}
                        className="group flex flex-col justify-between rounded-xl border border-[#EDE8E1] bg-white p-3.5 transition-all hover:border-[#F7D2CC] hover:shadow-card shadow-xs"
                      >
                        <div>
                          {/* Card top */}
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280] truncate max-w-[130px]">
                              {sch.provider}
                            </span>
                            <span className="text-xs font-black text-[#A0282C]">
                              {formatCurrency(sch.amount)}
                            </span>
                          </div>

                          <h4
                            onClick={() => onOpenDetails(sch)}
                            className="mt-1 text-xs font-bold text-[#1F2937] hover:text-[#A0282C] cursor-pointer line-clamp-2 transition-colors"
                          >
                            {sch.title}
                          </h4>

                          {/* Deadline indicator */}
                          <div className="mt-2 flex items-center gap-1.5 text-[10px]">
                            <Clock className={`h-3 w-3 ${deadlineInfo.urgent ? "text-[#B8282E]" : "text-[#6B7280]"}`} />
                            <span className={`font-semibold ${deadlineInfo.urgent ? "text-[#B8282E]" : "text-[#6B7280]"}`}>
                              {deadlineInfo.text}
                            </span>
                          </div>

                          {/* Checklist preview */}
                          {totalTasks > 0 && (
                            <div className="mt-3 rounded-lg bg-[#FAF8F5] p-2.5 border border-[#EDE8E1]">
                              <div className="flex items-center justify-between text-[10px]">
                                <span className="text-[#6B7280] font-medium">Milestones</span>
                                <span className="font-bold text-[#1F2937]">
                                  {completedTasks}/{totalTasks} ({taskPct}%)
                                </span>
                              </div>
                              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EDE8E1]">
                                <div
                                  className="h-full bg-[#B8282E] transition-all duration-300"
                                  style={{ width: `${taskPct}%` }}
                                />
                              </div>

                              {/* Interactive mini-checklist */}
                              <div className="mt-2.5 space-y-1.5">
                                {app.checklist.slice(0, 3).map((item) => (
                                  <label
                                    key={item.id}
                                    className="flex items-center gap-2 text-[10px] text-[#374151] cursor-pointer hover:text-[#1F2937]"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={item.completed}
                                      onChange={() => onToggleChecklist(app.id, item.id)}
                                      className="rounded border-[#EDE8E1] text-[#B8282E] focus:ring-[#B8282E] cursor-pointer h-3 w-3"
                                    />
                                    <span className={`truncate font-medium ${item.completed ? "line-through text-[#9CA3AF]" : ""}`}>
                                      {item.title}
                                    </span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Notes snippet */}
                          {app.notes && (
                            <p className="mt-2 text-[10px] text-[#6B7280] italic line-clamp-2">
                              &ldquo;{app.notes}&rdquo;
                            </p>
                          )}
                        </div>

                        {/* Card bottom stage advancement controls */}
                        <div className="mt-3.5 pt-2 border-t border-[#EDE8E1] flex items-center justify-between gap-1">
                          <button
                            onClick={() => onOpenCopilot(sch)}
                            className="flex items-center gap-1 rounded-lg bg-[#FCECE9] px-2 py-1 text-[10px] font-bold text-[#A0282C] hover:bg-[#F7D2CC] transition-colors"
                            title="Open Essay Copilot for this grant"
                          >
                            <FileEdit className="h-3 w-3" />
                            <span>Copilot</span>
                          </button>

                          <div className="flex items-center gap-1">
                            {canMovePrev && (
                              <button
                                onClick={() => onUpdateStage(app.id, STAGES[stageIndex - 1].id)}
                                className="rounded-lg p-1 text-[#6B7280] hover:bg-[#FAF8F5] hover:text-[#1F2937] transition-colors"
                                aria-label="Move application to previous stage"
                                title="Move back"
                              >
                                <ArrowLeft className="h-3 w-3" />
                              </button>
                            )}

                            {canMoveNext && (
                              <button
                                onClick={() => onUpdateStage(app.id, STAGES[stageIndex + 1].id)}
                                className="flex items-center gap-1 rounded-lg bg-[#B8282E] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#9E2025] transition-colors shadow-xs"
                                aria-label="Advance application to next stage"
                                title="Advance stage"
                              >
                                <span>Next</span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            )}

                            <button
                              onClick={() => onDeleteApplication(app.id)}
                              className="rounded-lg p-1 text-[#9CA3AF] hover:text-[#B8282E] hover:bg-[#FDF2F2] transition-colors"
                              aria-label="Remove from Sprint"
                              title="Remove from Sprint"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {stageApps.length === 0 && (
                    <div className="rounded-xl border border-dashed border-[#EDE8E1] p-4 text-center text-[11px] text-[#9CA3AF]">
                      No grants in {stage.label.toLowerCase()}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
