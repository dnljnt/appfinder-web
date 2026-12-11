"use client";

import { useRouter } from "next/navigation";

export function RetryButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.refresh()}
      className="inline-flex items-center justify-center h-10 px-4 rounded-[8px] border border-input bg-secondary text-secondary-foreground text-[14px] leading-[20px] font-medium hover:bg-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
    >
      Coba lagi
    </button>
  );
}
