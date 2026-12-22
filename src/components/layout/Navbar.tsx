
"use client";

import React, { useState } from "react";
import { 
  Sparkles, 
  Layers, 
  FileEdit, 
  PieChart, 
  User, 
  Menu, 
  X, 
  Clock, 
  GraduationCap,
  SlidersHorizontal
} from "lucide-react";
import { StudentProfile } from "@/types/application";

interface NavbarProps {
  activeTab: "discover" | "pipeline" | "copilot" | "ledger";
  onTabChange: (tab: "discover" | "pipeline" | "copilot" | "ledger") => void;
  student: StudentProfile;
  onOpenProfile: () => void;
  savedApplicationsCount: number;
}

export function Navbar({
  activeTab,
  onTabChange,
  student,
  onOpenProfile,
  savedApplicationsCount,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      id: "discover" as const,
      label: "Discover & Match",
      icon: Sparkles,
      badge: null,
    },
    {
      id: "pipeline" as const,
      label: "Application Sprint",
      icon: Layers,
      badge: savedApplicationsCount > 0 ? savedApplicationsCount : null,
    },
    {
      id: "copilot" as const,
      label: "Essay Copilot",
      icon: FileEdit,
      badge: "Rubric",
    },
    {
      id: "ledger" as const,
      label: "Aid Simulator",
      icon: PieChart,
      badge: null,
    },
  ];

    return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EDE8E1] bg-white/95 backdrop-blur-md shadow-sm transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onTabChange("discover")}
            className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8282E] rounded-lg p-1"
            aria-label="Grantly Home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A0282C] text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-[#A0282C]">
                  Grantly
                </span>
                <span className="hidden sm:inline-block rounded-full bg-[#FCECE9] px-2 py-0.5 text-[10px] font-semibold text-[#A0282C] border border-[#F7D2CC]">
                  Scholarship Experience
                </span>
              </div>
              <p className="hidden text-xs text-[#6B7280] md:block font-medium">
                Higher Education Financial Assistance
              </p>
            </div>
          </button>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`group relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#B8282E] text-white shadow-crimson"
                    : "text-[#374151] hover:bg-[#FCECE9] hover:text-[#A0282C]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-[#6B7280] group-hover:text-[#A0282C]"}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#FCECE9] text-[#A0282C] border border-[#F7D2CC]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right side Profile & Urgent Alert preview */}
        <div className="flex items-center gap-3">
          {/* Quick Urgency Indicator */}
          <div className="hidden lg:flex items-center gap-2 rounded-xl bg-[#FAF3D8] border border-[#F5E6AC] px-2.5 py-1 text-xs text-[#854D0E] font-medium">
            <Clock className="h-3.5 w-3.5 text-[#854D0E]" />
            <span>2 deadlines in &lt; 25d</span>
          </div>

          {/* Student Profile Pill / Interactive Tuner trigger */}
          <button
            onClick={onOpenProfile}
            className="group flex items-center gap-2.5 rounded-xl border border-[#EDE8E1] bg-white px-3 py-1.5 text-left text-xs transition-all hover:border-[#A0282C]/50 hover:bg-[#FAF8F5] focus-visible:ring-2 focus-visible:ring-[#B8282E] shadow-sm"
            aria-label={`Student Profile: ${student.fullName}, GPA ${student.gpa}. Click to adjust matching criteria.`}
            title="Click to adjust student criteria and see real-time match scores recalculate"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FCECE9] text-[#A0282C] font-bold">
              <User className="h-4 w-4" />
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[#1F2937]">{student.fullName}</span>
                <SlidersHorizontal className="h-3 w-3 text-[#A0282C] group-hover:rotate-45 transition-transform" />
              </div>
              <span className="text-[11px] text-[#6B7280]">
                GPA {student.gpa.toFixed(2)} • {student.major.split("&")[0]}
              </span>
            </div>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EDE8E1] bg-white text-[#374151] hover:text-[#A0282C] md:hidden shadow-sm"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      
      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#EDE8E1] bg-white px-4 py-4 md:hidden shadow-lg">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold ${
                    isActive
                      ? "bg-[#B8282E] text-white"
                      : "text-[#374151] hover:bg-[#FCECE9]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-[#6B7280]"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="rounded-full bg-[#FCECE9] px-2 py-0.5 text-xs text-[#A0282C] border border-[#F7D2CC]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              onClick={() => {
                onOpenProfile();
                setMobileMenuOpen(false);
              }}
              className="mt-2 flex items-center gap-3 rounded-xl border border-[#F7D2CC] bg-[#FCECE9] px-4 py-3 text-sm font-semibold text-[#A0282C]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Adjust Eligibility Profile ({student.fullName})</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
