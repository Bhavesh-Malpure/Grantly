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

