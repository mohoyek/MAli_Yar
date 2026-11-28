"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import type { Tool } from "@/components/site/home";
import { SITE, phoneHref } from "@/lib/site-config";

/** مقصد هر لینک فوتر: باز کردن یکی از ابزارهای داخلی یا اسکرول به بخش صفحه اصلی */
export type FooterDest = { tool?: Tool; section?: string };

/**
 * هر لینک فوتر یا به مقصد واقعی متصل است (dest) یا هنوز صفحه‌ای ندارد (soon)
 * و با نشان «به‌زودی» به‌صورت غیرفعال نمایش داده می‌شود.
 */
type FooterLink =
  | { label: string; dest: FooterDest }
  | { label: string; soon: true };

const footerCols: { title: string; links: FooterLink[] }[] = [
  {
    title: "ابزارهای محاسبه",
    links: [
      { label: "همه ابزارها", dest: { section: "tools" } },
      { label: "شبیه‌ساز اظهارنامه عملکرد و ارزش افزوده", dest: { tool: "declaration" } },
      { label: "مقایسه مالیات عملکرد و ماده ۱۰۰", dest: { tool: "compare" } },
      { label: "محاسبه مالیات حقوق", dest: { tool: "salary-tax" } },
      { label: "محاسبه حقوق و دستمزد", dest: { tool: "payroll" } },
      { label: "راس‌گیری چک", dest: { tool: "check-due" } },
    ],
  },
  {
    title: "جدول‌ها و کدها",
    links: [
      { label: "همه جدول‌ها و کدها", dest: { section: "laws" } },
      { label: "جستجوی اینتاکد (شناسه کالا و خدمات)", dest: { tool: "intacode" } },
      { label: "کد آیسیک", soon: true },
      { label: "جدول ارتکاز و ضرایب مالیاتی", dest: { tool: "laws", section: "codes" } },
      { label: "ارقام دستمزد سالانه", dest: { tool: "laws", section: "annual-figures" } },
      { label: "ارقام سالانه مالیات", dest: { tool: "laws", section: "annual-figures" } },
      { label: "دیکشنری مالیاتی", soon: true },
    ],
  },
  {
    title: "قوانین و بخشنامه‌ها",
    links: [
      { label: "همه قوانین", dest: { tool: "laws" } },
      { label: "قانون مالیات‌های مستقیم", dest: { tool: "laws", section: "tax-laws" } },
      { label: "قانون مالیات بر ارزش افزوده", dest: { tool: "laws", section: "tax-laws" } },
      { label: "قانون سامانه مودیان", dest: { tool: "laws", section: "tax-laws" } },
      { label: "قانون کار و تأمین اجتماعی", dest: { tool: "laws", section: "labor-laws" } },
      { label: "جرایم مالیاتی", dest: { tool: "laws", section: "tax-laws" } },
      { label: "قانون سوداگری و مالیات ارث", soon: true },
      { label: "بخشنامه‌های مالیاتی", soon: true },
    ],
  },
  {
    title: "خدمات و پشتیبانی",
    links: [
      { label: "خدمات مالیاتی و حسابداری", dest: { section: "services" } },
      { label: "مشاوره مالیاتی", dest: { section: "services" } },
      { label: "وکیل و دادرس مالیاتی", dest: { section: "services" } },
      { label: "خدمات بیمه تأمین اجتماعی", dest: { section: "services" } },
      { label: "درباره امین تراز حساب", dest: { section: "about" } },
      { label: "سوالات متداول", dest: { section: "faq" } },
      { label: "تماس و پشتیبانی", dest: { section: "contact" } },
    ],
  },
];

export function Footer({ onNavigate }: { onNavigate: (dest: FooterDest) => void }) {
  const c = SITE.contact;
  const items = [
    ...(c.address ? [{ label: "آدرس", value: c.address }] : []),
    ...(c.email ? [{ label: "ایمیل", value: c.email }] : []),
    ...(c.phoneDisplay ? [{ label: "تماس", value: c.phoneDisplay }] : []),
    ...(c.hours ? [{ label: "ساعات کاری", value: c.hours }] : []),
  ];

  return (
    <footer className="mt-12 bg-stone-900 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-4 md:p-5 border border-teal-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {items.map((it) => (
              <div key={it.label} className="flex flex-col">
                <span className="text-xs text-stone-500">{it.label}</span>
                <span className="text-sm font-bold text-stone-900 mt-1 leading-6">
                  {it.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {footerCols.map((col) => (
            <div key={col.title}>
              <h3 className="text-white font-bold text-sm mb-3">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((l) =>
                  "dest" in l ? (
                    <li key={l.label}>
                      <button
                        onClick={() => onNavigate(l.dest)}
                        className="text-xs text-stone-400 hover:text-teal-400 transition-colors text-right"
                      >
                        {l.label}
                      </button>
                    </li>
                  ) : (
                    <li key={l.label} aria-disabled="true">
                      <span className="inline-flex items-center gap-1.5 text-xs text-stone-500 cursor-not-allowed">
                        {l.label}
                        <span className="rounded-full bg-stone-800 px-1.5 py-px text-[9px] font-medium leading-4 text-stone-400">
                          به‌زودی
                        </span>
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <h3 className="text-white font-bold text-sm mb-3">درباره امین تراز حساب</h3>
            <p className="text-xs text-stone-400 leading-7">
              امین تراز حساب مرجعی کاربردی در حوزه مالیات و حسابداری برای فارسی‌زبانان
              است؛ مجموعه‌ای که دانش تخصصی را به راهکارهای عملی و قابل استفاده
              تبدیل می‌کند.
            </p>
            <p className="mt-3 text-[10px] text-stone-500" dir="ltr">
              amintaraz.ir
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500 text-center md:text-right">
            © {new Date().getFullYear()} امین تراز حساب — تمامی حقوق مادی و معنوی محفوظ است.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={() => onNavigate({ tool: "laws" })}
              className="text-stone-400 hover:text-teal-400 underline transition-colors"
            >
              قوانین و مقررات
            </button>
            <button
              onClick={() => onNavigate({ section: "faq" })}
              className="text-stone-400 hover:text-teal-400 underline transition-colors"
            >
              سوالات متداول
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-[5.5rem] left-5 z-50 grid place-items-center h-11 w-11 rounded-full bg-stone-900 text-white shadow-lg hover:bg-stone-800 transition-colors"
          aria-label="بازگشت به بالا"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a
        href={phoneHref || `mailto:${SITE.contact.email}`}
        className="fixed bottom-5 right-5 z-50 grid place-items-center h-14 w-14 rounded-full bg-teal-600 text-white shadow-xl hover:bg-teal-700 hover:scale-105 transition-all"
        aria-label="پشتیبانی و تماس"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
