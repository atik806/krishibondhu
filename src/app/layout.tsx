import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { DemoProvider } from "@/components/tour/DemoProvider";
import { TourBar } from "@/components/tour/TourBar";

const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KrishiBondhu · কৃষিবন্ধু · A digital companion for farmers",
  description:
    "Round 1 static mockup for Aethermind 2026 (Category 2.1 Agriculture). Offline Bangla crop-disease diagnosis, IPM-first treatment, weather-smart spray advice and village outbreak alerts. All data shown is sample data.",
};

export const viewport: Viewport = {
  themeColor: "#14532d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${hind.variable} ${inter.variable} antialiased`}>
        <LanguageProvider>
          <DemoProvider>
            {children}
            <TourBar />
          </DemoProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
