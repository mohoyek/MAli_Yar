import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "امین تراز حساب — شرکت حسابداری و مالیاتی";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0c0a09 0%, #1c1917 50%, #0d9488 100%)",
          color: "#f5f5f4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              background: "linear-gradient(135deg, #0d9488, #115e59)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 50,
            }}
          >
            ⚖
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, fontWeight: 900, color: "#f5f5f4" }}>
              امین تراز حساب
            </div>
            <div style={{ fontSize: 22, color: "#a8a29e", marginTop: 4 }}>
              مشاوره مالیاتی و حسابداری
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.2,
            color: "#f5f5f4",
            maxWidth: 900,
          }}
        >
          مالیات و حسابداری کسب‌وکار شما،
          <br />
          ساده، دقیق و قابل دفاع
        </div>

        <div
          style={{
            marginTop: 40,
            fontSize: 24,
            color: "#a8a29e",
            maxWidth: 800,
            lineHeight: 1.6,
          }}
        >
          اظهارنامه عملکرد و ارزش افزوده، مقایسه مالیات تبصره ۱۰۰، محاسبه حقوق،
          اینتاکد و مرجع قوانین — همه رایگان.
        </div>

        <div
          style={{
            marginTop: 60,
            display: "flex",
            gap: 16,
            fontSize: 20,
            color: "#5eead4",
          }}
        >
          <span>amintaraz.ir</span>
        </div>
      </div>
    ),
    size
  );
}
