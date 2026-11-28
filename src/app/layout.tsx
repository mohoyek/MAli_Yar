import type { Metadata } from "next";
import { Vazirmatn, Markazi_Text, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/lib/theme-context";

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

export const metadata: Metadata = {
  title: "مالی‌یار | شرکت حسابداری و مالیاتی",
  description:
    "شرکت حسابداری و مالیاتی مالی‌یار؛ خدمات حسابداری، مالیاتی، بیمه و مشاوره همراه با ابزارهای رایگان محاسبه مالیات حقوق، حقوق و دستمزد، مقایسه مالیات عملکرد و ماده ۱۰۰ و راس‌گیری چک.",
  keywords: [
    "شرکت حسابداری",
    "خدمات مالیاتی",
    "مشاوره مالیاتی",
    "محاسبه مالیات حقوق",
    "حقوق و دستمزد",
    "مقایسه اظهارنامه و تبصره ۱۰۰",
    "راس‌گیری چک",
    "ابزار مالیاتی",
  ],
  authors: [{ name: "مالی‌یار" }],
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
      <body className="antialiased bg-stone-50 text-stone-900 transition-colors duration-300">
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
