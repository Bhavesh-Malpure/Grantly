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
