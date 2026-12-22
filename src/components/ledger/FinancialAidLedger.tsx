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
          />
          {/* Actual Awarded Portion */}
          {actualAwardedAmount > 0 && (
            <div
              className="h-full bg-[#B8282E] transition-all duration-500"
              style={{ width: `${(actualAwardedAmount / totalTuition) * 100}%` }}
              title={`Grantly Awarded: ${formatCurrency(actualAwardedAmount)}`}
            />
          )}
          {/* Simulated Additional Portion */}
          {simulatedAdditional > 0 && (
            <div
              className="h-full bg-[#F7D2CC] border-r border-[#A0282C] transition-all duration-500"
              style={{ width: `${(simulatedAdditional / totalTuition) * 100}%` }}
              title={`Simulated Potential: ${formatCurrency(simulatedAdditional)}`}
            />
          )}
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#156536]" />
            <span className="text-[#374151] font-medium">
              Institutional Aid ({formatCurrency(institutionalAid)})
            </span>
          </div>
          {actualAwardedAmount > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#B8282E]" />
              <span className="text-[#374151] font-medium">
                Awarded Grants ({formatCurrency(actualAwardedAmount)})
              </span>
            </div>
          )}
          {simulatedAdditional > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#F7D2CC] border border-[#A0282C]" />
              <span className="text-[#A0282C] font-bold">
                Simulated Win ({formatCurrency(simulatedAdditional)})
              </span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#E5E7EB]" />
            <span className="text-[#6B7280]">
              Remaining Gap ({formatCurrency(simulatedRemaining)})
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Scenario Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: What-If Toggles */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-[#A0282C]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                What-If Scenario Simulator
              </h3>
            </div>
            <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
              Toggle specific in-progress scholarships to project how winning them collapses your
              tuition gap and eliminates high-interest student borrowing.
            </p>

            <div className="mt-4 space-y-3">
              <label
                className={`flex items-center justify-between rounded-xl border p-3.5 cursor-pointer transition-all ${
                  simulateWinApex
                    ? "border-[#F7D2CC] bg-[#FCECE9]"
                    : "border-[#EDE8E1] bg-[#FAF8F5]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={simulateWinApex}
                    onChange={(e) => setSimulateWinApex(e.target.checked)}
                    className="h-4 w-4 rounded border-[#EDE8E1] text-[#B8282E] focus:ring-[#B8282E] cursor-pointer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#1F2937]">
                      Win Apex NextGen Computing Fellowship
                    </h4>
                    <span className="text-[11px] text-[#6B7280]">96% match • In Drafting stage</span>
                  </div>
                </div>
                <span className="text-xs font-black text-[#A0282C]">+$12,000</span>
              </label>

              <label
                className={`flex items-center justify-between rounded-xl border p-3.5 cursor-pointer transition-all ${
                  simulateWinHorizon
                    ? "border-[#F7D2CC] bg-[#FCECE9]"
                    : "border-[#EDE8E1] bg-[#FAF8F5]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={simulateWinHorizon}
                    onChange={(e) => setSimulateWinHorizon(e.target.checked)}
                    className="h-4 w-4 rounded border-[#EDE8E1] text-[#B8282E] focus:ring-[#B8282E] cursor-pointer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#1F2937]">
                      Win Horizon First-Gen Pioneer Grant
                    </h4>
                    <span className="text-[11px] text-[#6B7280]">92% match • In Review stage</span>
                  </div>
                </div>
                <span className="text-xs font-black text-[#A0282C]">+$8,500</span>
              </label>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[#EDE8E1] flex items-center justify-between">
            <span className="text-xs text-[#6B7280] font-medium">
              Total Simulated Additional Grant Aid:
            </span>
            <span className="text-sm font-black text-[#A0282C]">
              {formatCurrency(simulatedAdditional)}
            </span>
          </div>
        </div>

        {/* Right: Impact & Debt Avoidance projection */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#EDE8E1] bg-white p-5 shadow-card">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#156536]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Debt Elimination & Financial Runway
              </h3>
            </div>

            <div className="mt-4 rounded-xl border border-[#C3E6D1] bg-[#E7F5ED] p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#156536] font-bold">
                Projected Loan Principal & Interest Avoided
              </span>
              <div className="mt-1 text-2xl font-black text-[#156536]">
                {formatCurrency(debtSaved)}
              </div>
              <p className="mt-1 text-[11px] text-[#156536]/80 leading-relaxed font-medium">
                Calculated on standard 10-year repayment (6.53% APR). Winning these simulated awards
                completely relieves you from private student loans this academic year.
              </p>
            </div>

            <div className="mt-4 rounded-xl bg-[#FAF8F5] p-4 border border-[#EDE8E1]">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6B7280] font-medium">Projected Net Tuition Gap:</span>
                <span className={`font-bold ${simulatedRemaining === 0 ? "text-[#156536]" : "text-[#854D0E]"}`}>
                  {simulatedRemaining === 0 ? "$0 (Fully Covered!)" : formatCurrency(simulatedRemaining)}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-[#6B7280] font-medium">Total Educational Security:</span>
                <span className="font-bold text-[#A0282C]">{fundedPercent}% of Annual Cost</span>
              </div>
            </div>
          </div>

          <button
            onClick={onNavigateToSprint}
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#FAF8F5] px-4 py-2.5 text-xs font-bold text-[#A0282C] hover:bg-[#FCECE9] transition-colors border border-[#EDE8E1]"
          >
            <span>Review Applications in Sprint Kanban</span>
            <ArrowUpRight className="h-4 w-4 text-[#A0282C]" />
          </button>
        </div>
      </div>
    </div>
  );
}
