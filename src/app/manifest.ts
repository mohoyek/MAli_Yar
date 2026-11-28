import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "امین تراز حساب — شرکت حسابداری و مالیاتی",
    short_name: "امین تراز حساب",
    description:
      "شرکت حسابداری و مالیاتی امین تراز حساب؛ خدمات حسابداری، مالیاتی، بیمه و مشاوره همراه با ابزارهای رایگان محاسبه مالیاتی.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#0c0a09",
    theme_color: "#0d9488",
    dir: "rtl",
    lang: "fa-IR",
    categories: ["business", "finance", "productivity"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
    shortcuts: [
      {
        name: "ابزارهای رایگان محاسبه",
        short_name: "ابزارها",
        description: "محاسبه‌ی مالیات حقوق، حقوق و دستمزد، اظهارنامه عملکرد و ارزش افزوده",
        url: "/#tools",
      },
      {
        name: "قوانین، کدها و ارقام",
        short_name: "قوانین",
        description: "مرجع قوانین مالیاتی، کار و بیمه، کدها و ارقام سالانه",
        url: "/#laws",
      },
      {
        name: "تماس و مشاوره",
        short_name: "تماس",
        description: "درخواست مشاوره رایگان با کارشناسان امین تراز حساب",
        url: "/#contact",
      },
    ],
  };
}
