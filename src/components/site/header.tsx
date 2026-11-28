"use client";

import { Scale, ChevronLeft, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE, phoneHref } from "@/lib/site-config";

const NAV: { label: string; section?: string }[] = [
  { label: "خانه", section: undefined },
  { label: "خدمات", section: "services" },
  { label: "ابزارها", section: "tools" },
  { label: "قوانین و کدها", section: "laws" },
  { label: "درباره ما", section: "about" },
  { label: "تماس", section: "contact" },
];

export function Header({ onHome }: { onHome: (section?: string) => void }) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center gap-3 h-16">
          <button
            onClick={() => onHome()}
            className="flex items-center gap-2.5 shrink-0"
            aria-label="امین تراز حساب — خانه"
          >
            {/* Logo: تراز (Scale) — نشانه‌ی بصری برند امین تراز حساب */}
            <span className="grid place-items-center h-10 w-10 rounded-xl bg-gradient-to-br from-teal-600 to-teal-800 text-white shadow-sm">
              <Scale className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-base font-extrabold text-stone-900">امین تراز حساب</span>
              <span className="text-[9px] text-stone-500 tracking-wide mt-0.5">
                مشاوره مالیاتی و حسابداری
              </span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-0.5 mr-4">
            {NAV.map((n) => (
              <button
                key={n.label}
                onClick={() => onHome(n.section)}
                className="px-3 py-2 text-sm font-medium text-stone-600 hover:text-teal-700 hover:bg-teal-50/60 rounded-lg transition-colors"
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 mr-auto">
            {SITE.contact.phoneDisplay && (
              <a
                href={phoneHref}
                className="hidden sm:flex items-center gap-2 group"
              >
                <span className="grid place-items-center h-9 w-9 rounded-full bg-teal-50 text-teal-700 group-hover:bg-teal-100 transition-colors">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] text-stone-500">مشاوره رایگان</span>
                  <span dir="ltr" className="text-sm font-bold text-stone-900">
                    {SITE.contact.phoneDisplay}
                  </span>
                </span>
              </a>
            )}
            <Button
              onClick={() => onHome("contact")}
              size="sm"
              className="bg-teal-600 text-white hover:bg-teal-700 rounded-full shadow-sm"
            >
              درخواست مشاوره
            </Button>
          </div>
        </div>

        {/* Mobile nav */}
        <nav className="md:hidden flex items-center gap-1 overflow-x-auto whitespace-nowrap pb-2 -mt-1 scrollbar-none">
          {NAV.map((n) => (
            <button
              key={n.label}
              onClick={() => onHome(n.section)}
              className="px-3 py-1.5 text-xs font-medium text-stone-600 hover:text-teal-700 hover:bg-teal-50/60 rounded-md transition-colors"
            >
              {n.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Breadcrumb({
  items,
}: {
  items: { label: string; onClick?: () => void }[];
}) {
  return (
    <div className="bg-stone-100/70 border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3">
        <div className="flex items-center gap-2 text-xs text-stone-500 flex-wrap">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <ChevronLeft className="h-3 w-3 shrink-0" />}
              {item.onClick ? (
                <button
                  onClick={item.onClick}
                  className="hover:text-teal-700 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ) : (
                <span className="text-stone-700">{item.label}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
