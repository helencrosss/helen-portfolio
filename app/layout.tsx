import type { Metadata } from "next";
import { Funnel_Display } from "next/font/google";
import "./globals.css";

const funnelDisplay = Funnel_Display({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-funnel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Helen Cross · Mercadotecnia Estratégica",
  description: "Portafolio profesional de Helen Cross, egresada de Mercadotecnia Estratégica.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={funnelDisplay.variable}>
      <body style={{ fontFamily: "var(--font-funnel), 'Inter', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
