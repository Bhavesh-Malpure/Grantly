"use client";

import React, { useEffect } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export interface ToastMessage {
  id: string;
  type: "success" | "warning" | "info";
  title: string;
  description?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastProps) {
  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
      role="region"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}


function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-[#156536] shrink-0" />,
    warning: <AlertCircle className="h-5 w-5 text-[#854D0E] shrink-0" />,
    info: <Info className="h-5 w-5 text-[#A0282C] shrink-0" />,
  };

  const borders = {
    success: "border-[#C3E6D1] bg-white",
    warning: "border-[#F5E6AC] bg-white",
    info: "border-[#F7D2CC] bg-white",
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-auto flex items-start gap-3 rounded-2xl border ${borders[toast.type]} p-4 shadow-modal transition-all animate-in fade-in slide-in-from-bottom-2`}
    >
      {icons[toast.type]}
      <div className="flex-1 text-xs">
        <h4 className="font-bold text-[#1F2937]">{toast.title}</h4>
        {toast.description && (
          <p className="mt-0.5 text-[#4B5563] leading-relaxed font-medium">{toast.description}</p>
        )}
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="rounded-lg p-1 text-[#9CA3AF] hover:text-[#1F2937] hover:bg-[#FAF8F5] transition-colors focus-visible:ring-1 focus-visible:ring-[#B8282E]"
        aria-label="Dismiss notification"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

