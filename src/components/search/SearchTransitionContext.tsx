"use client";

import {
  createContext,
  useContext,
  useTransition,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

type SearchTransitionContextValue = {
  isPending: boolean;
  navigate: (url: string, options?: { scroll?: boolean }) => void;
};

const SearchTransitionContext = createContext<SearchTransitionContextValue | null>(
  null
);

export function SearchTransitionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function navigate(url: string, options?: { scroll?: boolean }) {
    startTransition(() => {
      router.push(url, options);
    });
  }

  return (
    <SearchTransitionContext.Provider value={{ isPending, navigate }}>
      {children}
    </SearchTransitionContext.Provider>
  );
}

export function useSearchNavigation() {
  const ctx = useContext(SearchTransitionContext);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  if (ctx) return ctx;

  return {
    isPending,
    navigate: (url: string, options?: { scroll?: boolean }) => {
      startTransition(() => {
        router.push(url, options);
      });
    },
  };
}
