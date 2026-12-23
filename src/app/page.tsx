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
        else score -= 15;
      }

      const finalScore = Math.min(99, Math.max(45, score));

      const updatedCriteria = sch.matchCriteria.map((c) => {
        if (c.id === "c1" && c.label.includes("GPA")) {
          return {
            ...c,
            studentValue: `${student.gpa.toFixed(2)} Cumulative`,
            status: student.gpa >= sch.eligibility.minGpa ? ("matched" as const) : ("gap" as const),
            tip:
              student.gpa >= sch.eligibility.minGpa
                ? "GPA exceeds benchmark."
                : `Need to raise GPA by ${(sch.eligibility.minGpa - student.gpa).toFixed(2)} points.`,
          };
        }
        if (c.label.includes("First-Generation")) {
          return {
            ...c,
            studentValue: student.firstGeneration ? "Yes (First-Gen)" : "No",
            status: student.firstGeneration ? ("matched" as const) : ("gap" as const),
          };
        }
        if (c.label.includes("Hours") || c.label.includes("Service")) {
          return {
            ...c,
            studentValue: `${student.communityServiceHours} documented hours`,
            status: student.communityServiceHours >= 50 ? ("matched" as const) : ("gap" as const),
            tip:
              student.communityServiceHours >= 50
                ? "Target milestone unlocked!"
                : `Log ${50 - student.communityServiceHours} more hours to unlock priority tier.`,
          };
        }
        return c;
      });

      return {
        ...sch,
        matchScore: finalScore,
        matchCriteria: updatedCriteria,
      };
    });
  }, [student, rawScholarships]);

  // Filtering & Sorting
  const filteredScholarships = useMemo(() => {
    return recalculatedScholarships
      .filter((sch) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = sch.title.toLowerCase().includes(q);
          const matchProvider = sch.provider.toLowerCase().includes(q);
          const matchCategory = sch.category.toLowerCase().includes(q);
          const matchDesc = sch.description.toLowerCase().includes(q);
          if (!matchTitle && !matchProvider && !matchCategory && !matchDesc) {
            return false;
          }
        }

        if (selectedCategory !== "All" && sch.category !== selectedCategory) {
          return false;
        }

        if (sch.matchScore < minMatchScore) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "match") return b.matchScore - a.matchScore;
        if (sortBy === "deadline") return a.deadlineDays - b.deadlineDays;
        if (sortBy === "amount") return b.amount - a.amount;
        if (sortBy === "effort") return a.estimatedHours - b.estimatedHours;
        return 0;
      });
  }, [recalculatedScholarships, searchQuery, selectedCategory, minMatchScore, sortBy]);

  const isTracked = (scholarshipId: string) => {
    return applications.some((app) => app.scholarshipId === scholarshipId);
  };

  const handleToggleTrack = (sch: Scholarship) => {
    if (isTracked(sch.id)) {
      setApplications((prev) => prev.filter((a) => a.scholarshipId !== sch.id));
      addToast("info", "Removed from Sprint", `${sch.title} is no longer in your active pipeline.`);
    } else {
      const newApp: ApplicationRecord = {
        id: `app_${sch.id}_${Date.now()}`,
        scholarshipId: sch.id,
        stage: "saved",
        dateAdded: new Date().toISOString().split("T")[0],
        notes: `Queued from Discovery Hub. Due in ${sch.deadlineDays} days.`,
        checklist: [
          {
            id: `chk_${Date.now()}_1`,
            title: sch.requirements.transcriptsRequired
              ? "Attach Official Academic Transcript (.pdf)"
              : "Attach Student Resume",
            completed: false,
            required: true,
          },
          {
            id: `chk_${Date.now()}_2`,
            title:
              sch.requirements.lettersOfRecommendation > 0
                ? `Request ${sch.requirements.lettersOfRecommendation} Faculty Endorsement Letters`
                : "Verify Enrollment Verification Letter",
            completed: false,
            required: true,
          },
          {
            id: `chk_${Date.now()}_3`,
            title: `Draft Scholarship Essay (${sch.requirements.minWords}–${sch.requirements.maxWords} words)`,
            completed: false,
            required: true,
          },
        ],
        essayDraft: "",
        essayWordCount: 0,
        readinessScore: 30,
        rubricAnalysis: [],
      };
      setApplications((prev) => [newApp, ...prev]);
      addToast(
        "success",
        "Added to Application Sprint",
        `${sch.title} added to Saved stage with automated milestone checklist.`
      );
    }
  };

  const handleUpdateStage = (appId: string, newStage: ApplicationStage) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, stage: newStage } : app))
    );

    const app = applications.find((a) => a.id === appId);
    const sch = app ? rawScholarships.find((s) => s.id === app.scholarshipId) : null;
    const schTitle = sch?.title || "Application";

    if (newStage === "awarded") {
      try {
        confetti({
          particleCount: 110,
          spread: 75,
          origin: { y: 0.6 },
          colors: ["#A0282C", "#B8282E", "#FCECE9", "#156536", "#FAF3D8"],
        });
      } catch (e) {
        // fallback
      }
      addToast(
        "success",
        "Grant Awarded! 🎉",
        `Congratulations! ${formatCurrency(sch?.amount || 0)} applied to your financial aid ledger.`
      );
    } else {
      addToast("info", "Stage Updated", `${schTitle} transitioned to ${newStage.toUpperCase()}.`);
    }
  };

  const handleToggleChecklist = (appId: string, checkId: string) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === appId) {
          const updatedChecklist = app.checklist.map((item) =>
            item.id === checkId ? { ...item, completed: !item.completed } : item
          );
          return { ...app, checklist: updatedChecklist };
        }
        return app;
      })
    );
  };

  const handleDeleteApplication = (appId: string) => {
    const app = applications.find((a) => a.id === appId);
    const sch = app ? rawScholarships.find((s) => s.id === app.scholarshipId) : null;
    setApplications((prev) => prev.filter((a) => a.id !== appId));
    addToast("info", "Application Removed", `${sch?.title || "Grant"} removed from Sprint.`);
  };

  const handleOpenInCopilot = (sch: Scholarship) => {
    setSelectedCopilotSchId(sch.id);
    if (!isTracked(sch.id)) {
      handleToggleTrack(sch);
    }
    setIsDetailOpen(false);
    setActiveTab("copilot");
  };

  const handleSaveDraft = (
    appId: string,
    essay: string,
    readiness: number,
    rubric: RubricDimension[]
  ) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === appId) {
          return {
            ...app,
            essayDraft: essay,
            essayWordCount: essay.trim() ? essay.trim().split(/\s+/).length : 0,
            readinessScore: readiness,
            rubricAnalysis: rubric,
          };
        }
        return app;
      })
    );
    addToast("success", "Draft & Rubric Saved", `Composite readiness score updated to ${readiness}%.`);
  };

  const handleSaveProfile = (updatedStudent: StudentProfile) => {
    setStudent(updatedStudent);
    addToast(
      "success",
      "Profile Updated",
      `Recalculated match scores for ${updatedStudent.fullName} across all opportunities.`
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] flex flex-col font-sans">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        student={student}
        onOpenProfile={() => setIsProfileOpen(true)}
        savedApplicationsCount={applications.length}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* TAB 1: DISCOVER & TRANSPARENT MATCH ENGINE */}
        {activeTab === "discover" && (
          <section aria-label="Discover Scholarships" className="flex flex-col gap-6 animate-in fade-in duration-200">
            {/* Hero Banner: Warm White & Crimson accents */}
            <div className="relative overflow-hidden rounded-3xl border border-[#EDE8E1] bg-white p-6 sm:p-8 shadow-card">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#F7D2CC] bg-[#FCECE9] px-3.5 py-1 text-xs font-bold text-[#A0282C]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Explainable Match Technology</span>
                  </div>
                  <h1 className="mt-3 text-2xl sm:text-3xl font-black text-[#1F2937] tracking-tight leading-tight">
                    Every Grant Decoded. <span className="text-[#A0282C]">Zero Hidden Criteria.</span>
                  </h1>
                  <p className="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed font-medium">
                    Grantly strips away bureaucratic fog with side-by-side qualification matrices,
                    proactive deadline reminders, and an integrated application sprint pipeline.
                  </p>
                </div>

                {/* Quick Profile Summary Badge */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="rounded-2xl border border-[#EDE8E1] bg-[#FAF8F5] p-4 text-xs shadow-xs">
                    <div className="flex items-center justify-between gap-4 text-[#6B7280]">
                      <span className="font-medium">Active Scholar:</span>
                      <strong className="text-[#1F2937] font-bold">{student.fullName}</strong>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="rounded-md bg-[#FCECE9] px-2 py-0.5 text-[#A0282C] font-bold text-[11px] border border-[#F7D2CC]">
                        GPA {student.gpa.toFixed(2)}
                      </span>
                      <span className="rounded-md bg-[#E7F5ED] px-2 py-0.5 text-[#156536] font-bold text-[11px] border border-[#C3E6D1]">
                        {student.firstGeneration ? "First-Gen" : "Continuing Gen"}
                      </span>
                      <span className="rounded-md bg-[#FAF3D8] px-2 py-0.5 text-[#854D0E] font-bold text-[11px] border border-[#F5E6AC]">
                        {student.financialNeedLevel} Need
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsProfileOpen(true)}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#F7D2CC] bg-[#FCECE9] px-4 py-3 text-xs font-bold text-[#A0282C] hover:bg-[#B8282E] hover:text-white transition-all shadow-xs"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    <span>Tune Profile</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              minMatchScore={minMatchScore}
              onMinMatchScoreChange={setMinMatchScore}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              totalCount={recalculatedScholarships.length}
              filteredCount={filteredScholarships.length}
              onResetFilters={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setMinMatchScore(0);
                setSortBy("match");
              }}
            />

            {/* Scholarship Cards Grid */}
            {filteredScholarships.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#EDE8E1] bg-white p-12 text-center shadow-card">
                <HelpCircle className="mx-auto h-12 w-12 text-[#9CA3AF]" />
                <h3 className="mt-4 text-base font-bold text-[#1F2937]">
                  No scholarships matched your filters
                </h3>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Try clearing your search terms or lowering the match threshold.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setMinMatchScore(0);
                    setSortBy("match");
                  }}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#B8282E] px-4 py-2 text-xs font-bold text-white hover:bg-[#9E2025] transition-colors shadow-crimson"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredScholarships.map((sch) => (
                  <ScholarshipCard
                    key={sch.id}
                    scholarship={sch}
                    isTracked={isTracked(sch.id)}
                    onOpenDetails={(s) => {
                      setDetailScholarship(s);
                      setIsDetailOpen(true);
                    }}
                    onToggleTrack={handleToggleTrack}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: APPLICATION SPRINT / KANBAN PIPELINE */}
        {activeTab === "pipeline" && (
          <section aria-label="Application Sprint Pipeline" className="flex flex-col gap-6 animate-in fade-in duration-200">
            <ApplicationKanban
              applications={applications}
              scholarships={recalculatedScholarships}
              onUpdateStage={handleUpdateStage}
              onToggleChecklist={handleToggleChecklist}
              onDeleteApplication={handleDeleteApplication}
              onOpenCopilot={handleOpenInCopilot}
              onOpenDetails={(s) => {
                setDetailScholarship(s);
                setIsDetailOpen(true);
              }}
              onNavigateToDiscover={() => setActiveTab("discover")}
            />
          </section>
        )}

        {/* TAB 3: ESSAY COPILOT & RUBRIC WORKSHOP */}
        {activeTab === "copilot" && (
          <section aria-label="Essay Copilot Workshop" className="flex flex-col gap-6 animate-in fade-in duration-200">
            <EssayCopilot
              applications={applications}
              scholarships={recalculatedScholarships}
              selectedScholarshipId={selectedCopilotSchId}
              onSelectScholarshipId={setSelectedCopilotSchId}
              onSaveDraft={handleSaveDraft}
            />
          </section>
        )}

        {/* TAB 4: FINANCIAL AID LEDGER & IMPACT SIMULATOR */}
        {activeTab === "ledger" && (
          <section aria-label="Aid Ledger & Simulator" className="flex flex-col gap-6 animate-in fade-in duration-200">
            <FinancialAidLedger
              student={student}
              applications={applications}
              scholarships={recalculatedScholarships}
              onNavigateToSprint={() => setActiveTab("pipeline")}
            />
          </section>
        )}
      </main>

      {/* Detail Inspection Modal */}
      <ScholarshipDetailModal
        scholarship={detailScholarship}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setDetailScholarship(null);
        }}
        isTracked={detailScholarship ? isTracked(detailScholarship.id) : false}
        onToggleTrack={handleToggleTrack}
        onOpenInCopilot={handleOpenInCopilot}
      />

      {/* Student Profile Tuner Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        student={student}
        onSaveProfile={handleSaveProfile}
      />

      {/* Global Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}

