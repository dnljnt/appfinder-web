import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { MotionProvider } from "@/components/MotionProvider";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  title: "AppFinder — Cari aplikasi berdasarkan kebutuhanmu",
  description:
    "Temukan aplikasi Play Store dan App Store dengan mendeskripsikan kebutuhanmu dalam bahasa Indonesia atau Inggris.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={cn(
        "antialiased",
        geistSans.variable,
        instrumentSerif.variable,
        "font-sans"
      )}
    >
      <body className="min-h-dvh flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
