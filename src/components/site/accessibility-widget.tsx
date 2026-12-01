"use client";

import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Type,
  Link2,
  Moon,
  BookOpenText,
  MoveHorizontal,
  Rows3,
  MousePointer,
  Palette,
  RotateCcw,
  Check,
  X,
} from "lucide-react";
import { useTheme, ACCENT_OPTIONS } from "@/lib/theme-context";

/* -------------------------------------------------------------------------- */
/*  منوی دسترسی‌پذیری — دکمه‌ی شناور + پنل ۲×۴ مطابق الگوی استاندارد a11y      */
/* -------------------------------------------------------------------------- */

export function AccessibilityWidget() {
  const { settings, update, reset } = useTheme();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // بستن با کلیک بیرون یا Escape
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onDown(e: MouseEvent) {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        !(e.target as HTMLElement).closest?.("[data-a11y-trigger]")
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  // --- حالت‌های مشتق‌شده ---
  const biggerText = settings.scale === "lg";
  const readableFont = settings.font === "noto";
  const darkMode = settings.mode === "dark";

  // --- تغییر رنگ: چرخه بین ۶ لهجه ---
  const currentAccent =
    ACCENT_OPTIONS.find((a) => a.id === settings.accent) ?? ACCENT_OPTIONS[0];
  function cycleAccent() {
    const idx = ACCENT_OPTIONS.findIndex((a) => a.id === settings.accent);
    const next = ACCENT_OPTIONS[(idx + 1) % ACCENT_OPTIONS.length];
    update("accent", next.id);
  }

  // --- ۸ گزینه در چیدمان ۲×۴ ---
  const items: {
    icon: typeof Type;
    label: string;
    active: boolean;
    onClick: () => void;
    swatch?: string; // رنگ نمونه برای «تغییر رنگ»
    hint?: string;
  }[] = [
    {
      icon: Type,
      label: "متن بزرگتر",
      active: biggerText,
      onClick: () => update("scale", biggerText ? "md" : "lg"),
    },
    {
      icon: Link2,
      label: "پیوندهای برجسته",
      active: settings.highlightLinks,
      onClick: () => update("highlightLinks", !settings.highlightLinks),
    },
    {
      icon: Moon,
      label: "تم تیره",
      active: darkMode,
      onClick: () => update("mode", darkMode ? "light" : "dark"),
    },
    {
      icon: BookOpenText,
      label: "فونت خوانا",
      active: readableFont,
      onClick: () => update("font", readableFont ? "vazirmatn" : "noto"),
    },
    {
      icon: MoveHorizontal,
      label: "فاصله متن",
      active: settings.textSpacing,
      onClick: () => update("textSpacing", !settings.textSpacing),
    },
    {
      icon: Rows3,
      label: "ارتفاع خط",
      active: settings.lineHeight,
      onClick: () => update("lineHeight", !settings.lineHeight),
    },
    {
      icon: MousePointer,
      label: "مکان نما",
      active: settings.bigCursor,
      onClick: () => update("bigCursor", !settings.bigCursor),
    },
    {
      icon: Palette,
      label: "تغییر رنگ",
      active: true,
      onClick: cycleAccent,
      swatch: currentAccent.sample,
      hint: currentAccent.label,
    },
  ];

  const activeCount = [
    biggerText,
    settings.highlightLinks,
    darkMode,
    readableFont,
    settings.textSpacing,
    settings.lineHeight,
    settings.bigCursor,
  ].filter(Boolean).length;

  return (
    <>
      {/* دکمه‌ی شناور دایره‌ای */}
      <button
        data-a11y-trigger
        onClick={() => setOpen(!open)}
        aria-label="منوی دسترسی‌پذیری"
        aria-expanded={open}
        className={`fixed bottom-5 left-5 z-[70] grid place-items-center h-14 w-14 rounded-full shadow-xl transition-all hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 ${
          open || activeCount > 0
            ? "bg-teal-600 text-white hover:bg-teal-700"
            : "bg-stone-900 text-white hover:bg-stone-800"
        }`}
      >
        <Accessibility className="h-7 w-7" />
        {activeCount > 0 && (
          <span className="absolute -top-1 -right-1 grid place-items-center h-5 w-5 rounded-full bg-amber-400 text-stone-900 text-[10px] font-extrabold tabular-nums ring-2 ring-white">
            {activeCount}
          </span>
        )}
      </button>

      {/* پنل منو */}
      {open && (
        <>
          {/* بک‌دراپ محو */}
          <div
            className="fixed inset-0 z-[60] bg-stone-950/20 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-label="منو دستیابی"
            className="fixed bottom-[5.5rem] left-4 z-[70] w-[21rem] max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-stone-200 shadow-2xl overflow-hidden"
          >
            {/* سربرگ */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-stone-100 bg-stone-50/60">
              <div className="flex items-center gap-2">
                <span className="grid place-items-center h-8 w-8 rounded-lg bg-teal-600 text-white">
                  <Accessibility className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-stone-900">منو دستیابی</div>
                  <div className="text-[10px] text-stone-500">
                    تنظیمات نمایش و خوانایی سایت
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid place-items-center h-7 w-7 rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                aria-label="بستن"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* شبکه‌ی ۲×۴ گزینه */}
            <div className="p-3 grid grid-cols-2 gap-2">
              {items.map((item) => (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  aria-pressed={item.active}
                  className={`relative flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    item.active
                      ? "border-teal-600 bg-teal-50 shadow-sm"
                      : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50"
                  }`}
                >
                  {item.swatch ? (
                    <span
                      className="grid place-items-center h-7 w-7 rounded-lg"
                      style={{ backgroundColor: item.swatch }}
                    >
                      <item.icon className="h-4 w-4 text-white" />
                    </span>
                  ) : (
                    <span
                      className={`grid place-items-center h-7 w-7 rounded-lg transition-colors ${
                        item.active
                          ? "bg-teal-600 text-white"
                          : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                    </span>
                  )}
                  <span
                    className={`text-[11px] font-medium leading-tight text-center ${
                      item.active ? "text-teal-800" : "text-stone-700"
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.hint && (
                    <span className="text-[9px] text-stone-400 leading-none">
                      {item.hint}
                    </span>
                  )}
                  {item.active && (
                    <span className="absolute top-1.5 right-1.5 grid place-items-center h-4 w-4 rounded-full bg-teal-600 text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* دکمه‌ی تنظیم مجدد */}
            <div className="px-3 pb-3">
              <button
                onClick={reset}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 py-2.5 text-xs font-medium text-stone-700 hover:bg-stone-100 hover:border-stone-300 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                تنظیم مجدد
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
