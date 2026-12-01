"use client";

import { useState } from "react";
import {
  Wallet,
  ChevronLeft,
  HelpCircle,
  Info,
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoneyInput } from "@/components/site/money-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { faNum, faPercent, faNumDec, parseMoney, toLatinDigits } from "@/lib/format";
import {
  SALARY_BRACKETS,
  SSO_1405,
  capDaily,
  progressiveTax,
  WAGE_1405,
  minDaily,
} from "@/lib/tax";

type Component = { label: string; amount: number; hint?: string };

type Result = {
  base: number;
  overtimePay: number;
  holidayPay: number;
  sanavatPay: number;
  marriagePay: number;
  childPay: number;
  shiftPay: number;
  components: Component[];
  gross: number;
  insuredGross: number;
  employeeIns: number;
  employerIns: number;
  monthlyTax: number;
  net: number;
  employerCost: number;
  aboveCap: boolean;
  capMonthly: number;
  hourlyWage: number;
};

const faqItems = [
  {
    q: "بیمه تأمین اجتماعی چند درصد است؟",
    a: "سهم کارمند ۷ درصد و سهم کارفرما ۲۳ درصد از حقوق و مزایای مشمول بیمه است (مجموع ۳۰ درصد). حق اولاد مشمول بیمه نیست و از مبنای کسر کسر می‌شود.",
  },
  {
    q: "اضافه کاری و تعطیل کاری چطور محاسبه می‌شود؟",
    a: "طبق ماده ۵۹ قانون کار، اضافه کاری و کار در روز تعطیل با ضریب ۱.۴ (۴۰٪ اضافه) بر مزد ساعت عادی محاسبه می‌شود. مزد ساعت عادی = حقوق پایه ماهانه ÷ (روزهای ماه × ۷.۵ ساعت). سقف اضافه کاری ۴ ساعت در روز است.",
  },
  {
    q: "حق تاهل و حق اولاد ۱۴۰۵ چقدر است؟",
    a: "حق تاهل برای کارگر متأهل ۵۰۰ هزار تومان (۵ میلیون ریال) ماهانه است. حق اولاد برابر ۳ برابر حداقل دستمزد روزانه به ازای هر فرزند است (ماهانه حدود ۱.۶۶ میلیون تومان در ۱۴۰۵). حق اولاد مشمول بیمه و مالیات نیست.",
  },
  {
    q: "پایه سنوات چطور محاسبه می‌شود؟",
    a: "پایه سنوات ۱۴۰۵ برابر ۱۶۶٬۶۶۷ ریال در روز به ازای هر سال سابقه است. در این ابزار، پایه سنوات ماهانه = سال سابقه × ۱۶۶٬۶۶۷ × روزهای ماه. محاسبه دقیق پایه سنوات تجمیعی سال‌به‌سال بر اساس بخشنامه‌های مزد هر سال انجام می‌شود؛ اینجا نرخ جاری ۱۴۰۵ به‌عنوان تقریب به‌کار رفته است.",
  },
  {
    q: "حق شیفت (شب کاری و نوبت کاری) چیست؟",
    a: "شب کاری (کار بین ۲۲ تا ۶ صبح) ۳۵٪ اضافه بر مزد ساعت عادی است (ماده ۵۸). نوبت کاری صبح و عصر ۱۰٪ اضافه بر حقوق و مزایا دارد. در این ابزار، شیفت شب‌کاری دائم به‌صورت ۳۵٪ حقوق پایه و نوبت صبح-عصر ۱۰٪ حقوق پایه اعمال می‌شود.",
  },
  {
    q: "نتیجه قطعی است؟",
    a: "نتیجه یک برآورد آموزشی با مفروضات استاندارد ۱۴۰۵ است. بن کارگری، حق مسکن، عیدی و سنوات و مزایای غیرنقدی وضعیت خاص خود را دارند. برای فیش واقعی با واحد حقوق و دستمزد هماهنگ کنید.",
  },
];

export function PayrollCalculator({ onGoHome }: { onGoHome: () => void }) {
  const { toast } = useToast();
  const [income, setIncome] = useState("");
  const [days, setDays] = useState("31");
  const [year, setYear] = useState("1405");
  // فیلدهای جدید
  const [seniority, setSeniority] = useState(""); // سال سابقه
  const [marital, setMarital] = useState("single"); // single | married
  const [children, setChildren] = useState(""); // تعداد فرزند
  const [overtimeHours, setOvertimeHours] = useState(""); // ساعت اضافه کاری
  const [holidayHours, setHolidayHours] = useState(""); // ساعت تعطیل کاری
  const [shift, setShift] = useState("none"); // none | morning-evening | night
  const [result, setResult] = useState<Result | null>(null);

  /** فقط ارقام را از ورودی می‌گیرد (برای فیلدهای ساعت/تعداد/سابقه) */
  function digitsOnly(s: string): string {
    return toLatinDigits(s).replace(/[^0-9]/g, "");
  }

  function calculate() {
    const base = parseMoney(income);
    if (!base || base < 0) {
      toast({
        title: "حقوق پایه را وارد کنید",
        description: "مبلغ حقوق پایه ماهانه را به ریال وارد کنید.",
      });
      return;
    }
    const d = Number(days);
    const md = minDaily(year);

    // مزد ساعت عادی = حقوق پایه ÷ (روزهای ماه × ۷.۵)
    const hourlyWage = d > 0 ? base / (d * WAGE_1405.hoursPerDay) : 0;

    const otHrs = Number(digitsOnly(overtimeHours)) || 0;
    const overtimePay = otHrs * hourlyWage * WAGE_1405.overtimeRate;

    const hdHrs = Number(digitsOnly(holidayHours)) || 0;
    const holidayPay = hdHrs * hourlyWage * WAGE_1405.holidayRate;

    const yrs = Number(digitsOnly(seniority)) || 0;
    const sanavatPay = yrs * WAGE_1405.sanavatDaily * d;

    const marriagePay = marital === "married" ? WAGE_1405.marriageAllowance : 0;

    const childCount = Number(digitsOnly(children)) || 0;
    const childPay =
      childCount * WAGE_1405.childAllowanceDailyMultiple * md; // حق اولاد ماهانه

    const shiftRate =
      shift === "night"
        ? WAGE_1405.nightShiftRate
        : shift === "morning-evening"
        ? WAGE_1405.morningEveningShiftRate
        : 0;
    const shiftPay = base * shiftRate;

    const gross =
      base + overtimePay + holidayPay + sanavatPay + marriagePay + childPay + shiftPay;

    // حق اولاد مشمول بیمه و مالیات نیست
    const insuredBase = Math.max(0, gross - childPay);
    const capMonthly = capDaily(year) * d;
    const insuredGross = Math.min(insuredBase, capMonthly);
    const employeeIns = insuredGross * SSO_1405.employeeRate;
    const employerIns = insuredGross * SSO_1405.employerRate;

    const taxableGross = Math.max(0, gross - childPay);
    const { total } = progressiveTax(taxableGross, SALARY_BRACKETS[year].monthly);
    const net = gross - employeeIns - total;

    const components: Component[] = [
      { label: "حقوق پایه", amount: base },
      ...(overtimePay > 0
        ? [{ label: "اضافه کاری (۱.۴×)", amount: overtimePay, hint: `${faNum(otHrs)} ساعت` }]
        : []),
      ...(holidayPay > 0
        ? [{ label: "تعطیل کاری (۱.۴×)", amount: holidayPay, hint: `${faNum(hdHrs)} ساعت` }]
        : []),
      ...(sanavatPay > 0
        ? [{ label: "پایه سنوات", amount: sanavatPay, hint: `${faNum(yrs)} سال سابقه` }]
        : []),
      ...(shiftPay > 0
        ? [
            {
              label:
                shift === "night" ? "حق شیفت (شب‌کاری ۳۵٪)" : "حق شیفت (صبح و عصر ۱۰٪)",
              amount: shiftPay,
            },
          ]
        : []),
      ...(marriagePay > 0 ? [{ label: "حق تاهل", amount: marriagePay }] : []),
      ...(childPay > 0
        ? [
            {
              label: "حق اولاد",
              amount: childPay,
              hint: `${faNum(childCount)} فرزند — معاف از بیمه و مالیات`,
            },
          ]
        : []),
    ];

    setResult({
      base,
      overtimePay,
      holidayPay,
      sanavatPay,
      marriagePay,
      childPay,
      shiftPay,
      components,
      gross,
      insuredGross,
      employeeIns,
      employerIns,
      monthlyTax: total,
      net,
      employerCost: gross + employerIns,
      aboveCap: insuredBase > capMonthly,
      capMonthly,
      hourlyWage,
    });
    toast({ title: "محاسبه انجام شد", description: "خالص دریاختی و هزینه کارفرما محاسبه شد." });
  }

  function reset() {
    setIncome("");
    setSeniority("");
    setMarital("single");
    setChildren("");
    setOvertimeHours("");
    setHolidayHours("");
    setShift("none");
    setResult(null);
  }

  return (
    <div className="min-h-screen">
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-10 relative overflow-hidden">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-teal-50/50 rounded-full blur-3xl pointer-events-none" />
            <div className="relative">
              <button
                onClick={onGoHome}
                className="text-sm text-stone-500 hover:text-teal-700 inline-flex items-center gap-1 mb-4"
              >
                <ArrowRight className="h-4 w-4" /> بازگشت به خانه
              </button>
              <Badge className="bg-teal-50 text-teal-800 border-teal-100 hover:bg-teal-50 px-3 py-1 rounded-full text-xs font-medium">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal-700 ml-1" />
                حقوق و دستمزد — بیمه + مالیات + مزایا
              </Badge>
              <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-stone-900 leading-tight">
                محاسبه <mark className="bg-teal-200 text-stone-900 px-2 rounded-md">خالص دریاختی</mark> و هزینه کارفرما
              </h1>
              <p className="mt-4 text-stone-600 text-sm md:text-base max-w-2xl leading-7">
                حقوق پایه ماهانه را وارد کنید و اضافه‌کاری، تعطیل‌کاری، پایه سنوات،
                حق تاهل، حق اولاد و حق شیفت را اضافه کنید تا سهم بیمه کارمند (۷٪)،
                سهم کارفرما (۲۳٪)، مالیات حقوق (ماده ۸۴) و خالص دریاختی محاسبه شود.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  onClick={() =>
                    document.getElementById("calc")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="bg-teal-600 text-white hover:bg-teal-700 rounded-full px-5"
                >
                  شروع محاسبه <ChevronLeft className="h-4 w-4 mr-1" />
                </Button>
                <Button variant="outline" onClick={onGoHome} className="rounded-full">
                  سایر ابزارها
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="calc" className="pb-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-8 space-y-6">
            {/* گروه اصلی */}
            <div>
              <h2 className="text-sm font-bold text-stone-700 mb-3 flex items-center gap-2">
                <Wallet className="h-4 w-4 text-teal-700" /> حقوق پایه و دوره
              </h2>
              <div className="grid md:grid-cols-[1fr_180px_180px] gap-4 items-end">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">
                    حقوق پایه ماهانه (ریال)
                  </label>
                  <MoneyInput
                    value={income}
                    onChange={setIncome}
                    placeholder="مثلاً ۲۰٬۰۰۰٬۰۰۰٬۰۰۰"
                    className="h-11 text-base"
                    ariaLabel="حقوق پایه ماهانه به ریال"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">روزهای ماه</label>
                  <Select value={days} onValueChange={setDays}>
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="31">۳۱ روزه</SelectItem>
                      <SelectItem value="30">۳۰ روزه</SelectItem>
                      <SelectItem value="29">۲۹ روزه</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">سال</label>
                  <Select value={year} onValueChange={setYear}>
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1405">۱۴۰۵</SelectItem>
                      <SelectItem value="1404">۱۴۰۴</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* گروه وضعیت و سابقه */}
            <div className="border-t border-stone-100 pt-5">
              <h2 className="text-sm font-bold text-stone-700 mb-3 flex items-center gap-2">
                <Users className="h-4 w-4 text-teal-700" /> وضعیت فردی و سابقه
              </h2>
              <div className="grid md:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">
                    سال سابقه کار (برای پایه سنوات)
                  </label>
                  <Input
                    inputMode="numeric"
                    value={seniority}
                    onChange={(e) => setSeniority(digitsOnly(e.target.value))}
                    placeholder="مثلاً ۵"
                    className="h-11"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">وضعیت تاهل</label>
                  <Select value={marital} onValueChange={setMarital}>
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">مجرد</SelectItem>
                      <SelectItem value="married">متأهل (حق تاهل)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">
                    تعداد فرزند (حق اولاد)
                  </label>
                  <Input
                    inputMode="numeric"
                    value={children}
                    onChange={(e) => setChildren(digitsOnly(e.target.value))}
                    placeholder="مثلاً ۲"
                    className="h-11"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            {/* گروه کار اضافی و شیفت */}
            <div className="border-t border-stone-100 pt-5">
              <h2 className="text-sm font-bold text-stone-700 mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4 text-teal-700" /> کار اضافی و شیفت
              </h2>
              <div className="grid md:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">
                    ساعت اضافه کاری (ضریب ۱.۴)
                  </label>
                  <Input
                    inputMode="numeric"
                    value={overtimeHours}
                    onChange={(e) => setOvertimeHours(digitsOnly(e.target.value))}
                    placeholder="مثلاً ۶۰"
                    className="h-11"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">
                    ساعت تعطیل کاری (ضریب ۱.۴)
                  </label>
                  <Input
                    inputMode="numeric"
                    value={holidayHours}
                    onChange={(e) => setHolidayHours(digitsOnly(e.target.value))}
                    placeholder="مثلاً ۸"
                    className="h-11"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">نوع شیفت</label>
                  <Select value={shift} onValueChange={setShift}>
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">روزکار (بدون شیفت)</SelectItem>
                      <SelectItem value="morning-evening">نوبت صبح و عصر (۱۰٪)</SelectItem>
                      <SelectItem value="night">شب‌کاری دائم (۳۵٪)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                onClick={calculate}
                className="bg-teal-600 text-white hover:bg-teal-700 rounded-full px-6"
              >
                <Wallet className="h-4 w-4 ml-1" /> محاسبه حقوق و دستمزد
              </Button>
              <Button variant="outline" onClick={reset} className="rounded-full">
                پاک کردن
              </Button>
            </div>
            <p className="text-xs text-stone-500 leading-6 flex items-start gap-1">
              <Info className="h-4 w-4 shrink-0 mt-0.5" /> مفروضات ۱۴۰۵: حداقل دستمزد روزانه
              ۵٬۵۴۱٬۸۵۰ ریال، پایه سنوات ۱۶۶٬۶۶۷ ریال در روز به ازای هر سال، حق تاهل ۵ میلیون
              ریال، حق اولاد ۳ برابر حداقل دستمزد روزانه به ازای هر فرزند. اضافه‌کاری و تعطیل‌کاری
              با ضریب ۱.۴ محاسبه می‌شود. حق اولاد مشمول بیمه و مالیات نیست.
            </p>
          </div>
        </div>
      </section>

      {result && (
        <section className="pb-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Stat label="حقوق ناخالص" value={faNum(result.gross)} unit="ریال" />
              <Stat label="بیمه کارمند (۷٪)" value={faNum(result.employeeIns)} unit="ریال" />
              <Stat label="مالیات حقوق" value={faNum(result.monthlyTax)} unit="ریال" />
              <Stat label="خالص دریاختی" value={faNum(result.net)} unit="ریال" accent />
              <Stat label="بیمه کارفرما (۲۳٪)" value={faNum(result.employerIns)} unit="ریال" />
              <Stat label="هزینه کل کارفرما" value={faNum(result.employerCost)} unit="ریال" />
            </div>

            {/* جزئیات حقوق و مزایا */}
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
              <h2 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-teal-700" /> جزئیات حقوق و مزایا
              </h2>
              <div className="space-y-2 text-sm">
                {result.components.map((c, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center gap-2 py-1.5 border-b border-stone-100 last:border-0"
                  >
                    <span className="text-stone-700 flex items-center gap-1.5">
                      {c.label}
                      {c.hint && (
                        <span className="text-[10px] text-stone-400">— {c.hint}</span>
                      )}
                    </span>
                    <span className="font-bold tabular-nums text-stone-900">
                      {faNum(c.amount)} ریال
                    </span>
                  </div>
                ))}
                <div className="flex justify-between items-center gap-2 py-2 mt-1 bg-teal-50 -mx-2 px-2 rounded-lg">
                  <span className="font-bold text-stone-900">جمع حقوق ناخالص</span>
                  <span className="font-extrabold tabular-nums text-teal-800">
                    {faNum(result.gross)} ریال
                  </span>
                </div>
                {result.hourlyWage > 0 && (
                  <p className="text-xs text-stone-500 pt-1">
                    مزد ساعت عادی: {faNumDec(result.hourlyWage, 0)} ریال (حقوق پایه ÷{" "}
                    {faNum(Number(days))} روز × ۷.۵ ساعت) — مبنای اضافه‌کاری و تعطیل‌کاری.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
              <h2 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-teal-700" /> جزئیات بیمه و مبنای کسر
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <Row label="مشمول بیمه (حق اولاد کسر شد)" value={`${faNum(result.insuredGross)} ریال`} />
                <Row label="سقف ماهانه بیمه" value={`${faNum(result.capMonthly)} ریال`} />
                {result.childPay > 0 && (
                  <Row label="حق اولاد (معاف از بیمه)" value={`${faNum(result.childPay)} ریال`} />
                )}
                <Row label="نرخ مؤثر مالیات" value={faPercent(result.gross > 0 ? result.monthlyTax / result.gross : 0)} />
              </div>
              {result.aboveCap && (
                <p className="mt-4 text-xs text-teal-700 bg-teal-50 border border-teal-100 rounded-lg px-3 py-2 leading-6">
                  حقوق مشمول بیمه این کارمند بالاتر از سقف بیمه است؛ حق بیمه فقط تا{" "}
                  {faNum(result.capMonthly)} ریال (سقف ماهانه) محاسبه می‌شود.
                </p>
              )}
              <p className="mt-4 text-xs text-stone-500 leading-6">
                خالص دریاختی = حقوق ناخالص ({faNum(result.gross)}) − بیمه کارمند ({faNumDec(result.employeeIns, 0)}) − مالیات ({faNumDec(result.monthlyTax, 0)}) = {faNum(result.net)} ریال.
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="pb-12">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <h2 className="text-xl font-extrabold text-stone-900 mb-4 flex items-center gap-2">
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

function Stat({
  label,
  value,
  unit,
  accent,
}: {
  label: string;
  value: string;
  unit?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 ${
        accent ? "bg-teal-50 border-teal-100" : "bg-white border-stone-200"
      }`}
    >
      <div className="text-xs text-stone-500">{label}</div>
      <div
        className={`mt-1 text-lg md:text-xl font-extrabold tabular-nums ${
          accent ? "text-teal-800" : "text-stone-900"
        }`}
      >
        {value}
      </div>
      {unit && <div className="text-[10px] text-stone-400 mt-0.5">{unit}</div>}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2 py-1">
      <span className="text-stone-500">{label}</span>
      <span className="font-bold tabular-nums text-stone-900">{value}</span>
    </div>
  );
}
