import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDaysRemainingLabel(days: number): {
  text: string;
  urgent: boolean;
  warning: boolean;
  badgeClass: string;
} {
  if (days <= 0) {
    return {
      text: "Deadline Today",
      urgent: true,
      warning: false,
      badgeClass: "bg-[#FDF2F2] text-[#B8282E] border-[#F7D2CC]",
    };
  }
  if (days <= 14) {
    return {
      text: `${days}d left (Closing soon)`,
      urgent: true,
      warning: false,
      badgeClass: "bg-[#FDF2F2] text-[#B8282E] border-[#F7D2CC]",
    };
  }
  if (days <= 30) {
    return {
      text: `${days} days left`,
      urgent: false,
      warning: true,
      badgeClass: "bg-[#FAF3D8] text-[#854D0E] border-[#F5E6AC]",
    };
  }
  return {
    text: `${days} days left`,
    urgent: false,
    warning: false,
    badgeClass: "bg-[#E7F5ED] text-[#156536] border-[#C3E6D1]",
  };
}

export function getMatchScoreTheme(score: number): {
  color: string;
  badgeBg: string;
  borderColor: string;
  label: string;
} {
  if (score >= 90) {
    return {
      color: "text-[#156536]",
      badgeBg: "bg-[#E7F5ED] text-[#156536] border-[#C3E6D1]",
      borderColor: "border-[#C3E6D1]",
      label: "Prime Match",
    };
  }
  if (score >= 80) {
    return {
      color: "text-[#A0282C]",
      badgeBg: "bg-[#FCECE9] text-[#A0282C] border-[#F7D2CC]",
      borderColor: "border-[#F7D2CC]",
      label: "Strong Match",
    };
  }
  if (score >= 70) {
    return {
      color: "text-[#854D0E]",
      badgeBg: "bg-[#FAF3D8] text-[#854D0E] border-[#F5E6AC]",
      borderColor: "border-[#F5E6AC]",
      label: "Viable Match",
    };
  }
  return {
    color: "text-[#4B5563]",
    badgeBg: "bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB]",
    borderColor: "border-[#E5E7EB]",
    label: "Reach",
  };
}

