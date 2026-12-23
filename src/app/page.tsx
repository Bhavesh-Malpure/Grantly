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
      type,
      title,
      description,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Dynamic Scholarship Recalculation Engine based on Student Profile
  const recalculatedScholarships = useMemo(() => {
    return rawScholarships.map((sch) => {
      let score = 50;

      // GPA evaluation (30 pts)
      const meetsGpa = student.gpa >= sch.eligibility.minGpa;
      if (meetsGpa) {
        score += 25;
        if (student.gpa >= sch.eligibility.minGpa + 0.3) score += 5;
      } else {
        score -= 20;
      }

      // Major alignment (15 pts)
      const normalizedStudentMajor = student.major.toLowerCase();
      const majorMatch = sch.eligibility.majors.some(
        (m) =>
          m === "All Majors Welcome" ||
          m === "Any accredited undergraduate degree program" ||
          normalizedStudentMajor.includes(m.toLowerCase()) ||
          m.toLowerCase().includes("computer") ||
          m.toLowerCase().includes("stem")
      );
      if (majorMatch) score += 15;

      // First-Gen alignment (10 pts)
      if (sch.eligibility.firstGenOnly) {
        if (student.firstGeneration) {
          score += 10;
        } else {
          score -= 30;
        }
      }

      // Financial Need (10 pts)
      if (sch.eligibility.financialNeedRequired) {
        if (student.financialNeedLevel === "High") score += 10;
        else if (student.financialNeedLevel === "Moderate") score += 5;
