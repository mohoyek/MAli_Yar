"use client";

import { useState } from "react";
import {
  Receipt,
  BookOpen,
  ShieldCheck,
  Lightbulb,
  Scale,
  Gavel,
  Calculator,
  Wallet,
  CalendarClock,
  FileText,
  Briefcase,
  Barcode,
  CalendarDays,
  Table2,
  Phone,
  Mail,
  MapPin,
  Clock,
  HelpCircle,
  Sparkles,
  ChevronLeft,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { SITE, phoneHref } from "@/lib/site-config";

export type Tool = "compare" | "salary-tax" | "payroll" | "check-due" | "intacode" | "declaration" | "laws";

/**
 * هر خدمت بج و متن CTA مخصوص خودش را دارد تا کاربر از همان کارت بفهمد
 * با چه نوع خدمتی (رایگان/قراردادی/پرونده‌ای) طرف است؛ formValue همان
 * مقداری است که در فرم تماس پیش‌انتخاب می‌شود.
 */
const services: {
  icon: typeof Receipt;
  title: string;
  desc: string;
  badge: string;
  featured?: boolean;
  cta: string;
  formValue: string;
}[] = [
  {
    icon: Receipt,
    title: "خدمات مالیاتی",
    desc: "تهیه و ارسال اظهارنامه‌های مالیاتی، پیگیری پرونده‌ها و رسیدگی به اعتراضات مالیاتی شخصی و شرکتی.",
    badge: "قرارداد پرونده‌ای",
    cta: "ثبت درخواست رسیدگی",
    formValue: "tax",
  },
  {
    icon: BookOpen,
    title: "خدمات حسابداری",
    desc: "انجام حسابداری ماهانه، تدوین صورت‌های مالی، حسابداری مالیاتی و سامانه مودیان برای کسب‌وکارها.",
    badge: "قرارداد ماهانه",
    cta: "درخواست قرارداد ماهانه",
    formValue: "accounting",
  },
  {
    icon: ShieldCheck,
    title: "خدمات بیمه تأمین اجتماعی",
    desc: "محاسبه و ارسال لیست بیمه، مفاصاحساب ماده ۳۸، رسیدگی به اعتراضات سازمان تأمین اجتماعی.",
    badge: "موردی یا ماهانه",
    cta: "درخواست بررسی پرونده",
    formValue: "insurance",
  },
  {
    icon: Lightbulb,
    title: "مشاوره مالیاتی",
    desc: "بررسی پرونده مالیاتی، برنامه‌ریزی مالیاتی و کاهش ریسک مالیاتی پیش از رسیدگی.",
    badge: "جلسه اول رایگان",
    featured: true,
    cta: "رزرو مشاوره رایگان",
    formValue: "advisory",
  },
  {
    icon: Scale,
    title: "وکیل مالیاتی",
    desc: "اعتراض به تشخیص مالیات، دفاع در کمیسیون‌های مالیاتی و دیوان عدالت اداری با وکیل تخصصی.",
    badge: "دفاع پرونده‌ای",
    cta: "درخواست وکالت",
    formValue: "lawyer",
  },
  {
    icon: Gavel,
    title: "دادرس مالیاتی",
    desc: "اعطای اختیار به دادرس مالیاتی برای تعامل رسمی با سازمان امور مالیاتی و انجام اموال پرونده.",
    badge: "نمایندگی رسمی",
    cta: "درخواست اختیار دادرسی",
    formValue: "attorney",
  },
];

const tools: { id: Tool; icon: typeof Calculator; title: string; desc: string }[] = [
  {
    id: "declaration",
    icon: FileText,
    title: "شبیه‌ساز اظهارنامه عملکرد و ارزش افزوده",
    desc: "فرم استاندارد اظهارنامه عملکرد (مالیات بر درآمد) و ارزش افزوده را پر کنید و خروجی استاندارد مالیاتی — درآمد مشمول، پله‌های مالیاتی و مبلغ نهایی — بگیرید.",
  },
  {
    id: "compare",
    icon: Calculator,
    title: "مقایسه مالیات عملکرد و ماده ۱۰۰",
    desc: "فروش، هزینه و شغل را وارد کنید تا مالیات روش اظهارنامه و تبصره ۱۰۰ پله‌به‌پله کنار هم محاسبه شود و ببینید کدام ارزان‌تر است.",
  },
  {
    id: "salary-tax",
    icon: Receipt,
    title: "محاسبه مالیات حقوق",
    desc: "حقوق ماهانه را وارد کنید تا مالیات حقوق طبق پله‌های ماده ۸۴ و بودجه ۱۴۰۵، با معافیت و نرخ مؤثر، محاسبه شود.",
  },
  {
    id: "payroll",
    icon: Wallet,
    title: "محاسبه حقوق و دستمزد",
    desc: "از حقوق ناخالص تا خالص دریاختی: کسر بیمه ۷٪ و ۲۳٪، مالیات حقوق و هزینه کل کارفرما در یک نگاه.",
  },
  {
    id: "check-due",
    icon: CalendarClock,
    title: "راس‌گیری چک",
    desc: "مبلغ و سررسید شمسی چک‌ها را وارد کنید تا تاریخ میانگین موزون (راس) و مجموع چک‌ها به‌صورت زنده محاسبه شود.",
  },
];

type LawGroup = {
  icon: typeof FileText;
  title: string;
  items: string[];
  href?: string;
  linkLabel: string;
  internalTool?: Tool;
  internalSection?: string;
};

const lawGroups: LawGroup[] = [
  {
    icon: FileText,
    title: "قوانین مالیاتی",
    items: ["قانون مالیات‌های مستقیم", "قانون مالیات بر ارزش افزوده", "قانون سامانه مودیان", "بخشنامه‌های مالیاتی"],
    internalTool: "laws",
    internalSection: "tax-laws",
    linkLabel: "مشاهده محتوا",
  },
  {
    icon: Briefcase,
    title: "قوانین کار و بیمه",
    items: ["قانون کار", "قانون تأمین اجتماعی", "قانون بیمه بیکاری", "بخشنامه‌های دستمزد"],
    internalTool: "laws",
    internalSection: "labor-laws",
    linkLabel: "مشاهده محتوا",
  },
  {
    icon: Barcode,
    title: "کدها و شناسه‌ها",
    items: ["شناسه کالا و خدمات", "جدول ارتکاز (ضریب مالیاتی)", "اینتاکد", "کدینگ حسابداری"],
    internalTool: "laws",
    internalSection: "codes",
    linkLabel: "مشاهده محتوا",
  },
  {
    icon: CalendarDays,
    title: "ارقام و مصوبات سالانه",
    items: ["مصوبات دستمزد سالانه", "ارقام سالانه مالیات", "ارزش اجرای املاک", "ضریب حق بیمه"],
    internalTool: "laws",
    internalSection: "annual-figures",
    linkLabel: "مشاهده محتوا",
  },
  {
    icon: Table2,
    title: "جدول اینتاکد و ضرایب سود فعالیت",
    items: ["ضرایب سود فعالیت ۱۴۰۵", "جستجوی عنوان فعالیت", "بخش‌بندی مشاغل"],
    internalTool: "intacode",
    linkLabel: "مشاهده جدول",
  },
];

const heroStats = [
  { value: "+۱۵", label: "سال تجربه تخصصی" },
  { value: "+۱۲۰۰", label: "پرونده فعال" },
  { value: "٪۹۸", label: "رضایت موکلان" },
];

/** تخصص‌های تیم — جایگزین آمار تکراری در بخش «درباره» */
const aboutSpecialties = [
  {
    icon: Calculator,
    title: "محاسبه و اظهارنامه",
    desc: "برآورد مالیات، تهیه اظهارنامه عملکرد و ارزش افزوده",
  },
  {
    icon: Gavel,
    title: "دفاع و رسیدگی",
    desc: "حضور در کمیسیون‌های مالیاتی و دیوان عدالت اداری",
  },
  {
    icon: BookOpen,
    title: "حسابداری ماهانه",
    desc: "تنظیم دفاتر و صورت‌های مالی طبق استانداردها",
  },
  {
    icon: ShieldCheck,
    title: "بیمه و کار",
    desc: "لیست بیمه، مفاصاحساب ماده ۳۸ و اختلافات کارگری",
  },
];

/** اطلاعات تماس از پیکربندی مرکزی (src/lib/site-config.ts) */
const contactInfo = [
  ...(SITE.contact.phoneDisplay
    ? [
        {
          icon: Phone,
          label: "تلفن",
          value: SITE.contact.phoneDisplay,
          dir: "ltr" as const,
          href: phoneHref,
        },
      ]
    : []),
  {
    icon: Mail,
    label: "ایمیل",
    value: SITE.contact.email,
    dir: "ltr" as const,
    href: `mailto:${SITE.contact.email}`,
  },
  ...(SITE.contact.address
    ? [{ icon: MapPin, label: "آدرس", value: SITE.contact.address, dir: "rtl" as const, href: undefined }] 
    : []),
  ...(SITE.contact.hours
    ? [{ icon: Clock, label: "ساعات کاری", value: SITE.contact.hours, dir: "rtl" as const, href: undefined }]
    : []),
];

const faqItems = [
  {
    q: "برای دریافت مشاوره از کجا شروع کنم؟",
    a: "از فرم تماس همین صفحه یا شماره تلفن شرکت استفاده کنید؛ کارشناسان ما پس از بررسی اولیه، جلسه مشاوره (حضوری یا آنلاین) هماهنگ می‌کنند.",
  },
  {
    q: "خدمات امین تراز حساب برای چه کسب‌وکارهایی مناسب است؟",
    a: "خدمات ما برای اشخاص حقیقی و حقوقی، مشاغل اصناف، شرکت‌های خدماتی و تولیدی و کسب‌وکارهای آنلاین طراحی شده است؛ از حسابداری ماهانه تا دفاع در کمیسیون مالیاتی.",
  },
  {
    q: "ابزارهای محاسبه رایگان هستند؟",
    a: "بله؛ چهار ابزار محاسبه‌گر این سایت (مقایسه مالیات عملکرد و ماده ۱۰۰، مالیات حقوق، حقوق و دستمزد و راس‌گیری چک) رایگان و بدون نیاز به ثبت‌نام در دسترس هستند.",
  },
  {
    q: "ارقام و نرخ‌های محاسبه‌گرها تا چه حد دقیق هستند؟",
    a: "نرخ‌ها بر اساس قانون بودجه ۱۴۰۵ و بخشنامه‌های جاری تنظیم شده‌اند. با این حال نتیجه یک برآورد آموزشی است و برای پرونده واقعی باید با کارشناس پرونده بررسی شود.",
  },
];

export function HomeView({ onOpenTool }: { onOpenTool: (t: Tool, section?: string) => void }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });

  function submitForm(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast({ title: "نام و تلفن الزامی است", description: "لطفاً این دو فیلد را تکمیل کنید." });
      return;
    }
    toast({
      title: "درخواست شما ثبت شد",
      description: "کارشناسان ما به‌زودی با شما تماس می‌گیرند.",
    });
    setForm({ name: "", phone: "", service: "", message: "" });
  }

  /** با کلیک روی CTA کارت خدمت، همان خدمت در فرم تماس پیش‌انتخاب می‌شود */
  function requestService(serviceValue: string) {
    setForm((f) => ({ ...f, service: serviceValue }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div>
      {/* Hero — دوستونه با پنل تصویری */}
      <section className="py-10 md:py-16 bg-gradient-to-b from-teal-50/40 via-stone-50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
            {/* Left: heading + CTAs */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-3 py-1 text-xs font-medium text-teal-800 shadow-sm">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal-600" />
                مشاوره مالیاتی و حسابداری — از ۱۳۸۴
              </div>
              <h1 className="mt-5 text-3xl md:text-5xl font-extrabold text-stone-900 leading-[1.15] tracking-tight">
                مالیات و حسابداری کسب‌وکار شما،
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10">ساده، دقیق و قابل دفاع</span>
                  <span className="absolute inset-x-0 bottom-1 h-3 bg-teal-200/70 -z-0" aria-hidden="true" />
                </span>
              </h1>
              <p className="mt-5 text-stone-600 text-sm md:text-base leading-8 max-w-xl">
                از حسابداری ماهانه و اظهارنامه عملکرد تا دفاع در کمیسیون‌های رسیدگی،
                تیم امین تراز حساب کنار کسب‌وکار شماست. ابزارهای رایگان زیر هم کمک
                می‌کنند قبل از مراجعه، ارقام را خودتان برآورد کنید.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  onClick={() => document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" })}
                  className="bg-teal-600 text-white hover:bg-teal-700 rounded-full px-6 shadow-sm"
                >
                  ابزارهای رایگان <ChevronLeft className="h-4 w-4 mr-1" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="rounded-full px-6 border-stone-300 text-stone-700 hover:bg-stone-100"
                >
                  دریافت مشاوره
                </Button>
              </div>
            </div>

            {/* Right: visual panel — کارد شبیه‌ساز اظهارنامه */}
            <div className="hidden lg:block relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-teal-100/40 to-amber-50/40 rounded-3xl blur-2xl" aria-hidden="true" />
              <div className="relative bg-white rounded-3xl border border-stone-200 shadow-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-500">شبیه‌ساز اظهارنامه</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
                    زنده
                  </span>
                </div>
                <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-600">فروش کالا و خدمات</span>
                    <span className="font-bold tabular-nums text-stone-900">۱۲٬۰۰۰٬۰۰۰٬۰۰۰</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-600">هزینه‌های قابل قبول</span>
                    <span className="font-bold tabular-nums text-stone-900">۶٬۱۰۰٬۰۰۰٬۰۰۰</span>
                  </div>
                  <div className="border-t border-stone-200 pt-2.5 flex items-center justify-between text-xs">
                    <span className="text-stone-700 font-medium">مالیات متعلقه</span>
                    <span className="font-extrabold tabular-nums text-teal-700">۹۰٬۰۰۰٬۰۰۰</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {heroStats.map((s) => (
                    <div key={s.label} className="rounded-xl bg-stone-50 border border-stone-200 p-2.5 text-center">
                      <div className="text-base font-extrabold text-teal-700 tabular-nums leading-none">{s.value}</div>
                      <div className="mt-1 text-[9px] text-stone-500 leading-3">{s.label}</div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => onOpenTool("declaration")}
                  className="w-full rounded-xl bg-stone-900 text-white text-xs font-medium py-2.5 hover:bg-stone-800 transition-colors"
                >
                  امتحان کنید →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <Section id="services" title="خدمات ما" subtitle="مجموعه کاملی از خدمات حسابداری، مالیاتی و بیمه برای کسب‌وکار شما">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div key={s.title} className="group flex flex-col bg-white rounded-2xl border border-stone-200 p-6 hover:border-teal-300 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-3">
                <div className="grid place-items-center h-12 w-12 rounded-xl bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <s.icon className="h-6 w-6" />
                </div>
                <span
                  className={
                    s.featured
                      ? "rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-700"
                      : "rounded-full border border-stone-200 bg-stone-100 px-2.5 py-1 text-[10px] font-bold text-stone-600"
                  }
                >
                  {s.badge}
                </span>
              </div>
              <h3 className="mt-4 font-bold text-stone-900">{s.title}</h3>
              <p className="mt-2 text-sm text-stone-600 leading-7 flex-1">{s.desc}</p>
              <button
                onClick={() => requestService(s.formValue)}
                className="mt-4 self-start text-sm font-medium text-teal-700 hover:text-teal-800 inline-flex items-center gap-1"
              >
                {s.cta} <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Tools */}
      <Section id="tools" title="ابزارهای رایگان محاسبه" subtitle="ارقام را خودتان برآورد کنید؛ نرخ‌ها بر اساس بودجه ۱۴۰۵">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((t) => (
            <div key={t.id} className="flex flex-col bg-white rounded-2xl border border-stone-200 p-6 hover:border-teal-200 hover:shadow-md transition-all">
              <div className="grid place-items-center h-12 w-12 rounded-xl bg-teal-600 text-white">
                <t.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-bold text-stone-900 text-sm leading-6">{t.title}</h3>
              <p className="mt-2 text-xs text-stone-600 leading-6 flex-1">{t.desc}</p>
              <Button
                onClick={() => onOpenTool(t.id)}
                className="mt-4 bg-teal-600 text-white hover:bg-teal-700 rounded-full"
                size="sm"
              >
                شروع محاسبه <ChevronLeft className="h-4 w-4 mr-1" />
              </Button>
            </div>
          ))}
        </div>
      </Section>

      {/* Laws & Codes */}
      <Section id="laws" title="قوانین، کدها و ارقام" subtitle="دسترسی سریع به منابع رسمی حوزه مالیات، کار و بیمه">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {lawGroups.map((g) => (
            <div key={g.title} className="bg-white rounded-2xl border border-stone-200 p-6">
              <div className="grid place-items-center h-10 w-10 rounded-lg bg-stone-900 text-teal-600">
                <g.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-bold text-stone-900 text-sm">{g.title}</h3>
              <ul className="mt-3 space-y-1.5">
                {g.items.map((it) => (
                  <li key={it} className="text-xs text-stone-600 flex items-start gap-1.5">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-teal-600 shrink-0" />
                    {it}
                  </li>
                ))}
              </ul>
              {g.internalTool ? (
                <button
                  onClick={() => onOpenTool(g.internalTool!, g.internalSection)}
                  className="mt-4 text-xs font-medium text-teal-700 hover:text-teal-800 inline-flex items-center gap-1"
                >
                  {g.linkLabel} <ArrowLeft className="h-3 w-3" />
                </button>
              ) : (
                <a
                  href={g.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-xs font-medium text-teal-700 hover:text-teal-800 inline-flex items-center gap-1"
                >
                  {g.linkLabel} <ArrowLeft className="h-3 w-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about" title="درباره امین تراز حساب" subtitle="">
        <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-10">
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-8 items-center">
            <div>
              <p className="text-stone-600 text-sm md:text-base leading-8">
                امین تراز حساب یک شرکت حسابداری و مالیاتی است که از سال‌ها پیش، خدماتی
                شامل حسابداری ماهانه، اظهارنامه عملکرد، مالیات بر ارزش افزوده،
                مفاصاحساب بیمه و دفاع در کمیسیون‌های مالیاتی ارائه می‌کند. رویکرد
                ما ترکیب دانش تخصصی با ابزارهای کاربردی است تا کسب‌وکارها هم
                درست تصمیم بگیرند و هم پرونده‌شان را بدون دغدغه پیش ببرند.
              </p>
              <p className="mt-4 text-stone-600 text-sm md:text-base leading-8">
                ابزارهای رایگان این سایت هم گامی در همین مسیر است: هر مودی بتواند
                قبل از مراجعه به کارشناس، ارقام مالیات و حقوق خود را برآورد کند و
                با دیدی روشن‌تر مشاوره بگیرد.
              </p>
              <Button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="mt-6 bg-teal-600 text-white hover:bg-teal-700 rounded-full px-6"
              >
                دریافت مشاوره رایگان <ChevronLeft className="h-4 w-4 mr-1" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {aboutSpecialties.map((sp) => (
                <div key={sp.title} className="rounded-2xl bg-stone-50 border border-stone-200 p-4">
                  <sp.icon className="h-5 w-5 text-teal-700" />
                  <h4 className="mt-2 text-sm font-bold text-stone-900">{sp.title}</h4>
                  <p className="mt-1 text-xs text-stone-600 leading-5">{sp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="تماس و مشاوره" subtitle="فرم را پر کنید یا مستقیم تماس بگیرید">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
          <div className="bg-white rounded-2xl border border-stone-200 p-6">
            <div className="space-y-4">
              {contactInfo.map((c) => (
                <div key={c.label} className="flex items-center gap-3">
                  <span className="grid place-items-center h-10 w-10 rounded-full bg-teal-50 text-teal-700 shrink-0">
                    <c.icon className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-stone-500">{c.label}</span>
                    {c.href ? (
                      <a
                        href={c.href}
                        dir={c.dir}
                        className="text-sm font-bold text-stone-900 hover:text-teal-700 transition-colors"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <span dir={c.dir} className="text-sm font-bold text-stone-900">{c.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl bg-teal-50 border border-teal-100 p-4 text-xs text-teal-800 leading-6">
              <Sparkles className="h-4 w-4 inline-block ml-1" />
              مشاوره اولیه رایگان است؛ پس از بررسی، هزینه خدمات به‌صورت شفاف اعلام می‌شود.
            </div>
          </div>

          <form onSubmit={submitForm} className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">نام و نام خانوادگی</label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="نام شما" className="h-11" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">تلفن تماس</label>
                <Input inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="۰۹۱۲…" className="h-11" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">نوع خدمت</label>
              <Select value={form.service} onValueChange={(v) => setForm({ ...form, service: v })}>
                <SelectTrigger className="h-11"><SelectValue placeholder="انتخاب خدمت" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="tax">خدمات مالیاتی</SelectItem>
                  <SelectItem value="accounting">خدمات حسابداری</SelectItem>
                  <SelectItem value="insurance">خدمات بیمه تأمین اجتماعی</SelectItem>
                  <SelectItem value="advisory">مشاوره مالیاتی</SelectItem>
                  <SelectItem value="lawyer">وکیل مالیاتی</SelectItem>
                  <SelectItem value="attorney">دادرس مالیاتی</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">توضیح کوتاه</label>
              <Textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="نوع کسب‌وکار و درخواست خود را کوتاه بنویسید…"
                rows={3}
              />
            </div>
            <Button type="submit" className="bg-teal-600 text-white hover:bg-teal-700 rounded-full px-6">
              ارسال درخواست مشاوره
            </Button>
          </form>
        </div>
      </Section>

      {/* FAQ */}
      <section id="faq" className="py-12 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <h2 className="text-xl md:text-2xl font-extrabold text-stone-900 mb-5 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-teal-700" /> سوالات متداول
          </h2>
          <Accordion type="single" collapsible className="bg-white rounded-2xl border border-stone-200 px-4">
            {faqItems.map((f, i) => (
              <AccordionItem key={i} value={`i${i}`}>
                <AccordionTrigger className="text-right text-sm font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-stone-600 leading-7">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-10 md:py-14 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-extrabold text-stone-900">{title}</h2>
          {subtitle && <p className="mt-2 text-sm text-stone-500">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
