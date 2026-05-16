import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TMGuru — AI Brand Names Powered by Numerology",
  description:
    "Generate cosmically aligned brand names using your birthdate numerology and AI. Built for founders who believe in the power of numbers.",
  keywords: [
    "brand name generator",
    "numerology",
    "AI branding",
    "startup names",
    "life path number",
  ],
  authors: [{ name: "TMGuru" }],
  openGraph: {
    title: "TMGuru — AI Brand Names Powered by Numerology",
    description: "Generate brand names aligned with your numerology energy",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#7C3AED" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <head />
      <body className={poppins.variable} suppressHydrationWarning>
        <style>{`
          @keyframes betaPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(124, 58, 237, 0); }
            50% { box-shadow: 0 0 12px 2px rgba(124, 58, 237, 0.5); }
          }
        `}</style>
        <div
          style={{
            position: "fixed",
            top: "12px",
            right: "16px",
            zIndex: 9999,
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "linear-gradient(135deg, #7C3AED, #EC4899)",
            color: "#fff",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "4px 10px",
            borderRadius: "999px",
            animation: "betaPulse 2s ease-in-out infinite",
          }}
          aria-label="Beta version v0.1"
        >
          <span>BETA Version</span>
          {/* <span style={{ opacity: 0.75 }}>v0.2</span> */}
        </div>
        <div className="aurora" aria-hidden="true" />
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
      </body>
    </html>
  );
}
