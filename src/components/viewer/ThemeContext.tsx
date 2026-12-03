"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type PresentationTheme =
  | "ph-royal-purple"
  | "ph-neon-violet"
  | "ph-brand"
  | "cyber-cyan"
  | "sunset-amber"
  // Extra experimental themes (quick checking, not design-system bound)
  | "daylight"
  | "solarized-light"
  | "dim-slate"
  | "nord"
  | "dracula"
  | "solarized-dark";

export interface ThemeOption {
  id: PresentationTheme;
  name: string;
  accent: string;
  bg: string;
  qc: string;
  isLight?: boolean;
}

export const THEME_STORAGE_KEY = "qa-deck-theme";
export const DEFAULT_THEME: PresentationTheme = "ph-royal-purple";

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "ph-royal-purple",
    name: "PH Royal Purple (Default)",
    accent: "#A78BFA",
    bg: "#0E0920",
    qc: "#67E8F9",
  },
  {
    id: "ph-neon-violet",
    name: "PH Neon Violet",
    accent: "#B07CFF",
    bg: "#0D0A1A",
    qc: "#22D3EE",
  },
  {
    id: "ph-brand",
    name: "PH Brand Faithful",
    accent: "#7E2CC2",
    bg: "#0E0122",
    qc: "#5056E5",
  },
  {
    id: "cyber-cyan",
    name: "Cyber Cyan",
    accent: "#00F0FF",
    bg: "#080C14",
    qc: "#38BDF8",
  },
  {
    id: "sunset-amber",
    name: "Sunset Amber",
    accent: "#F59E0B",
    bg: "#131215",
    qc: "#FB923C",
  },
  // --- Extra experimental themes ---
  {
    id: "daylight",
    name: "Daylight (Light)",
    accent: "#4F46E5",
    bg: "#F8FAFC",
    qc: "#0891B2",
    isLight: true,
  },
  {
    id: "solarized-light",
    name: "Solarized Light",
    accent: "#268BD2",
    bg: "#FDF6E3",
    qc: "#2AA198",
    isLight: true,
  },
  {
    id: "dim-slate",
    name: "Dim Slate (Soft Dark)",
    accent: "#2DD4BF",
    bg: "#1E293B",
    qc: "#38BDF8",
  },
  {
    id: "nord",
    name: "Nord (Muted Dark)",
    accent: "#88C0D0",
    bg: "#2E3440",
    qc: "#8FBCBB",
  },
  {
    id: "dracula",
    name: "Dracula",
    accent: "#BD93F9",
    bg: "#282A36",
    qc: "#8BE9FD",
  },
  {
    id: "solarized-dark",
    name: "Solarized Dark",
    accent: "#268BD2",
    bg: "#002B36",
    qc: "#2AA198",
  },
];

const VALID_THEME_IDS = new Set<string>(THEME_OPTIONS.map((t) => t.id));

export function isValidTheme(value: string | null | undefined): value is PresentationTheme {
  return typeof value === "string" && VALID_THEME_IDS.has(value);
}

export function getThemeOption(theme: PresentationTheme): ThemeOption {
  return THEME_OPTIONS.find((t) => t.id === theme) ?? THEME_OPTIONS[0]!;
}

export function isLightTheme(theme: PresentationTheme): boolean {
  return Boolean(getThemeOption(theme).isLight);
}

interface ThemeContextValue {
  theme: PresentationTheme;
  themeOption: ThemeOption;
  isLight: boolean;
  setTheme: (theme: PresentationTheme) => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  toggleModal: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  themeOption: THEME_OPTIONS[0]!,
  isLight: false,
  setTheme: () => {},
  isModalOpen: false,
  openModal: () => {},
  closeModal: () => {},
  toggleModal: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<PresentationTheme>(DEFAULT_THEME);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const applyTheme = useCallback((nextTheme: PresentationTheme, persist: boolean) => {
    setThemeState(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {}
    }
  }, []);

  useEffect(() => {
    try {
      const urlTheme = new URLSearchParams(window.location.search).get("theme");
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      const legacy = localStorage.getItem("home-theme");
      const initial = isValidTheme(urlTheme)
        ? urlTheme
        : isValidTheme(saved)
          ? saved
          : isValidTheme(legacy)
            ? legacy
            : DEFAULT_THEME;

      applyTheme(initial, isValidTheme(urlTheme) || (!isValidTheme(saved) && isValidTheme(legacy)));
    } catch {
      document.documentElement.setAttribute("data-theme", DEFAULT_THEME);
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY && isValidTheme(e.newValue)) {
        applyTheme(e.newValue, false);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [applyTheme]);

  const setTheme = useCallback(
    (newTheme: PresentationTheme) => {
      applyTheme(newTheme, true);
    },
    [applyTheme],
  );

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);
  const toggleModal = useCallback(() => setIsModalOpen((prev) => !prev), []);

  // Global keydown listener for 'T' / 'Escape'
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        toggleModal();
      } else if (e.key === "Escape") {
        closeModal();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleModal, closeModal]);

  const themeOption = getThemeOption(theme);
  const isLight = Boolean(themeOption.isLight);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeOption,
        isLight,
        setTheme,
        isModalOpen,
        openModal,
        closeModal,
        toggleModal,
      }}
    >
      {children}

      {/* Global Theme Picker Modal */}
      {isModalOpen && (
        <div
          className="theme-modal-backdrop open"
          role="dialog"
          aria-modal="true"
          aria-label="Choose Theme"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="theme-modal">
            <div className="theme-modal-title">
              <span>Choose Theme</span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close theme picker"
                className="theme-modal-close"
              >
                ✕
              </button>
            </div>
            <div className="theme-modal-sub">
              Applies to all pages & decks · Press &apos;T&apos; anytime
            </div>

            <div className="theme-list">
              {THEME_OPTIONS.map((opt) => {
                const isActive = opt.id === theme;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`theme-option ${isActive ? "active" : ""}`}
                    onClick={() => {
                      setTheme(opt.id);
                      closeModal();
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          background: opt.accent,
                          display: "inline-block",
                          boxShadow: `0 0 10px ${opt.accent}`,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                          fontSize: "15px",
                          color: isActive ? "var(--accent)" : "var(--cream)",
                        }}
                      >
                        {opt.name}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span
                        style={{
                          width: "12px",
                          height: "12px",
                          borderRadius: "3px",
                          background: opt.bg,
                          border: "1px solid var(--gray-line)",
                        }}
                      />
                      <span
                        style={{
                          width: "12px",
                          height: "12px",
                          borderRadius: "3px",
                          background: opt.qc,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
