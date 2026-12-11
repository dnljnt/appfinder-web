import Link from "next/link";
import { SearchField } from "@/components/search/SearchField";
import { ExampleQueries } from "@/components/search/ExampleQueries";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-full flex flex-col">
      <header className="w-full max-w-[720px] mx-auto px-4 sm:px-6 pt-8 pb-4">
        <Link
          href="/"
          className="inline-block text-[16px] leading-[24px] font-semibold tracking-[-0.02em] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[3px]"
        >
          AppFinder
        </Link>
      </header>

      <main className="flex-1 w-full max-w-[720px] mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-16 flex flex-col gap-8">
        <h1 className="text-[34px] leading-[38px] sm:text-[48px] sm:leading-[52px] font-semibold tracking-[-0.035em] text-foreground max-w-[18ch]">
          Tidak tahu nama aplikasinya? Ceritakan saja kebutuhanmu.
        </h1>

        <SearchField variant="home" />

        <div className="pt-2">
          <ExampleQueries />
        </div>
      </main>

      <Footer />
    </div>
  );
}
