import { ViewTransition } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { HomeHero } from "@/components/home/HomeHero";
import { ExampleQueries } from "@/components/search/ExampleQueries";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <header className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 h-[72px] flex items-center">
        <ViewTransition name="logo">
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
        </ViewTransition>
      </header>

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pb-12 flex flex-col gap-8">
        <HomeHero />
        <ExampleQueries heading="Coba contoh kebutuhan" />
      </main>

      <Footer withBorder={false} />
    </div>
  );
}
