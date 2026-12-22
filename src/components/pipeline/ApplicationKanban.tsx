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

