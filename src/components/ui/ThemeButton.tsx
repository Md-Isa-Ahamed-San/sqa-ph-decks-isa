"use client";

import React from "react";
import { Palette } from "lucide-react";
import { useTheme } from "~/components/viewer/ThemeContext";

interface ThemeButtonProps {
  compact?: boolean;
  className?: string;
}

export function ThemeButton({ compact = false, className = "" }: ThemeButtonProps) {
  const { themeOption, toggleModal } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleModal}
      aria-label={`Switch theme (current: ${themeOption.name})`}
      title={`Theme: ${themeOption.name} — click or press T`}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--gray-line)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--cream-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--cream)] ${className}`}
    >
      <span
        className="h-2.5 w-2.5 shrink-0 rounded-full"
        style={{ background: themeOption.accent }}
      />
      <Palette className="h-3.5 w-3.5" />
      {!compact && (
        <span className="hidden max-w-[120px] truncate lg:inline">
          {themeOption.name.replace(/\s*\([^)]*\)$/, "")}
        </span>
      )}
    </button>
  );
}
