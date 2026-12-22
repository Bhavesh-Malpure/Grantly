
"use client";

import React from "react";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { ScholarshipCategory } from "@/types/scholarship";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: ScholarshipCategory;
  onCategoryChange: (category: ScholarshipCategory) => void;
  minMatchScore: number;
  onMinMatchScoreChange: (score: number) => void;
  sortBy: "match" | "deadline" | "amount" | "effort";
  onSortByChange: (sort: "match" | "deadline" | "amount" | "effort") => void;
  totalCount: number;
  filteredCount: number;
  onResetFilters: () => void;
}

const CATEGORIES: ScholarshipCategory[] = [
  "All",
  "STEM",
  "First-Gen",
  "Merit-Based",
  "Need-Based",
  "Underrepresented",
];
