"use client";

import { ViewTransition } from "react";
import { m, useReducedMotion } from "motion/react";
import {
  Camera,
  HeartPulse,
  Languages,
  Map,
  ScanLine,
  Wallet,
} from "lucide-react";
import { softSpring } from "@/lib/motion";
import { SearchField } from "@/components/search/SearchField";

const FLOATING_PILLS = [
  { label: "Keuangan", Icon: Wallet, rotate: -6, offset: "translate-x-4", duration: 6.4 },
  { label: "Peta offline", Icon: Map, rotate: 3, offset: "translate-x-10 -translate-y-1", duration: 7.2 },
  { label: "Scan dokumen", Icon: ScanLine, rotate: -3, offset: "-translate-x-2", duration: 6.8 },
  { label: "Belajar bahasa", Icon: Languages, rotate: 6, offset: "translate-x-8", duration: 7.6 },
  { label: "Kesehatan", Icon: HeartPulse, rotate: -2, offset: "translate-x-0", duration: 6.2 },
  { label: "Foto & video", Icon: Camera, rotate: 4, offset: "translate-x-2", duration: 7.4 },
] as const;

export function HomeHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] hero-panel p-6 sm:p-8 lg:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 items-center">
        <div className="flex flex-col gap-6 min-w-0">
          <h1 className="tracking-[-0.03em]">
            <m.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...softSpring, delay: 0 }}
              className="block text-[34px] leading-[38px] sm:text-[44px] sm:leading-[48px] lg:text-[52px] lg:leading-[56px] font-semibold text-white"
            >
              Tidak tahu nama aplikasinya?
            </m.span>
            <m.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...softSpring, delay: 0.06 }}
              className="block font-serif italic font-normal text-[36px] leading-[38px] sm:text-[48px] sm:leading-[50px] lg:text-[56px] lg:leading-[56px] text-[#BCD0FF] mt-1"
            >
              Ceritakan saja kebutuhanmu.
            </m.span>
          </h1>

          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...softSpring, delay: 0.12 }}
            className="max-w-[600px]"
          >
            <ViewTransition name="search-field">
              <div>
                <SearchField variant="home" />
              </div>
            </ViewTransition>
          </m.div>
        </div>

        <div
          aria-hidden="true"
          className="hidden lg:flex relative flex-wrap items-center justify-center gap-3 py-4 pointer-events-none select-none"
        >
          <div className="absolute inset-4 rounded-full bg-[#4B83FF]/35 blur-3xl" />
          {FLOATING_PILLS.map(({ label, Icon, rotate, offset, duration }, idx) => (
            <m.div
              key={label}
              initial={{ rotate }}
              animate={
                shouldReduceMotion
                  ? { rotate, y: 0 }
                  : { rotate, y: [0, -6, 0] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: {
                        duration,
                        delay: idx * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }
              }
              className={[
                "relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/12 border border-white/28 backdrop-blur-[8px] text-white text-[14px] leading-[20px] font-medium",
                offset,
              ].join(" ")}
            >
              <Icon className="size-4 shrink-0" strokeWidth={1.75} />
              <span>{label}</span>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
