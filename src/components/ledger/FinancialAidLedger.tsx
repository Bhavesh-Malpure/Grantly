
"use client";

import React, { useState } from "react";
import { 
  TrendingUp, 
  ArrowUpRight, 
  Sliders
} from "lucide-react";
import { StudentProfile, ApplicationRecord } from "@/types/application";
import { Scholarship } from "@/types/scholarship";
import { formatCurrency } from "@/lib/utils";

interface FinancialAidLedgerProps {
  student: StudentProfile;
  applications: ApplicationRecord[];
  scholarships: Scholarship[];
  onNavigateToSprint: () => void;
}

export function FinancialAidLedger({
  student,
  applications,
  scholarships,
  onNavigateToSprint,
}: FinancialAidLedgerProps) {
  const awardedApps = applications.filter((a) => a.stage === "awarded");
  const actualAwardedAmount = awardedApps.reduce((sum, a) => {
    const sch = scholarships.find((s) => s.id === a.scholarshipId);
    return sum + (sch ? sch.amount : 0);
  }, 0);

  const inFlightApps = applications.filter(
    (a) => a.stage === "drafting" || a.stage === "review" || a.stage === "submitted"
  );
  const inFlightAmount = inFlightApps.reduce((sum, a) => {
    const sch = scholarships.find((s) => s.id === a.scholarshipId);
    return sum + (sch ? sch.amount : 0);
  }, 0);

  const [simulateWinApex, setSimulateWinApex] = useState<boolean>(true);
  const [simulateWinHorizon, setSimulateWinHorizon] = useState<boolean>(false);

  const apexAmount = 12000;
  const horizonAmount = 8500;

  const simulatedAdditional =
    (simulateWinApex ? apexAmount : 0) + (simulateWinHorizon ? horizonAmount : 0);

  const totalTuition = student.totalTuitionAnnual;
  const institutionalAid = student.existingInstitutionalAid;
    const baselineRemaining = Math.max(0, totalTuition - institutionalAid - actualAwardedAmount);
  const simulatedRemaining = Math.max(
    0,
    totalTuition - institutionalAid - actualAwardedAmount - simulatedAdditional
  );

  const totalSimulatedAid = institutionalAid + actualAwardedAmount + simulatedAdditional;
  const fundedPercent = Math.min(100, Math.round((totalSimulatedAid / totalTuition) * 100));

  const debtSaved = Math.round(simulatedAdditional * 1.36);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Ledger Overview */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#FCECE9] px-2.5 py-0.5 text-xs font-bold text-[#A0282C] border border-[#F7D2CC]">
              Financial Aid Intelligence
            </span>
            <span className="text-xs text-[#6B7280]">Net Cost & Loan Avoidance</span>
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-[#1F2937]">
            Tuition Gap & Award Ledger
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">
              Academic Year
            </span>
            <div className="text-sm font-black text-[#A0282C]">2026 – 2027</div>
          </div>
        </div>
      </div>

      {/* Primary Metrics 4-Box Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card">
          <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">
            Total Annual Tuition & Fees
          </span>
          <div className="mt-1 text-2xl font-black text-[#1F2937]">
            {formatCurrency(totalTuition)}
          </div>
          <span className="text-[11px] text-[#6B7280]">Billed by {student.university}</span>
        </div>


        <div className="rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card">
          <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">
            Institutional Aid Secured
          </span>
          <div className="mt-1 text-2xl font-black text-[#156536]">
            {formatCurrency(institutionalAid)}
          </div>
          <span className="text-[11px] text-[#156536] font-semibold">Pell Grant & University Merit</span>
        </div>

        <div className="rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card">
          <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">
            Grantly Pipeline Potential
          </span>
          <div className="mt-1 text-2xl font-black text-[#A0282C]">
            {formatCurrency(inFlightAmount)}
          </div>
          <span className="text-[11px] text-[#6B7280]">
            {inFlightApps.length} grants actively in drafting/review
          </span>
        </div>

        <div className="rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card">
          <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-bold">
            Remaining Tuition Gap
          </span>
          <div className={`mt-1 text-2xl font-black ${baselineRemaining > 0 ? "text-[#854D0E]" : "text-[#156536]"}`}>
            {formatCurrency(baselineRemaining)}
          </div>
          <span className="text-[11px] text-[#6B7280]">Unmet need before pending awards</span>
        </div>
      </div>

      {/* Visual Stacked Progress Bar */}
      <div className="rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
            Funding Coverage Progress
          </h3>
          <span className="text-xs font-extrabold text-[#A0282C]">
            {fundedPercent}% Funded ({formatCurrency(totalSimulatedAid)} / {formatCurrency(totalTuition)})
          </span>
        </div>

        <div className="mt-3.5 h-4 w-full overflow-hidden rounded-full bg-[#FAF8F5] border border-[#EDE8E1] flex">
          {/* Institutional Aid Portion */}
          <div
            className="h-full bg-[#156536] transition-all duration-500"
            style={{ width: `${(institutionalAid / totalTuition) * 100}%` }}
            title={`Institutional Aid: ${formatCurrency(institutionalAid)}`}
