"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

/* -------------------------------------------------------------------------- */
/*  تعریف انواع تنظیمات تم                                                     */
/* -------------------------------------------------------------------------- */

export type ThemeMode = "light" | "dark";
export type AccentColor = "teal" | "emerald" | "blue" | "violet" | "rose" | "amber";
export type FontFamily = "vazirmatn" | "markazi" | "noto";
export type FontScale = "sm" | "md" | "lg";

export type ThemeSettings = {
  mode: ThemeMode;
  accent: AccentColor;
  font: FontFamily;
  scale: FontScale;
  // --- تنظیمات دسترسی‌پذیری ---
  highlightLinks: boolean; // پیوندهای برجسته (underline)
  textSpacing: boolean; // فاصله متن (letter/word spacing)
  lineHeight: boolean; // ارتفاع خط بیشتر
  bigCursor: boolean; // مکان نمای بزرگ
};

const DEFAULT_SETTINGS: ThemeSettings = {
  mode: "light",
  accent: "teal",
  font: "vazirmatn",
  scale: "md",
  highlightLinks: false,
  textSpacing: false,
  lineHeight: false,
  bigCursor: false,
};

const STORAGE_KEY = "amintaraz-theme";

/* -------------------------------------------------------------------------- */
/*  خواندن/نوشتن تنظیمات از localStorage                                       */
/* -------------------------------------------------------------------------- */

function loadSettings(): ThemeSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ThemeSettings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(s: ThemeSettings) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

/* -------------------------------------------------------------------------- */
/*  اعمال تنظیمات روی <html>                                                   */
/* -------------------------------------------------------------------------- */

function applySettings(s: ThemeSettings) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  // Mode
  if (s.mode === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  // Accent
  root.setAttribute("data-accent", s.accent);
  // Font
  root.setAttribute("data-font", s.font);
  // Scale
  root.setAttribute("data-scale", s.scale);
  // Accessibility toggles
  root.setAttribute("data-links", s.highlightLinks ? "on" : "off");
  root.setAttribute("data-spacing", s.textSpacing ? "wide" : "normal");
  root.setAttribute("data-lineheight", s.lineHeight ? "loose" : "normal");
  root.setAttribute("data-cursor", s.bigCursor ? "big" : "normal");
}

/* -------------------------------------------------------------------------- */
/*  Context                                                                    */
/* -------------------------------------------------------------------------- */

type ThemeContextValue = {
  settings: ThemeSettings;
  update: <K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]) => void;
  reset: () => void;
  setAll: (s: ThemeSettings) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // برای جلوگیری از hydration mismatch، اول render با default می‌زنیم
  const [settings, setSettings] = useState<ThemeSettings>(DEFAULT_SETTINGS);
  const [mounted, setMounted] = useState(false);

  // بعد از mount، از localStorage بخوان
  useEffect(() => {
    setSettings(loadSettings());
    setMounted(true);
  }, []);

  // هر بار که تنظیمات عوض شد، روی <html> اعمال کن و در localStorage ذخیره کن
  useEffect(() => {
    if (!mounted) return;
    applySettings(settings);
    saveSettings(settings);
  }, [settings, mounted]);

  const update = useCallback(
    <K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]) => {
      setSettings((s) => ({ ...s, [key]: value }));
    },
    []
  );

  const reset = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const setAll = useCallback((s: ThemeSettings) => {
    setSettings(s);
  }, []);

  return (
    <ThemeContext.Provider value={{ settings, update, reset, setAll }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    // fallback برای زمانی که Provider هنوز mount نشده
    return {
      settings: DEFAULT_SETTINGS,
      update: () => {},
      reset: () => {},
      setAll: () => {},
    };
  }
  return ctx;
}

/* -------------------------------------------------------------------------- */
/*  ثابت‌های UI — گزینه‌های قابل نمایش                                           */
/* -------------------------------------------------------------------------- */

export const ACCENT_OPTIONS: { id: AccentColor; label: string; sample: string }[] = [
  { id: "teal", label: "فیروزه‌ای", sample: "#0d9488" },
  { id: "emerald", label: "سبز زمردی", sample: "#059669" },
  { id: "blue", label: "آبی", sample: "#2563eb" },
  { id: "violet", label: "بنفش", sample: "#7c3aed" },
  { id: "rose", label: "قرمز گلگونی", sample: "#e11d48" },
  { id: "amber", label: "کهربایی", sample: "#d97706" },
];

export const FONT_OPTIONS: { id: FontFamily; label: string; sample: string }[] = [
  { id: "vazirmatn", label: "وزیر (پیش‌فرض)", sample: "ABCabc۱۲۳" },
  { id: "markazi", label: "مرکزی (سنتی)", sample: "ABCabc۱۲۳" },
  { id: "noto", label: "نسخ (خوانا)", sample: "ABCabc۱۲۳" },
];

export const SCALE_OPTIONS: { id: FontScale; label: string; sample: string }[] = [
  { id: "sm", label: "کوچک", sample: "Aa" },
  { id: "md", label: "متوسط", sample: "Aa" },
  { id: "lg", label: "بزرگ", sample: "Aa" },
];

export const MODE_OPTIONS: { id: ThemeMode; label: string }[] = [
  { id: "light", label: "روشن" },
  { id: "dark", label: "تیره" },
];
