import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-border py-6 mt-auto">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 flex justify-end">
        <Link
          href="/privasi"
          className="text-[13px] leading-[18px] text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[3px]"
        >
          Kebijakan privasi
        </Link>
      </div>
    </footer>
  );
}
