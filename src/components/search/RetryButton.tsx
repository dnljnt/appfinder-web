"use client";

import { useRouter } from "next/navigation";

export function RetryButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.refresh()}
      className="inline-flex items-center justify-center h-11 sm:h-10 px-5 rounded-full blue-grad text-white text-[14px] leading-[20px] font-semibold hover:brightness-95 transition-[filter] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
    >
      Coba lagi
    </button>
  );
}
