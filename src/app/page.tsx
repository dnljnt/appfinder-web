import Link from "next/link";
import { SearchField } from "@/components/search/SearchField";
import { ExampleQueries } from "@/components/search/ExampleQueries";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-[760px] mx-auto px-4 sm:px-6 pt-12 pb-16">
        <Link
          href="/"
          className="text-[18px] leading-[24px] font-semibold tracking-[-0.02em] text-foreground mb-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[4px]"
        >
          AppFinder
        </Link>

        <h1 className="text-center text-balance text-[36px] leading-[40px] sm:text-[56px] sm:leading-[60px] font-semibold tracking-[-0.04em] mb-8">
          <span className="block text-foreground">
            Tidak tahu nama aplikasinya?
          </span>
          <span className="block text-ink-soft">
            Ceritakan saja kebutuhanmu.
          </span>
        </h1>

        <div className="w-full max-w-[640px]">
          <SearchField variant="home" />
        </div>

        <div className="w-full mt-8">
          <ExampleQueries />
        </div>
      </main>

      <Footer withBorder={false} />
    </div>
  );
}
