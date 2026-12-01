"use client";

import { useState } from "react";
import { Header, Breadcrumb } from "@/components/site/header";
import { Footer, FloatingButtons, type FooterDest } from "@/components/site/footer";
import { HomeView, type Tool } from "@/components/site/home";
import { CompareCalculator } from "@/components/site/compare";
import { SalaryTaxCalculator } from "@/components/site/salary-tax";
import { PayrollCalculator } from "@/components/site/payroll";
import { CheckDueCalculator } from "@/components/site/check-due";
import { IntacodeView } from "@/components/site/intacode";
import { DeclarationForm } from "@/components/site/declaration";
import { LawsView } from "@/components/site/laws-view";
import { AccessibilityWidget } from "@/components/site/accessibility-widget";

type View = "home" | Tool;

const TOOL_LABEL: Record<Tool, string> = {
  compare: "مقایسه مالیات عملکرد و ماده ۱۰۰",
  "salary-tax": "محاسبه مالیات حقوق",
  payroll: "محاسبه حقوق و دستمزد",
  "check-due": "راس‌گیری چک",
  intacode: "جدول اینتاکد و ضرایب سود فعالیت",
  declaration: "شبیه‌ساز اظهارنامه عملکرد و ارزش افزوده",
  laws: "قوانین، کدها و ارقام",
};

export default function Page() {
  const [view, setView] = useState<View>("home");

  function goHome(section?: string) {
    setView("home");
    setTimeout(() => {
      if (section) {
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0 });
      }
    }, 60);
  }

  const [lawsSection, setLawsSection] = useState<string>("tax-laws");

  function openTool(t: Tool, section?: string) {
    setView(t);
    if (t === "laws" && section) setLawsSection(section);
    else if (t === "laws") setLawsSection("tax-laws");
    window.scrollTo({ top: 0 });
  }

  /** ناوبری فوتر: یا یکی از ابزارها را باز می‌کند یا به بخش صفحه اصلی اسکرول می‌کند */
  function footerNavigate(dest: FooterDest) {
    if (dest.tool) openTool(dest.tool, dest.section);
    else if (dest.section) goHome(dest.section);
  }

  const crumbs =
    view === "home"
      ? [{ label: "خانه" }]
      : [
          { label: "خانه", onClick: () => goHome() },
          { label: "ابزارها", onClick: () => goHome("tools") },
          { label: TOOL_LABEL[view as Tool] },
        ];

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 pb-16 md:pb-0 transition-colors duration-300">
      <Header onHome={goHome} />
      <Breadcrumb items={crumbs} />
      <main className="flex-1">
        {view === "home" && <HomeView onOpenTool={openTool} />}
        {view === "compare" && <CompareCalculator onGoHub={() => goHome()} />}
        {view === "salary-tax" && <SalaryTaxCalculator onGoHome={() => goHome()} />}
        {view === "payroll" && <PayrollCalculator onGoHome={() => goHome()} />}
        {view === "check-due" && <CheckDueCalculator onGoHome={() => goHome()} />}
        {view === "intacode" && <IntacodeView onGoHome={() => goHome()} />}
        {view === "declaration" && <DeclarationForm onGoHome={() => goHome()} />}
        {view === "laws" && (
          <LawsView
            initialSection={lawsSection as "tax-laws" | "labor-laws" | "codes" | "annual-figures"}
            onGoHome={() => goHome()}
            onOpenTool={openTool}
          />
        )}
      </main>
      <Footer onNavigate={footerNavigate} />
      <FloatingButtons />
      <AccessibilityWidget />
    </div>
  );
}
