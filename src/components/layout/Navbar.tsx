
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
