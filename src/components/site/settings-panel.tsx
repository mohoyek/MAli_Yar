"use client";

import { useState } from "react";
import { Settings, Sun, Moon, Type, Palette, RotateCcw, Check, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  useTheme,
  ACCENT_OPTIONS,
  FONT_OPTIONS,
  SCALE_OPTIONS,
  MODE_OPTIONS,
  type AccentColor,
  type FontFamily,
  type FontScale,
  type ThemeMode,
} from "@/lib/theme-context";

export function SettingsPanel() {
  const { settings, update, reset } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="تنظیمات نمایش"
          className="grid place-items-center h-10 w-10 rounded-full bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900 transition-colors"
        >
          <Settings className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-full sm:max-w-md overflow-y-auto p-0 bg-white border-stone-200"
      >
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-stone-100">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-base font-bold text-stone-900">
              <Settings className="h-5 w-5 text-teal-600" />
              تنظیمات نمایش
            </SheetTitle>
            <button
              onClick={() => setOpen(false)}
              className="grid place-items-center h-8 w-8 rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              aria-label="بستن"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-xs text-stone-500 leading-6 mt-2">
            تم، رنگ لهجه، فونت و سایز متن را مطابق سلیقه‌ی خود تنظیم کنید.
            تنظیمات در مرورگر شما ذخیره می‌شود.
          </p>
        </SheetHeader>

        <div className="px-6 py-5 space-y-6">
          {/* 1. تم روشن/تیره */}
          <Section
            icon={<Sun className="h-4 w-4" />}
            title="حالت نمایش"
            desc="پس‌زمینه‌ی روشن یا تیره"
          >
            <div className="grid grid-cols-2 gap-3">
              {MODE_OPTIONS.map((opt) => {
                const active = settings.mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => update("mode", opt.id as ThemeMode)}
                    className={`relative flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                      active
                        ? "border-teal-600 bg-teal-50 text-teal-800 shadow-sm"
                        : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                    }`}
                  >
                    {opt.id === "light" ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )}
                    {opt.label}
                    {active && (
                      <Check className="h-3.5 w-3.5 mr-auto text-teal-700" />
                    )}
                  </button>
                );
              })}
            </div>
          </Section>

          {/* 2. رنگ لهجه */}
          <Section
            icon={<Palette className="h-4 w-4" />}
            title="رنگ لهجه"
            desc="رنگ اصلی دکمه‌ها، آیکن‌ها و هایلایت‌ها"
          >
            <div className="grid grid-cols-3 gap-2.5">
              {ACCENT_OPTIONS.map((opt) => {
                const active = settings.accent === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => update("accent", opt.id as AccentColor)}
                    className={`relative flex flex-col items-center gap-2 rounded-xl border px-2 py-3 transition-all ${
                      active
                        ? "border-stone-900 bg-stone-50 shadow-sm"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  >
                    <span
                      className="h-8 w-8 rounded-full ring-2 ring-white shadow-sm"
                      style={{ backgroundColor: opt.sample }}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-medium text-stone-700 text-center leading-tight">
                      {opt.label}
                    </span>
                    {active && (
                      <span
                        className="absolute top-1 right-1 grid place-items-center h-4 w-4 rounded-full text-white"
                        style={{ backgroundColor: opt.sample }}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </Section>

          {/* 3. فونت */}
          <Section
            icon={<Type className="h-4 w-4" />}
            title="فونت"
            desc="نوع فونت متن‌های سایت"
          >
            <div className="space-y-2.5">
              {FONT_OPTIONS.map((opt) => {
                const active = settings.font === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => update("font", opt.id as FontFamily)}
                    className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 transition-all ${
                      active
                        ? "border-teal-600 bg-teal-50"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  >
                    <div className="flex flex-col items-start gap-0.5">
                      <span
                        className={`text-sm font-medium ${
                          active ? "text-teal-800" : "text-stone-700"
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span
                        className="text-base text-stone-500"
                        style={{
                          fontFamily:
                            opt.id === "markazi"
                              ? "var(--font-markazi)"
                              : opt.id === "noto"
                              ? "var(--font-noto)"
                              : "var(--font-vazirmatn)",
                        }}
                      >
                        متن نمونه — ۱۲۳۴۵
                      </span>
                    </div>
                    {active && (
                      <Check className="h-4 w-4 text-teal-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </Section>

          {/* 4. سایز فونت */}
          <Section
            icon={<Type className="h-4 w-4" />}
            title="سایز متن"
            desc="اندازه‌ی کلی متن سایت"
          >
            <div className="grid grid-cols-3 gap-2.5">
              {SCALE_OPTIONS.map((opt) => {
                const active = settings.scale === opt.id;
                const sizePx =
                  opt.id === "sm" ? "text-sm" : opt.id === "lg" ? "text-xl" : "text-base";
                return (
                  <button
                    key={opt.id}
                    onClick={() => update("scale", opt.id as FontScale)}
                    className={`relative flex flex-col items-center gap-1 rounded-xl border px-2 py-3 transition-all ${
                      active
                        ? "border-teal-600 bg-teal-50"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  >
                    <span className={`${sizePx} font-bold text-stone-900`}>
                      {opt.sample}
                    </span>
                    <span
                      className={`text-[10px] ${
                        active ? "text-teal-700" : "text-stone-500"
                      }`}
                    >
                      {opt.label}
                    </span>
                    {active && (
                      <Check className="absolute top-1 right-1 h-3.5 w-3.5 text-teal-700" />
                    )}
                  </button>
                );
              })}
            </div>
          </Section>

          {/* 5. پیش‌نمایش زنده */}
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
            <div className="text-xs font-bold text-stone-700 mb-3">پیش‌نمایش</div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  className="bg-teal-600 text-white hover:bg-teal-700 rounded-full"
                  size="sm"
                >
                  دکمه‌ی اصلی
                </Button>
                <span className="inline-block px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
                  بَج
                </span>
                <span className="text-stone-900 text-sm">متن نمونه</span>
              </div>
              <div className="rounded-lg border border-stone-200 bg-white p-3 text-xs text-stone-600 leading-6">
                متن نمونه برای پیش‌نمایش فونت و سایز انتخاب‌شده. با تغییر هر گزینه،
                این کادر و کل سایت به‌صورت زنده به‌روزرسانی می‌شود.
              </div>
            </div>
          </div>

          {/* Reset */}
          <Button
            onClick={reset}
            variant="outline"
            className="w-full rounded-full border-stone-300 text-stone-700 hover:bg-stone-100"
          >
            <RotateCcw className="h-4 w-4 ml-1" />
            بازگردانی به پیش‌فرض
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Section({
  icon,
  title,
  desc,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-start gap-2 mb-3">
        <span className="grid place-items-center h-7 w-7 rounded-lg bg-stone-100 text-stone-700 shrink-0 mt-0.5">
          {icon}
        </span>
        <div>
          <div className="text-sm font-bold text-stone-900">{title}</div>
          <div className="text-[11px] text-stone-500 leading-5">{desc}</div>
        </div>
      </div>
      {children}
    </div>
  );
}
