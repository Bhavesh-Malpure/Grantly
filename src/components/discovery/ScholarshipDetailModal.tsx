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
