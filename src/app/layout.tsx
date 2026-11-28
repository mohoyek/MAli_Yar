import type { Metadata, Viewport } from "next";
import { Vazirmatn, Markazi_Text, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/lib/theme-context";
import { SITE } from "@/lib/site-config";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
  weight: ["400", "500", "700", "900"],
});

const markazi = Markazi_Text({
  subsets: ["arabic", "latin"],
  variable: "--font-markazi",
  display: "swap",
  weight: ["400", "500", "700"],
});

const noto = Noto_Naskh_Arabic({
  subsets: ["arabic", "latin"],
  variable: "--font-noto",
  display: "swap",
  weight: ["400", "500", "700"],
});

const SITE_URL = SITE.url;
const SITE_NAME = SITE.name;
const SITE_TITLE = "امین تراز حساب | شرکت حسابداری و مالیاتی";
const SITE_DESCRIPTION =
  "شرکت حسابداری و مالیاتی امین تراز حساب؛ خدمات تخصصی حسابداری، مالیاتی، بیمه و مشاوره مالیاتی همراه با ابزارهای رایگان محاسبه مالیات حقوق، حقوق و دستمزد، اظهارنامه عملکرد و ارزش افزوده، مقایسه مالیات عملکرد و ماده ۱۰۰ و راس‌گیری چک.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "شرکت حسابداری",
    "حسابداری مالیاتی",
    "خدمات مالیاتی",
    "مشاوره مالیاتی",
    "اظهارنامه عملکرد",
    "اظهارنامه ارزش افزوده",
    "محاسبه مالیات حقوق",
    "محاسبه حقوق و دستمزد",
    "مقایسه مالیات عملکرد و ماده ۱۰۰",
    "راس‌گیری چک",
    "ابزار مالیاتی رایگان",
    "اینتاکد",
    "ضریب سود فعالیت",
    "پله‌های مالیاتی ماده ۱۳۱",
    "معافیت ماده ۱۰۱",
    "مالیات بر ارزش افزوده",
    "سامانه مودیان",
    "قانون مالیات‌های مستقیم",
    "قانون کار",
    "تأمین اجتماعی",
    "امین تراز حساب",
    "حسابداری تهران",
    "حسابداری ایرانیان",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Business/Finance",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "fa-IR": SITE_URL,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "امین تراز حساب — شرکت حسابداری و مالیاتی",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@amintaraz",
    creator: "@amintaraz",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "GOOGLE_SITE_VERIFICATION_CODE",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0d9488" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "Amin Taraz Hesab",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      description:
        "شرکت حسابداری و مالیاتی امین تراز حساب — خدمات تخصصی حسابداری، مالیاتی، بیمه و مشاوره همراه با ابزارهای رایگان محاسبه مالیاتی.",
      foundingDate: "1384",
      areaServed: "IR",
      knowsLanguage: ["fa", "en"],
      email: SITE.contact.email,
      ...(SITE.contact.phoneIntl ? { telephone: SITE.contact.phoneIntl } : {}),
      ...(SITE.contact.addressShort
        ? {
            address: {
              "@type": "PostalAddress",
              addressCountry: "IR",
              addressLocality: SITE.contact.city,
              streetAddress: SITE.contact.addressShort,
            },
          }
        : {}),
      sameAs: [
        "https://www.instagram.com/amintaraz",
        "https://www.linkedin.com/company/amintaraz",
        "https://t.me/amintaraz",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "fa-IR",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: SITE_NAME,
      image: `${SITE_URL}/og-image.png`,
      url: SITE_URL,
      ...(SITE.contact.phoneIntl ? { telephone: SITE.contact.phoneIntl } : {}),
      priceRange: "$$",
      address: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: { "@type": "Country", name: "ایران" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "خدمات امین تراز حساب",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "خدمات مالیاتی",
              description:
                "تهیه و ارسال اظهارنامه‌های مالیاتی، پیگیری پرونده‌ها و رسیدگی به اعتراضات مالیاتی شخصی و شرکتی.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "خدمات حسابداری",
              description:
                "انجام حسابداری ماهانه، تدوین صورت‌های مالی، حسابداری مالیاتی و سامانه مودیان برای کسب‌وکارها.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "خدمات بیمه تأمین اجتماعی",
              description:
                "محاسبه و ارسال لیست بیمه، مفاصاحساب ماده ۳۸، رسیدگی به اعتراضات سازمان تأمین اجتماعی.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "مشاوره و وکیل مالیاتی",
              description:
                "اعتراض به تشخیص مالیات، دفاع در کمیسیون‌های مالیاتی و دیوان عدالت اداری با وکیل تخصصی.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "برای دریافت مشاوره از امین تراز حساب از کجا شروع کنم؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "از فرم تماس همین صفحه یا شماره تلفن شرکت استفاده کنید؛ کارشناسان ما پس از بررسی اولیه، جلسه مشاوره (حضوری یا آنلاین) هماهنگ می‌کنند.",
          },
        },
        {
          "@type": "Question",
          name: "ابزارهای محاسبه رایگان هستند؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "بله؛ ابزارهای محاسبه‌گر این سایت (شبیه‌ساز اظهارنامه عملکرد و ارزش افزوده، مقایسه مالیات عملکرد و ماده ۱۰۰، مالیات حقوق، حقوق و دستمزد و راس‌گیری چک) رایگان و بدون نیاز به ثبت‌نام در دسترس هستند.",
          },
        },
        {
          "@type": "Question",
          name: "ارقام و نرخ‌های محاسبه‌گرها تا چه حد دقیق هستند؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "نرخ‌ها بر اساس قانون بودجه ۱۴۰۵ و بخشنامه‌های جاری تنظیم شده‌اند. با این حال نتیجه یک برآورد آموزشی است و برای پرونده واقعی باید با کارشناس پرونده بررسی شود.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${markazi.variable} ${noto.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-stone-50 text-stone-900 transition-colors duration-300">
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
