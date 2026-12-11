import Link from "next/link";
import {
  Camera,
  HeartPulse,
  Languages,
  Map,
  ScanLine,
  Search,
  Wallet,
} from "lucide-react";
import { SearchField } from "@/components/search/SearchField";
import { ExampleQueries } from "@/components/search/ExampleQueries";
import { Footer } from "@/components/Footer";

const FLOATING_PILLS = [
  { label: "Keuangan", Icon: Wallet, rotate: "-rotate-6", offset: "translate-x-4" },
  { label: "Peta offline", Icon: Map, rotate: "rotate-3", offset: "translate-x-12 -translate-y-1" },
  { label: "Scan dokumen", Icon: ScanLine, rotate: "-rotate-3", offset: "-translate-x-2" },
  { label: "Belajar bahasa", Icon: Languages, rotate: "rotate-6", offset: "translate-x-10" },
  { label: "Kesehatan", Icon: HeartPulse, rotate: "-rotate-2", offset: "translate-x-0" },
  { label: "Foto & video", Icon: Camera, rotate: "rotate-3", offset: "translate-x-2" },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <header className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 h-[72px] flex items-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[10px]"
        >
          <span
            aria-hidden="true"
            className="size-9 rounded-[10px] blue-grad text-white flex items-center justify-center shrink-0"
          >
            <Search className="size-5" strokeWidth={1.75} />
          </span>
          <span className="text-[18px] leading-[24px] font-semibold tracking-[-0.02em] text-foreground">
            AppFinder
          </span>
        </Link>
      </header>

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pb-12 flex flex-col gap-8">
        <section className="relative overflow-hidden rounded-[36px] hero-panel p-6 sm:p-12">
          <div className="grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] gap-8 items-center">
            <div className="flex flex-col gap-6 min-w-0">
              <h1 className="tracking-[-0.03em]">
                <span className="block text-[34px] leading-[38px] sm:text-[52px] sm:leading-[56px] font-semibold text-white">
                  Tidak tahu nama aplikasinya?
                </span>
                <span className="block font-serif italic font-normal text-[36px] leading-[38px] sm:text-[56px] sm:leading-[56px] text-[#BCD0FF] mt-1">
                  Ceritakan saja kebutuhanmu.
                </span>
              </h1>

              <div className="max-w-[600px]">
                <SearchField variant="home" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hidden md:flex relative flex-wrap items-center justify-center gap-3 py-4 pointer-events-none select-none"
            >
              <div className="absolute inset-4 rounded-full bg-[#4B83FF]/35 blur-3xl" />
              {FLOATING_PILLS.map(({ label, Icon, rotate, offset }) => (
                <div
                  key={label}
                  className={[
                    "relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/12 border border-white/28 backdrop-blur-[8px] text-white text-[14px] leading-[20px] font-medium",
                    rotate,
                    offset,
                  ].join(" ")}
                >
                  <Icon className="size-4 shrink-0" strokeWidth={1.75} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ExampleQueries heading="Coba contoh kebutuhan" />
      </main>

      <Footer withBorder={false} />
    </div>
  );
}
