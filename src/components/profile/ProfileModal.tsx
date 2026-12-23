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
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#1F2937] font-semibold focus:border-[#B8282E] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#B8282E]"
                required
              />
            </div>

            <div>
              <label htmlFor="student-uni" className="block text-xs font-bold text-[#374151]">
                Enrolled University
              </label>
              <input
                id="student-uni"
                type="text"
                value={formData.university}
                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#1F2937] font-semibold focus:border-[#B8282E] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#B8282E]"
                required
              />
            </div>
          </div>

          {/* Major */}
          <div>
            <label htmlFor="student-major" className="block text-xs font-bold text-[#374151]">
              Declared Major / Field of Study
            </label>
            <select
              id="student-major"
              value={formData.major}
              onChange={(e) => setFormData({ ...formData, major: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#1F2937] font-semibold focus:border-[#B8282E] focus:bg-white focus:outline-none cursor-pointer"
            >
              {MAJORS.map((m) => (
                <option key={m} value={m} className="bg-white text-[#1F2937]">
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* GPA Slider */}
          <div className="rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] p-3.5">
            <div className="flex items-center justify-between">
              <label htmlFor="student-gpa" className="text-xs font-bold text-[#1F2937]">
                Cumulative GPA
              </label>
              <span className="text-sm font-black text-[#A0282C]">
                {formData.gpa.toFixed(2)}
              </span>
            </div>
            <input
              id="student-gpa"
              type="range"
              min="2.5"
              max="4.0"
              step="0.01"
              value={formData.gpa}
              onChange={(e) => setFormData({ ...formData, gpa: parseFloat(e.target.value) })}
              className="mt-2 w-full accent-[#B8282E] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#6B7280] mt-1 font-medium">
              <span>2.50 (Pass)</span>
              <span>3.00 (Good)</span>
              <span>3.50 (Honors)</span>
              <span>4.00 (Perfect)</span>
            </div>
          </div>

          {/* Community Hours & First Gen */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] p-3.5">
              <div className="flex items-center justify-between">
                <label htmlFor="student-hours" className="text-xs font-bold text-[#1F2937]">
                  Volunteer / Service Hours
                </label>
                <span className="text-xs font-black text-[#A0282C]">
                  {formData.communityServiceHours} hrs
                </span>
              </div>
              <input
                id="student-hours"
                type="range"
                min="0"
                max="100"
                step="2"
                value={formData.communityServiceHours}
                onChange={(e) =>
                  setFormData({ ...formData, communityServiceHours: parseInt(e.target.value, 10) })
                }
                className="mt-2 w-full accent-[#B8282E] cursor-pointer"
              />
              <span className="text-[10px] text-[#6B7280] block mt-1">
                Apex & Atlas grants recommend &ge; 50 hrs
              </span>
            </div>

            {/* First-Gen Toggle */}
            <div className="flex flex-col justify-between rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] p-3.5">
              <div>
                <span className="text-xs font-bold text-[#1F2937]">First-Generation Student</span>
                <p className="text-[10px] text-[#6B7280] mt-0.5">
                  Neither parent completed a 4-year degree
                </p>
              </div>

              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, firstGeneration: true })}
                  className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-all ${
                    formData.firstGeneration
                      ? "bg-[#FCECE9] text-[#A0282C] border border-[#F7D2CC]"
                      : "bg-white text-[#6B7280] border border-[#EDE8E1]"
                  }`}
                >
                  Yes (First-Gen)
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, firstGeneration: false })}
                  className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-all ${
                    !formData.firstGeneration
                      ? "bg-[#FCECE9] text-[#A0282C] border border-[#F7D2CC]"
                      : "bg-white text-[#6B7280] border border-[#EDE8E1]"
                  }`}
                >
                  No
                </button>
              </div>
            </div>
          </div>

          {/* Need Level & Tuition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="need-level" className="block text-xs font-bold text-[#374151]">
                FAFSA Need Tier
              </label>
              <select
                id="need-level"
                value={formData.financialNeedLevel}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    financialNeedLevel: e.target.value as "Low" | "Moderate" | "High",
                  })
                }
                className="mt-1 w-full rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#1F2937] font-semibold focus:border-[#B8282E] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="High" className="bg-white text-[#1F2937]">
                  High Need (Pell Eligible / EFC &lt; $3,500)
                </option>
                <option value="Moderate" className="bg-white text-[#1F2937]">
                  Moderate Need
                </option>
                <option value="Low" className="bg-white text-[#1F2937]">
                  Low Need / Merit-Oriented
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="tuition-input" className="block text-xs font-bold text-[#374151]">
                Annual Cost of Attendance ($)
              </label>
              <input
                id="tuition-input"
                type="number"
                value={formData.totalTuitionAnnual}
                onChange={(e) =>
                  setFormData({ ...formData, totalTuitionAnnual: parseInt(e.target.value, 10) || 0 })
                }
                className="mt-1 w-full rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#1F2937] font-semibold focus:border-[#B8282E] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EDE8E1]">
            <button
              type="button"
              onClick={handleResetToDefault}
              className="flex items-center gap-1.5 text-xs font-medium text-[#6B7280] hover:text-[#A0282C] transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset to Defaults</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#4B5563] hover:bg-white hover:text-[#1F2937] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-xl bg-[#B8282E] px-5 py-2 text-xs font-bold text-white hover:bg-[#9E2025] transition-all shadow-crimson"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Apply & Recalculate Matches</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
