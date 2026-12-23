"use client";

import React, { useState } from "react";
import { 
  X, 
  SlidersHorizontal, 
  Sparkles, 
  RotateCcw
} from "lucide-react";
import { StudentProfile } from "@/types/application";
import { CURRENT_STUDENT } from "@/lib/mockData";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile;
  onSaveProfile: (updatedStudent: StudentProfile) => void;
}

const MAJORS = [
  "Computer Science & Data Ethics",
  "Software Engineering",
  "Data Science",
  "Electrical & Computer Engineering",
  "Civil & Environmental Engineering",
  "Biomedical Sciences & Public Health",
  "Economics & Social Policy",
  "English & Comparative Literature",
];

export function ProfileModal({
  isOpen,
  onClose,
  student,
  onSaveProfile,
}: ProfileModalProps) {
  const [formData, setFormData] = useState<StudentProfile>({ ...student });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  const handleResetToDefault = () => {
    setFormData({ ...CURRENT_STUDENT });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/40 backdrop-blur-sm animate-in fade-in"
    >
      <div
        className="relative w-full max-w-xl rounded-3xl border border-[#EDE8E1] bg-white p-6 sm:p-8 shadow-modal max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-[#6B7280] hover:bg-[#FAF8F5] hover:text-[#1F2937] transition-colors focus-visible:ring-2 focus-visible:ring-[#B8282E]"
          aria-label="Close dialog"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCECE9] text-[#A0282C]">
            <SlidersHorizontal className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#FCECE9] px-2 py-0.5 text-[10px] font-bold text-[#A0282C] border border-[#F7D2CC]">
                Interactive Profile Tuner
              </span>
            </div>
            <h2 id="profile-modal-title" className="text-xl font-extrabold text-[#1F2937]">
              Student Eligibility Parameters
            </h2>
            <p className="text-xs text-[#6B7280]">
              Tuning these values instantly recalculates qualification scores across the database.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Full Name & University */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="student-name" className="block text-xs font-bold text-[#374151]">
                Student Full Name
              </label>
              <input
                id="student-name"
