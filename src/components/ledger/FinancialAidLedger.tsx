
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
  
