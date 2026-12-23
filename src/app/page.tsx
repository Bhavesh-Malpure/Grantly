"use client";

import React, { useState, useMemo } from "react";
import confetti from "canvas-confetti";
import { 
  Sparkles, 
  SlidersHorizontal, 
  HelpCircle,
  RotateCcw
} from "lucide-react";

import { CURRENT_STUDENT, MOCK_SCHOLARSHIPS, INITIAL_APPLICATIONS } from "@/lib/mockData";
import { Scholarship, ScholarshipCategory } from "@/types/scholarship";
import { StudentProfile, ApplicationRecord, ApplicationStage, RubricDimension } from "@/types/application";

import { Navbar } from "@/components/layout/Navbar";
import { FilterBar } from "@/components/discovery/FilterBar";
import { ScholarshipCard } from "@/components/discovery/ScholarshipCard";
import { ScholarshipDetailModal } from "@/components/discovery/ScholarshipDetailModal";
import { ApplicationKanban } from "@/components/pipeline/ApplicationKanban";
import { EssayCopilot } from "@/components/copilot/EssayCopilot";
import { FinancialAidLedger } from "@/components/ledger/FinancialAidLedger";
import { ProfileModal } from "@/components/profile/ProfileModal";
import { ToastContainer, ToastMessage } from "@/components/ui/Toast";
import { formatCurrency } from "@/lib/utils";

export default function GrantlyApp() {
  const [activeTab, setActiveTab] = useState<"discover" | "pipeline" | "copilot" | "ledger">("discover");

  const [student, setStudent] = useState<StudentProfile>(CURRENT_STUDENT);
  const [rawScholarships] = useState<Scholarship[]>(MOCK_SCHOLARSHIPS);
  const [applications, setApplications] = useState<ApplicationRecord[]>(INITIAL_APPLICATIONS);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<ScholarshipCategory>("All");
  const [minMatchScore, setMinMatchScore] = useState<number>(0);
  const [sortBy, setSortBy] = useState<"match" | "deadline" | "amount" | "effort">("match");

  const [detailScholarship, setDetailScholarship] = useState<Scholarship | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [selectedCopilotSchId, setSelectedCopilotSchId] = useState<string>(
    MOCK_SCHOLARSHIPS[0].id
  );

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: "success" | "warning" | "info", title: string, description?: string) => {
    const newToast: ToastMessage = {
      id: "toast_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
