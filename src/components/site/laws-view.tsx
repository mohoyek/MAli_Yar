"use client";

import { useState, useEffect } from "react";
import {
  ArrowRight,
  FileText,
  Briefcase,
  Barcode,
  CalendarDays,
  ExternalLink,
  HelpCircle,
  Info,
  Scale,
  Calculator,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faNum, faPercent } from "@/lib/format";

/* -------------------------------------------------------------------------- */
/*  انواع                                                                       */
/* -------------------------------------------------------------------------- */

export type LawsSection = "tax-laws" | "labor-laws" | "codes" | "annual-figures";

type LawEntry = {
  article: string;
  title: string;
  desc: string;
};

type LawGroup = {
  code: string;
  name: string;
  enacted: string;
  entries: LawEntry[];
};

type RateRow = {
  label: string;
  value: string;
  note?: string;
};

/* -------------------------------------------------------------------------- */
/*  داده‌ها                                                                     */
/* -------------------------------------------------------------------------- */

const TAX_LAW_GROUPS: LawGroup[] = [
  {
    code: "Q.M.M",
    name: "قانون مالیات‌های مستقیم",
    enacted: "مصوب ۱۳۴۴ با اصلاحات تا ۱۴۰۴",
    entries: [
      {
        article: "ماده ۱",
        title: "اشخاص مشمول",
        desc: "اشخاص حقیقی و حقوقی مقیم ایران نسبت به درآمد حاصل از مأموریت در ایران و اشخاص غیرمقید نسبت به درآمد حاصل از فعالیت در ایران به مالیات مشمول می‌شوند.",
      },
      {
        article: "ماده ۸۴",
        title: "مالیات حقوق",
        desc: "کارفرما موظف است مالیات حقوق پرداختی به کارمند را کسر و ظرف ۳۰ روز به سازمان امور مالیاتی پرداخت کند. سقف معافیت طبق تبصره ۱۲ بودجه سالانه تعیین می‌شود.",
      },
      {
        article: "ماده ۱۰۱",
        title: "معافیت مالیاتی اشخاص حقیقی",
        desc: "درآمد مشمول اشخاص حقیقی که اظهارنامه عملکرد ارسال کنند، تا سقف تعیین‌شده در قانون بودجه سالانه از مالیات معاف است (۱۴۰۵: ۲۸۰ میلیون تومان).",
      },
      {
        article: "ماده ۱۳۱",
        title: "نرخ مالیات اشخاص حقوقی و مشاغل",
        desc: "نرخ مالیات درآمد مشمول اشخاص حقوقی و درآمد مشاغل اشخاص حقیقی پس از کسر معافیت ماده ۱۰۱، پلکانی است: ۱۵٪، ۲۰٪ و ۳۰٪ مازاد.",
      },
      {
        article: "ماده ۱۰۰",
        title: "مالیات مقطوع (تبصره ۱۰۰)",
        desc: "مودیانی که فروش کالا یا خدمات ارائه‌شده آن‌ها تا سقف تعیین‌شده (۱۴۰۵: ۷۲ میلیارد تومان) باشد، می‌توانند به‌صورت مقطوع بر اساس ضریب سود فعالیت اینتاکد مالیات settle کنند.",
      },
      {
        article: "ماده ۱۲۷",
        title: "مأمور مالیاتی",
        desc: "اشخاص حقیقی و حقوقی مقیم ایران که درآمد خارج از ایران دارند، باید مأموری به سازمان معرفی کنند تا امور مالیاتی آن‌ها را در خارج از کشور پیگیری کند.",
      },
      {
        article: "ماده ۱۹۰",
        title: "جریمه عدم ارسال اظهارنامه",
        desc: "عدم ارسال اظهارنامه در مهلت قانونی موجب جریمه‌ای معادل ۳۰٪ مالیات متعلقه می‌شود (موضوع ماده ۱۹۷).",
      },
      {
        article: "ماده ۱۹۶",
        title: "جریمه ترک فعل",
        desc: "ترک فعل مأمور مالیاتی در انجام وظایف قانونی موجب جریمه نقدی و در موارد تخلفات جدی، تعلیق یا عزل می‌شود.",
      },
      {
        article: "ماده ۲۰۳",
        title: "جریمه عدم پرداخت",
        desc: "مالیات پرداخت‌نشده پس از سررسید، مشمول جریمه ۲٫۵٪ به ازای هر ماه تأخیر است.",
      },
    ],
  },
  {
    code: "Q.A.A",
    name: "قانون مالیات بر ارزش افزوده",
    enacted: "مصوب ۱۳۸۷ با اصلاحات تا ۱۴۰۴",
    entries: [
      {
        article: "ماده ۱۰",
        title: "تعاریف",
        desc: "مالیات بر ارزش افزوده مالیاتی غیرمستقیم است که در مراحل تولید، توزیع و خدمات بر تفاضل ارزش فروش و خرید اعمال می‌شود.",
      },
      {
        article: "ماده ۱۲",
        title: "نرخ مالیات",
        desc: "نرخ استاندارد مالیات بر ارزش افزوده ۹٪ است (طبق ماده ۱۲ قانون و تبصره‌های بودجه سالانه). صادرات با نرخ صفر و برخی کالاها و خدمات معاف هستند.",
      },
      {
        article: "ماده ۱۴",
        title: "فاکتور الکترونیکی",
        desc: "هر معامله‌ای مشمول مالیات بر ارزش افزوده باید با فاکتور رسمی الکترونیکی (طبق سامانه مودیان) صادر شود. عدم صدور فاکتور موجب جریمه و سلب اعتبار مالیاتی می‌شود.",
      },
      {
        article: "ماده ۱۷",
        title: "اعتبار مالیاتی",
        desc: "مالیات پرداختی مودی به‌خاطر خریدهای مشمول، به‌عنوان اعتبار مالیاتی از مالیات فروش او کسر می‌شود (اعتبار مالیاتی ورودی).",
      },
      {
        article: "ماده ۲۲",
        title: "بازپرداخت",
        desc: "اعتبار مالیاتی مازاد بر مالیات خروجی، پس از تأیید سازمان، به مودی بازپرداخت می‌شود یا به دوره‌های بعد منتقل می‌گردد.",
      },
      {
        article: "ماده ۲۵",
        title: "دوره‌های مالیاتی",
        desc: "دوره‌های مالیاتی ارزش افزوده فصلی است؛ اشخاص خاص (با درآمد بالا یا حساسیت) موظف به ارسال ماهانه هستند.",
      },
    ],
  },
  {
    code: "Q.S.M",
    name: "قانون سامانه مودیان",
    enacted: "مصوب ۱۳۹۸ با آیین‌نامه اجرایی",
    entries: [
      {
        article: "ماده ۱",
        title: "تعاریف",
        desc: "سامانه مودیان، سامانه‌ای است که تمامی تراکنش‌های مالیاتی اشخاص مشمول باید در آن ثبت و فاکتور الکترونیکی صادر شود.",
      },
      {
        article: "ماده ۲",
        title: "تراکنش‌های مشمول",
        desc: "تمامی خرید و فروش کالا و خدمات، قراردادها، حواله‌ها و سایر تراکنش‌های مالی باید در سامانه ثبت شوند.",
      },
      {
        article: "ماده ۵",
        title: "الزامات فاکتور",
        desc: "فاکتور الکترونیکی باید شامل: شناسه ملی خریدار و فروشنده، کد اقتصادی، کد کالا/خدمت، مبلغ، نرخ مالیات و سایر مشخصات الزامی باشد.",
      },
      {
        article: "ماده ۶",
        title: "شناسه کالا و خدمات",
        desc: "هر کالا یا خدمت باید شناسه یکتا داشته باشد که از پایگاه اینتاکد استعلام می‌شود.",
      },
      {
        article: "ماده ۷",
        title: "پایانه‌های فروشگاهی",
        desc: "اشخاصی که فروش مستقیم به مصرف‌کننده دارند، باید از پایانه‌های فروشگاهی تأییدشده استفاده کنند.",
      },
      {
        article: "ماده ۱۱",
        title: "جرایم عدم اجرا",
        desc: "عدم ثبت تراکنش در سامانه مودیان موجب جریمه‌ای معادل ۲٪ تا ۱۰٪ ارزش تراکنش و در موارد تکرار، سلب اعتبار مالیاتی می‌شود.",
      },
    ],
  },
];

const TAX_PENALTIES: RateRow[] = [
  { label: "عدم ارسال اظهارنامه عملکرد", value: "۳۰٪", note: "از مالیات متعلقه (موضوع ماده ۱۹۷)" },
  { label: "کم‌اظهاری یا عدم اعلام درآمد", value: "۱۵٪ تا ۳۰٪", note: "بسته به میزان تخلف" },
  { label: "عدم صدور فاکتور الکترونیکی", value: "۲٪ تا ۱۰٪", note: "از ارزش تراکنش (سامانه مودیان)" },
  { label: "تأخیر در پرداخت مالیات", value: "۲٫۵٪ ماهانه", note: "جریمه تأخیر تأدیه (ماده ۲۰۳)" },
  { label: "نعدم رعایت سامانه مودیان (تکرار)", value: "تا ۱۰٪", note: "و سلب اعتبار مالیاتی" },
];

/* --- قوانین کار و بیمه --- */

const LABOR_LAW_GROUPS: LawGroup[] = [
  {
    code: "Q.K",
    name: "قانون کار",
    enacted: "مصوب ۱۳۶۹ با اصلاحات تا ۱۴۰۴",
    entries: [
      {
        article: "ماده ۶۲",
        title: "ساعات کار",
        desc: "ساعات کار کارگران نباید از ۴۴ ساعت در هفته تجاوز کند. کارگران مشاغل خطرناک و سنگین، ۳۳ ساعت در هفته.",
      },
      {
        article: "ماده ۵۹",
        title: "مازاد کار (اضافه‌کاری)",
        desc: "کار خارج از ساعات مقرر، اضافه‌کاری محسوب و با نرخ ۱۴۰٪ حقوق پایه محاسبه می‌شود.",
      },
      {
        article: "ماده ۶۴",
        title: "کار در شب و تعطیلات",
        desc: "کار در شب (۲۰:۰۰ تا ۶:۰۰) با ۱۰٪ اضافه، و کار در جمعه با ۴۰٪ اضافه محاسبه می‌شود.",
      },
      {
        article: "ماده ۶۵",
        title: "مرخصی استحقاقی",
        desc: "هر کارگر به ۲۶ روز کاری (۲٫۵ روز ماهانه) مرخصی استحقاقی با حقوق در سال دارد. مرخصی انباشتی تا ۳ سال مجاز است.",
      },
      {
        article: "ماده ۶۶",
        title: "مرخصی استعلاجی",
        desc: "کارگر پس از ۱ سال کار، ۱۲ روز مرخصی استعلاجی با حقوق در سال دارد.",
      },
      {
        article: "ماده ۷۲",
        title: "عیدی و پاداش سالانه",
        desc: "کارفرما موظف است به هر کارگر معادل دو برابر حقوق پایه (حداقل) عیدی بپردازد. سقف عیدی برابر ۳ برابر حداقل دستمزد است.",
      },
      {
        article: "ماده ۱۲۱",
        title: "خاتمه قرارداد کار",
        desc: "قرارداد کار با انقضا، استعفای کارگر، توافق طرفین یا فسخ به دلایل قانونی خاتمه می‌یابد.",
      },
      {
        article: "ماده ۱۵۲",
        title: "حق سنوات",
        desc: "به ازای هر سال کار، معادل یک ماه حقوق پایه آخرین ماه کار، حق سنوات تعلق می‌گیرد.",
      },
    ],
  },
  {
    code: "Q.T.A",
    name: "قانون تأمین اجتماعی",
    enacted: "مصوب ۱۳۵۴ با اصلاحات تا ۱۴۰۴",
    entries: [
      {
        article: "ماده ۳",
        title: "اشخاص مشمول",
        desc: "تمامی کارگران شاغل در کارگاه‌های مشمول قانون کار، کارکنان دولت، بازاریابها، و سایر اشخاصی که درآمد شغلی دارند، تحت پوشش تأمین اجتماعی هستند.",
      },
      {
        article: "ماده ۳۸",
        title: "مفاصاحساب تأمین اجتماعی",
        desc: "کارفرمایان موظف قبل از تسویه هر نوع قرارداد با پیمانکار، فروش اموال، یا انحلال شرکت، گواهی مفاصاحساب از تأمین اجتماعی اخذ کنند.",
      },
      {
        article: "ماده ۳۹",
        title: "حق بیمه — نرخ و تقسیم",
        desc: "حق بیمه ۳۰٪ از مأخذ بیمه است: ۷٪ سهم کارگر و ۲۳٪ سهم کارفرما (شامل ۲۰٪ تأمین اجتماعی + ۳٪ بیمه بیکاری).",
      },
      {
        article: "ماده ۴۱",
        title: "مأخذ بیمه",
        desc: "مأخذ بیمه شامل تمامی پرداختی‌های کارگر است: حقوق پایه، اضافه‌کاری، بن، حق مسکن، ایثارگری و سایر مزایای مشمول.",
      },
      {
        article: "ماده ۸۴",
        title: "سقف حق بیمه",
        desc: "مأخذ بیمه نباید از ۷ برابر حداقل دستمزد روزانه (۱۴۰۵: ۳۸٬۷۹۲٬۹۵۰ ریال) تجاوز کند. این سقف به‌صورت ماهانه معادل حدود ۱٬۱۶۳ میلیون ریال است.",
      },
      {
        article: "ماده ۸۶",
        title: "کسر از حقوق",
        desc: "کارفرما موظف است حق بیمه سهم کارگر را از حقوق وی کسر و با سهم خود ظرف ۳۰ روز به تأمین اجتماعی پرداخت کند.",
      },
      {
        article: "ماده ۱۱۷",
        title: "بازنشستگی",
        desc: "مجموع حق بیمه پرداختی (روزهای بیمه) پس از ۲۰ سال (مردان) یا ۱۵ سال (زنان) و رسیدن به سن بازنشستگی، حق دریافت مستمری بازنشستگی ایجاد می‌کند.",
      },
    ],
  },
  {
    code: "Q.B.B",
    name: "قانون بیمه بیکاری",
    enacted: "مصوب ۱۳۸۹",
    entries: [
      {
        article: "ماده ۱",
        title: "تعاریف",
        desc: "بیمه بیکاری پوششی است که به insuredperson که به‌غیرارادی بیکار شده، کمک‌هزینه ماهانه می‌دهد.",
      },
      {
        article: "ماده ۱۳",
        title: "شرایط استفاده",
        desc: "کارگری که حداقل ۶ ماه حق بیمه پرداختی داشته و بدون تقصیر خود بیکار شده، می‌تواند از مزایای بیمه بیکاری استفاده کند.",
      },
      {
        article: "ماده ۱۷",
        title: "مدت پرداخت",
        desc: "بسته به سابقه پرداخت، ۶ تا ۱۸ ماه کمک‌هزینه بیکاری پرداخت می‌شود. مبلغ معادل ۵۵٪ تا ۶۰٪ حقوق آخرین کارگاه است.",
      },
    ],
  },
];

const MIN_WAGE_1405: RateRow[] = [
  { label: "حداقل دستمزد روزانه", value: "۵۵۴٬۱۸۵ تومان", note: "(۵٬۵۴۱٬۸۵۰ ریال)" },
  { label: "حداقل دستمزد ماهانه (۳۱ روز)", value: "۱۷٬۱۷۹٬۷۳۵ تومان", note: "(۱۷۱٬۷۹۷٬۳۵۰ ریال)" },
  { label: "بن کارگری", value: "۲٬۲۰۰٬۰۰۰ تومان", note: "(۲۲٬۰۰۰٬۰۰۰ ریال) ماهانه" },
  { label: "حق مسکن", value: "۳٬۰۰۰٬۰۰۰ تومان", note: "(۳۰٬۰۰۰٬۰۰۰ ریال) ماهانه" },
  { label: "حق تاهل", value: "۵۰۰٬۰۰۰ تومان", note: "(۵٬۰۰۰٬۰۰۰ ریال) ماهانه — کارگر متأهل" },
  { label: "پایه سنوات روزانه", value: "۱۶٬۶۶۷ تومان", note: "(۱۶۶٬۶۶۷ ریال) به ازای هر سال سابقه — جدول زیر را ببینید" },
  { label: "حق اولاد", value: "۳ برابر حداقل دستمزد روزانه", note: "≈ ۱٬۶۶۲٬۵۵۵ تومان در ماه به ازای هر فرزند — معاف از بیمه" },
];

/**
 * جدول پایه سنوات تجمیعی ۱۴۰۵ — تقریبی.
 * پایه سنوات روزانه ۱۴۰۵ = ۱۶۶٬۶۶۷ ریال به ازای هر سال سابقه.
 * ماهانه (۳۱ روزه) = سال سابقه × ۱۶۶٬۶۶۷ × ۳۱.
 * نکته: محاسبه‌ی دقیق پایه سنوات تجمیعی سال‌به‌سال بر اساس بخشنامه‌های مزد هر سال از
 * زمان استخدام انجام می‌شود؛ این جدول نرخ جاری ۱۴۰۵ را برای تمام سال‌ها به‌کار می‌برد.
 */
const SANAVAT_1405: RateRow[] = [
  { label: "۱ سال سابقه", value: "۵٬۱۶۶٬۶۷۷ ریال", note: "≈ ۵۱۷ هزار تومان در ماه" },
  { label: "۵ سال سابقه", value: "۲۵٬۸۳۳٬۳۸۵ ریال", note: "≈ ۲.۵۸ میلیون تومان در ماه" },
  { label: "۱۰ سال سابقه", value: "۵۱٬۶۶۶٬۷۷۰ ریال", note: "≈ ۵.۱۷ میلیون تومان در ماه" },
  { label: "۲۰ سال سابقه", value: "۱۰۳٬۳۳۳٬۵۴۰ ریال", note: "≈ ۱۰.۳۳ میلیون تومان در ماه" },
  { label: "۳۰ سال سابقه", value: "۱۵۵٬۰۰۰٬۳۱۰ ریال", note: "≈ ۱۵.۵ میلیون تومان در ماه" },
];

/* --- کدها و شناسه‌ها --- */

const CODE_TYPES = [
  {
    title: "شناسه کالا و خدمات",
    desc: "کد یکتای اختصاص‌یافته به هر کالا یا خدمت برای استفاده در فاکتورهای الکترونیکی سامانه مودیان.",
    structure: "۱۴ رقمی، دارای الگوریتم کنترل اعتبار",
    useCase: "الزامی در همه‌ی فاکتورهای الکترونیکی، استعلام از پایگاه اینتاکد",
    color: "teal",
  },
  {
    title: "جدول ارتکاز (ضریب مالیاتی)",
    desc: "جدولی از نرخ‌های مالیاتی مخصوص کالاها و خدمات خاص که در فاکتور اعمال می‌شود.",
    structure: "نرخ‌های مختلف از ۱٪ تا ۳٪ بسته به نوع کالا",
    useCase: "موارد خاص: کالاهای فرهنگی، بانکی، خدمات پشتیبانی فنی، تجهیزات خاص",
    color: "amber",
  },
  {
    title: "اینتاکد (کد فعالیت اقتصادی)",
    desc: "کد ۷ رقمی که سازمان امور مالیاتی به هر فعالیت اقتصادی اختصاص می‌دهد، همراه با ضریب سود فعالیت.",
    structure: "۷ رقمی، بخش‌بندی: تولید (۱XX)، بازرگانی (۲XX)، خدمات (۳XX)",
    useCase: "محاسبه مالیات مقطوع تبصره ۱۰۰، طبقه‌بندی مشاغل",
    color: "teal",
  },
  {
    title: "کدینگ حسابداری",
    desc: "سیستم طبقه‌بندی حساب‌های حسابداری استاندارد ایران برای ثبت یکپارچه عملیات مالی.",
    structure: "۲ رقمی برای کلاس، تا ۸ رقم برای حساب تفصیلی",
    useCase: "ارائه صورتهای مالی استاندارد، گزارش‌های مالیاتی",
    color: "rose",
  },
  {
    title: "شناسه ملی",
    desc: "شناسه‌ی یکتای ۱۱ رقمی اشخاص حقوقی و ۱۰ رقمی اشخاص حقیقی، صادرشده توسط سازمان ثبت شرکت‌ها.",
    structure: "۱۱ رقم (حقوقی) / ۱۰ رقم (حقیقی)",
    useCase: "تمامی قراردادها، اظهارنامه‌ها، فاکتورها، تراکنش‌های بانکی",
    color: "blue",
  },
  {
    title: "کد اقتصادی",
    desc: "کد ۱۲ رقمی که توسط سازمان امور مالیاتی صادر می‌شود و نشان‌دهنده‌ی ثبت‌نام مودی در نظام مالیاتی است.",
    structure: "۱۲ رقمی، الزامی برای فعالان اقتصادی",
    useCase: "استعلام وضعیت مالیاتی، صدور فاکتور، اظهارنامه عملکرد",
    color: "violet",
  },
];

/* --- ارقام سالانه --- */

const SALARY_BRACKETS_1405: RateRow[] = [
  { label: "تا ۴۰ میلیون تومان (معاف)", value: "۰٪", note: "سقف معافیت تبصره ۱۲ بودجه ۱۴۰۵" },
  { label: "۴۰ تا ۸۰ میلیون تومان", value: "۱۰٪", note: "پله اول ماده ۸۴" },
  { label: "۸۰ تا ۱۰۰ میلیون تومان", value: "۱۵٪", note: "پله دوم" },
  { label: "۱۰۰ تا ۱۲۰ میلیون تومان", value: "۲۰٪", note: "پله سوم" },
  { label: "۱۲۰ تا ۱۴۰ میلیون تومان", value: "۲۵٪", note: "پله چهارم" },
  { label: "مازاد بر ۱۴۰ میلیون", value: "۳۰٪", note: "پله آخر" },
];

const INCOME_BRACKETS_1405: RateRow[] = [
  { label: "تا ۲۸۰ میلیون تومان (معاف)", value: "۰٪", note: "معافیت ماده ۱۰۱" },
  { label: "۲۸۰ تا ۴۰۰ میلیون تومان", value: "۱۵٪", note: "پله اول ماده ۱۳۱" },
  { label: "۴۰۰ تا ۸۰۰ میلیون تومان", value: "۲۰٪", note: "پله دوم" },
  { label: "مازاد بر ۸۰۰ میلیون", value: "۳۰٪", note: "پله نهایی" },
];

const ANNUAL_FIGURES_1405: RateRow[] = [
  { label: "معافیت مالیات حقوق (ماهانه)", value: "۴۰ میلیون تومان", note: "تبصره ۱۲ بودجه ۱۴۰۵" },
  { label: "معافیت مالیات حقوق (سالانه)", value: "۴۸۰ میلیون تومان", note: "۱۲ × سقف ماهانه" },
  { label: "معافیت مالیات عملکرد اشخاص حقیقی", value: "۲۸۰ میلیون تومان", note: "ماده ۱۰۱" },
  { label: "سقف فروش تبصره ۱۰۰", value: "۷۲ میلیارد تومان", note: "۱۵۰ برابر معافیت حقوق" },
  { label: "حداقل دستمزد ماهانه", value: "۷٬۱۷۹٬۴۷۸ تومان", note: "مصوبه شورای عالی کار ۱۴۰۵" },
  { label: "سقف مأخذ بیمه (ماهانه)", value: "۱٬۱۶۳٬۷۸۸٬۵۰۰ ریال", note: "۷ برابر حداقل دستمزد روزانه (ماده ۸۴)" },
  { label: "نرخ حق بیمه (کارمند)", value: "۷٪", note: "کسر از حقوق" },
  { label: "نرخ حق بیمه (کارفرما)", value: "۲۳٪", note: "۲۰٪ تأمین اجتماعی + ۳٪ بیمه بیکاری" },
  { label: "نرخ استاندارد مالیات بر ارزش افزوده", value: "۹٪", note: "ماده ۱۲ قانون VAT" },
];

/* -------------------------------------------------------------------------- */
/*  FAQ                                                                        */
/* -------------------------------------------------------------------------- */

const faqItems = [
  {
    q: "این قوانین را از کجا می‌توانم به‌صورت رسمی استعلام کنم؟",
    a: "قانون مالیات‌های مستقیم، قانون مالیات بر ارزش افزوده و قانون سامانه مودیان از سایت سازمان امور مالیاتی کشور (tax.gov.ir) قابل استعلام هستند. قانون کار و تأمین اجتماعی از سایت وزارت تعاون، کار و رفاه اجتماعی (mcla.gov.ir) و مرکز پژوهش‌های مجلس (rc.majlis.ir) در دسترس است.",
  },
  {
    q: "آیا این محتوا جایگزین متن رسمی قانون است؟",
    a: "خیر؛ این محتوا یک خلاصه‌ی آموزشی و کاربردی برای مودیان است. در صورت نیاز به استناد قانونی، باید به متن رسمی قانون (با آخرین اصلاحات) مراجعه کنید.",
  },
  {
    q: "آیا ارقام سالانه به‌روز هستند؟",
    a: "ارقام بر اساس مصوبات شورای عالی کار و قانون بودجه ۱۴۰۵ تنظیم شده‌اند. برای سال‌های دیگر، فیلد «سال» را در ابزارهای محاسبه‌ی سایت تغییر دهید یا به مرکز پژوهش‌های مجلس مراجعه کنید.",
  },
];

/* ========================================================================== */
/*  کامپوننت اصلی                                                              */
/* ========================================================================== */

export function LawsView({
  initialSection = "tax-laws",
  onGoHome,
}: {
  initialSection?: LawsSection;
  onGoHome: () => void;
}) {
  const [section, setSection] = useState<LawsSection>(initialSection);

  // هنگامی که کاربر از فوتر یا کارت‌ها لینکی به تب دیگری از قوانین می‌زند در حالی
  // که LawsView هم‌اکنون مونت شده، مقدار initialSection تغییر می‌کند ولی
  // useState فقط در مونت اول مقدار می‌گیرد؛ این effect تب فعال را با prop هماهنگ می‌کند.
  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  return (
    <div className="min-h-screen">
      {/* Hero */}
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
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal-600 ml-1" />
                مرجع قوانین و مقررات
              </Badge>
              <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-stone-900 leading-tight">
                قوانین، کدها و <mark className="bg-teal-200 text-stone-900 px-2 rounded-md">ارقام</mark> حوزه مالیات
              </h1>
              <p className="mt-4 text-stone-600 text-sm md:text-base max-w-2xl leading-7">
                دسترسی سریع به متن خلاصه‌ی قوانین مالیاتی، کار و بیمه، کدها و شناسه‌ها و ارقام سالانه.
                محتوای این صفحه یک خلاصه‌ی آموزشی است؛ برای استناد قانونی به متن رسمی قانون مراجعه کنید.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="pb-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Tabs
            value={section}
            onValueChange={(v) => setSection(v as LawsSection)}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6 bg-stone-100 rounded-xl p-1 h-auto">
              <TabsTrigger
                value="tax-laws"
                className="rounded-lg data-[state=active]:bg-teal-600 data-[state=active]:text-white py-2"
              >
                <FileText className="h-4 w-4 ml-1.5" />
                قوانین مالیاتی
              </TabsTrigger>
              <TabsTrigger
                value="labor-laws"
                className="rounded-lg data-[state=active]:bg-teal-600 data-[state=active]:text-white py-2"
              >
                <Briefcase className="h-4 w-4 ml-1.5" />
                کار و بیمه
              </TabsTrigger>
              <TabsTrigger
                value="codes"
                className="rounded-lg data-[state=active]:bg-teal-600 data-[state=active]:text-white py-2"
              >
                <Barcode className="h-4 w-4 ml-1.5" />
                کدها و شناسه‌ها
              </TabsTrigger>
              <TabsTrigger
                value="annual-figures"
                className="rounded-lg data-[state=active]:bg-teal-600 data-[state=active]:text-white py-2"
              >
                <CalendarDays className="h-4 w-4 ml-1.5" />
                ارقام سالانه
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tax-laws" className="space-y-6">
              <TaxLawsContent />
            </TabsContent>
            <TabsContent value="labor-laws" className="space-y-6">
              <LaborLawsContent />
            </TabsContent>
            <TabsContent value="codes" className="space-y-6">
              <CodesContent />
            </TabsContent>
            <TabsContent value="annual-figures" className="space-y-6">
              <AnnualFiguresContent />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-12">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <h2 className="text-xl font-extrabold text-stone-900 mb-4 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-teal-600" /> سوالات متداول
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

/* ========================================================================== */
/*  تب اول — قوانین مالیاتی                                                    */
/* ========================================================================== */

function TaxLawsContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-stone-200 p-5">
        <div className="flex items-start gap-3">
          <span className="grid place-items-center h-10 w-10 rounded-xl bg-teal-50 text-teal-700 shrink-0">
            <Info className="h-5 w-5" />
          </span>
          <p className="text-sm text-stone-600 leading-7">
            قوانین مالیاتی ایران شامل قانون مالیات‌های مستقیم (ق.M.M)، مالیات بر ارزش افزوده (ق.A.A) و سامانه مودیان است. در ادامه، مهم‌ترین مواد قانونی هر یک به همراه توضیح کاربردی فهرست شده‌اند.
          </p>
        </div>
      </div>

      {/* لیست مواد قانونی */}
      {TAX_LAW_GROUPS.map((group) => (
        <div key={group.code} className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-stone-100 bg-stone-50/50 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-teal-600" />
              <div>
                <h2 className="font-bold text-stone-900 text-base">{group.name}</h2>
                <p className="text-xs text-stone-500 mt-0.5">{group.enacted}</p>
              </div>
            </div>
            <Badge className="bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-100 px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums" dir="ltr">
              {group.code}
            </Badge>
          </div>
          <div className="divide-y divide-stone-100">
            {group.entries.map((entry) => (
              <div key={entry.article} className="px-5 py-4 hover:bg-stone-50/40 transition-colors">
                <div className="flex items-start gap-3">
                  <Badge className="bg-teal-50 text-teal-800 border-teal-100 hover:bg-teal-50 px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap shrink-0 mt-0.5">
                    {entry.article}
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-stone-900">{entry.title}</div>
                    <p className="text-xs text-stone-600 leading-6 mt-1">{entry.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* جرایم مالیاتی */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-100 bg-red-50/40">
          <h2 className="font-bold text-stone-900 text-base flex items-center gap-2">
            <Calculator className="h-5 w-5 text-red-600" />
            جرایم مالیاتی (۱۴۰۵)
          </h2>
        </div>
        <div className="divide-y divide-stone-100">
          {TAX_PENALTIES.map((row, i) => (
            <div key={i} className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-stone-50/40">
              <div className="flex-1">
                <div className="text-sm text-stone-800">{row.label}</div>
                {row.note && <div className="text-[10px] text-stone-500 mt-0.5">{row.note}</div>}
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold tabular-nums border border-red-100 whitespace-nowrap">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* لینک‌های رسمی */}
      <ExternalLinks
        links={[
          { label: "سازمان امور مالیاتی کشور", href: "https://www.tax.gov.ir" },
          { label: "پایگاه قوانین مجلس", href: "https://rc.majlis.ir/fa/law" },
          { label: "قانون مالیات‌های مستقیم (متن کامل)", href: "https://rc.majlis.ir/fa/law/show/106511" },
        ]}
      />
    </div>
  );
}

/* ========================================================================== */
/*  تب دوم — قوانین کار و بیمه                                                 */
/* ========================================================================== */

function LaborLawsContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-stone-200 p-5">
        <div className="flex items-start gap-3">
          <span className="grid place-items-center h-10 w-10 rounded-xl bg-teal-50 text-teal-700 shrink-0">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <p className="text-sm text-stone-600 leading-7">
            قوانین کار و تأمین اجتماعی روابط استخدامی، ساعات کار، مرخصی، حقوق، حق بیمه و مزایای پایان کار را تنظیم می‌کنند. در ادامه، مواد کلیدی این قوانین و مصوبات دستمزد ۱۴۰۵ آمده است.
          </p>
        </div>
      </div>

      {LABOR_LAW_GROUPS.map((group) => (
        <div key={group.code} className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-stone-100 bg-stone-50/50 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-teal-600" />
              <div>
                <h2 className="font-bold text-stone-900 text-base">{group.name}</h2>
                <p className="text-xs text-stone-500 mt-0.5">{group.enacted}</p>
              </div>
            </div>
            <Badge className="bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-100 px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums" dir="ltr">
              {group.code}
            </Badge>
          </div>
          <div className="divide-y divide-stone-100">
            {group.entries.map((entry) => (
              <div key={entry.article} className="px-5 py-4 hover:bg-stone-50/40 transition-colors">
                <div className="flex items-start gap-3">
                  <Badge className="bg-teal-50 text-teal-800 border-teal-100 hover:bg-teal-50 px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap shrink-0 mt-0.5">
                    {entry.article}
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-stone-900">{entry.title}</div>
                    <p className="text-xs text-stone-600 leading-6 mt-1">{entry.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* مصوبات دستمزد ۱۴۰۵ */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-100 bg-teal-50/40">
          <h2 className="font-bold text-stone-900 text-base flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-teal-600" />
            مصوبات دستمزد سال ۱۴۰۵
          </h2>
          <p className="text-xs text-stone-500 mt-1">صادرشده توسط شورای عالی کار — اجرا از ۱ فروردین ۱۴۰۵</p>
        </div>
        <div className="divide-y divide-stone-100">
          {MIN_WAGE_1405.map((row, i) => (
            <div key={i} className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-stone-50/40">
              <div className="flex-1">
                <div className="text-sm text-stone-800">{row.label}</div>
                {row.note && <div className="text-[10px] text-stone-500 mt-0.5">{row.note}</div>}
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold tabular-nums border border-teal-100 whitespace-nowrap">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* جدول پایه سنوات تجمیعی ۱۴۰۵ */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-100 bg-teal-50/40">
          <h2 className="font-bold text-stone-900 text-base flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-teal-600" />
            جدول پایه سنوات تجمیعی ۱۴۰۵ (بر اساس سال سابقه)
          </h2>
          <p className="text-xs text-stone-500 mt-1 leading-6">
            پایه سنوات روزانه ۱۴۰۵ برابر ۱۶۶٬۶۶۷ ریال به ازای هر سال سابقه است.
            ماهانه = سال سابقه × ۱۶۶٬۶۶۷ × روزهای ماه (۳۱ روز). این جدول تقریبی است؛
            محاسبه‌ی دقیق تجمیعی سال‌به‌سال با بخشنامه‌های مزد هر سال انجام می‌شود.
          </p>
        </div>
        <div className="divide-y divide-stone-100">
          {SANAVAT_1405.map((row, i) => (
            <div key={i} className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-stone-50/40">
              <div className="flex-1">
                <div className="text-sm text-stone-800">{row.label}</div>
                {row.note && <div className="text-[10px] text-stone-500 mt-0.5">{row.note}</div>}
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold tabular-nums border border-teal-100 whitespace-nowrap">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ExternalLinks
        links={[
          { label: "وزارت تعاون، کار و رفاه اجتماعی", href: "https://www.mcla.gov.ir" },
          { label: "سازمان تأمین اجتماعی", href: "https://www.tamin.ir" },
          { label: "قانون کار (متن کامل)", href: "https://rc.majlis.ir/fa/law/show/101109" },
        ]}
      />
    </div>
  );
}

/* ========================================================================== */
/*  تب سوم — کدها و شناسه‌ها                                                    */
/* ========================================================================== */

function CodesContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-stone-200 p-5">
        <div className="flex items-start gap-3">
          <span className="grid place-items-center h-10 w-10 rounded-xl bg-teal-50 text-teal-700 shrink-0">
            <Barcode className="h-5 w-5" />
          </span>
          <p className="text-sm text-stone-600 leading-7">
            در نظام مالیاتی و سامانه مودیان ایران، چند نوع کد و شناسه به‌طور همزمان استفاده می‌شوند. در ادامه ساختار و کاربرد هر یک توضیح داده شده است.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {CODE_TYPES.map((c) => (
          <div key={c.title} className="bg-white rounded-2xl border border-stone-200 p-5 hover:border-teal-300 hover:shadow-md transition-all">
            <div className="flex items-start justify-between gap-2 mb-3">
              <h3 className="font-bold text-stone-900 text-sm">{c.title}</h3>
              <Badge className="bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-100 px-2 py-0.5 rounded-full text-[9px] font-bold whitespace-nowrap shrink-0">
                {c.color === "teal" ? "الزامی" : c.color === "amber" ? "خاص" : c.color === "rose" ? "استاندارد" : "شناسایی"}
              </Badge>
            </div>
            <p className="text-xs text-stone-600 leading-6 mb-3">{c.desc}</p>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <span className="text-stone-500 shrink-0">ساختار:</span>
                <span className="text-stone-800 font-medium" dir="ltr">{c.structure}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-stone-500 shrink-0">کاربرد:</span>
                <span className="text-stone-800">{c.useCase}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ExternalLinks
        links={[
          { label: "پایگاه اینتاکد (intamedia.ir)", href: "https://www.intamedia.ir" },
          { label: "سامانه استعلام شناسه ملی", href: "https://ilenc.ssaa.ir" },
          { label: "سامانه مودیان", href: "https://www.ehdaie.tax.gov.ir" },
        ]}
      />
    </div>
  );
}

/* ========================================================================== */
/*  تب چهارم — ارقام سالانه                                                    */
/* ========================================================================== */

function AnnualFiguresContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-stone-200 p-5">
        <div className="flex items-start gap-3">
          <span className="grid place-items-center h-10 w-10 rounded-xl bg-teal-50 text-teal-700 shrink-0">
            <CalendarDays className="h-5 w-5" />
          </span>
          <p className="text-sm text-stone-600 leading-7">
            ارقام سالانه بر اساس قانون بودجه ۱۴۰۵، مصوبات شورای عالی کار و بخشنامه‌های جاری سازمان امور مالیاتی تنظیم شده‌اند. این ارقام مبنای محاسبات ابزارهای رایگان سایت هستند.
          </p>
        </div>
      </div>

      {/* پله‌های مالیات حقوق ۱۴۰۵ */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-100 bg-teal-50/40">
          <h2 className="font-bold text-stone-900 text-base flex items-center gap-2">
            <Calculator className="h-5 w-5 text-teal-600" />
            پله‌های مالیات حقوق ۱۴۰۵ (ماده ۸۴ + تبصره ۱۲)
          </h2>
          <p className="text-xs text-stone-500 mt-1">ماهانه — معافیت ۴۰ میلیون تومان</p>
        </div>
        <div className="divide-y divide-stone-100">
          {SALARY_BRACKETS_1405.map((row, i) => (
            <div key={i} className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-stone-50/40">
              <div className="flex-1">
                <div className="text-sm text-stone-800">{row.label}</div>
                {row.note && <div className="text-[10px] text-stone-500 mt-0.5">{row.note}</div>}
              </div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tabular-nums border whitespace-nowrap ${
                row.value === "۰٪"
                  ? "bg-teal-50 text-teal-700 border-teal-100"
                  : "bg-stone-100 text-stone-800 border-stone-200"
              }`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* پله‌های مالیات عملکرد ۱۴۰۵ */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-100 bg-teal-50/40">
          <h2 className="font-bold text-stone-900 text-base flex items-center gap-2">
            <Calculator className="h-5 w-5 text-teal-600" />
            پله‌های مالیات عملکرد اشخاص حقیقی ۱۴۰۵ (ماده ۱۳۱)
          </h2>
          <p className="text-xs text-stone-500 mt-1">سالانه — معافیت ماده ۱۰۱</p>
        </div>
        <div className="divide-y divide-stone-100">
          {INCOME_BRACKETS_1405.map((row, i) => (
            <div key={i} className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-stone-50/40">
              <div className="flex-1">
                <div className="text-sm text-stone-800">{row.label}</div>
                {row.note && <div className="text-[10px] text-stone-500 mt-0.5">{row.note}</div>}
              </div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tabular-nums border whitespace-nowrap ${
                row.value === "۰٪"
                  ? "bg-teal-50 text-teal-700 border-teal-100"
                  : "bg-stone-100 text-stone-800 border-stone-200"
              }`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ارقام کلیدی ۱۴۰۵ */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-100 bg-stone-50/50">
          <h2 className="font-bold text-stone-900 text-base flex items-center gap-2">
            <Info className="h-5 w-5 text-teal-600" />
            ارقام کلیدی سال ۱۴۰۵
          </h2>
        </div>
        <div className="divide-y divide-stone-100">
          {ANNUAL_FIGURES_1405.map((row, i) => (
            <div key={i} className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-stone-50/40">
              <div className="flex-1">
                <div className="text-sm text-stone-800">{row.label}</div>
                {row.note && <div className="text-[10px] text-stone-500 mt-0.5">{row.note}</div>}
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold tabular-nums border border-teal-100 whitespace-nowrap">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ExternalLinks
        links={[
          { label: "قانون بودجه ۱۴۰۵ (مرکز پژوهش‌ها)", href: "https://rc.majlis.ir/fa/law/show/165224651" },
          { label: "مصوبات شورای عالی کار", href: "https://www.mcla.gov.ir/news/category/8" },
          { label: "ارقام سالانه سازمان امور مالیاتی", href: "https://www.tax.gov.ir/statistics" },
        ]}
      />
    </div>
  );
}

/* ========================================================================== */
/*  لینک‌های رسمی                                                              */
/* ========================================================================== */

function ExternalLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="rounded-2xl bg-stone-50 border border-stone-200 p-5">
      <div className="text-xs font-bold text-stone-700 mb-3 flex items-center gap-1.5">
        <ExternalLink className="h-4 w-4 text-teal-600" />
        منابع رسمی
      </div>
      <div className="grid sm:grid-cols-2 gap-2">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-stone-700 hover:text-teal-700 hover:bg-white rounded-lg px-3 py-2 transition-colors border border-transparent hover:border-stone-200"
          >
            <span className="flex-1">{l.label}</span>
            <ExternalLink className="h-3 w-3 shrink-0 text-stone-400" />
          </a>
        ))}
      </div>
    </div>
  );
}
