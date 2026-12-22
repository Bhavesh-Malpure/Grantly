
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
export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  minMatchScore,
  onMinMatchScoreChange,
  sortBy,
  onSortByChange,
  totalCount,
  filteredCount,
  onResetFilters,
}: FilterBarProps) {
  const isFiltered =
    searchQuery !== "" ||
    selectedCategory !== "All" ||
    minMatchScore > 0 ||
    sortBy !== "match";

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#EDE8E1] bg-white p-4 sm:p-5 shadow-card">
      {/* Top row: Search input + Sorting + Reset */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by grant name, keywords, provider, or requirements..."
            aria-label="Search scholarships"
            className="w-full rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] py-2.5 pl-10 pr-4 text-xs sm:text-sm text-[#1F2937] placeholder-[#9CA3AF] transition-all focus:border-[#B8282E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B8282E]/20"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-xs text-[#6B7280] hover:text-[#1F2937]"
              aria-label="Clear search input"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sorting Dropdown & Match threshold */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] px-3 py-1.5 text-xs text-[#374151]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6B7280]" />
            <label htmlFor="sort-select" className="text-[#6B7280] sr-only">Sort by</label>
            <span className="text-[#6B7280] text-[11px] font-medium">Sort:</span>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as any)}
              className="bg-transparent text-xs text-[#1F2937] font-semibold focus:outline-none cursor-pointer"
            >
              <option value="match" className="bg-white text-[#1F2937]">Highest Match</option>
              <option value="deadline" className="bg-white text-[#1F2937]">Deadline (Soonest)</option>
              <option value="amount" className="bg-white text-[#1F2937]">Award Amount</option>
              <option value="effort" className="bg-white text-[#1F2937]">Lowest Effort</option>
            </select>
          </div>

          {/* Quick Match threshold pill */}
          <div className="flex items-center gap-1 rounded-xl border border-[#EDE8E1] bg-[#FAF8F5] p-1 text-xs">
            <button
              onClick={() => onMinMatchScoreChange(0)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                minMatchScore === 0
                  ? "bg-[#B8282E] text-white shadow-xs"
                  : "text-[#6B7280] hover:text-[#1F2937]"
              }`}
            >
              All Matches
            </button>
            <button
              onClick={() => onMinMatchScoreChange(80)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                minMatchScore === 80
                  ? "bg-[#B8282E] text-white shadow-xs"
                  : "text-[#6B7280] hover:text-[#1F2937]"
              }`}
            >
              80%+
            </button>
            <button
              onClick={() => onMinMatchScoreChange(90)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                minMatchScore === 90
                  ? "bg-[#B8282E] text-white shadow-xs"
                  : "text-[#6B7280] hover:text-[#1F2937]"
              }`}
            >
              90%+ Prime
            </button>
          </div>

          {isFiltered && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1.5 rounded-xl border border-[#EDE8E1] bg-[#FCECE9] px-2.5 py-1.5 text-xs font-semibold text-[#A0282C] hover:bg-[#F7D2CC] transition-colors"
              title="Reset all search filters"
            >
              <RotateCcw className="h-3 w-3 text-[#A0282C]" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>


      {/* Category Pills & Count indicator */}
      <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between border-t border-[#EDE8E1]">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-[#B8282E] text-white shadow-sm"
                    : "border border-[#EDE8E1] bg-[#FAF8F5] text-[#4B5563] hover:border-[#F7D2CC] hover:bg-[#FCECE9] hover:text-[#A0282C]"
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>


        <div className="text-[11px] text-[#6B7280] font-medium">
          Showing <span className="text-[#1F2937] font-bold">{filteredCount}</span> of {totalCount} verified scholarships
        </div>
      </div>
    </div>
  );
}
