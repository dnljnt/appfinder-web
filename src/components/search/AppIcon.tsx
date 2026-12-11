"use client";

import { useState } from "react";

type AppIconProps = {
  src: string;
  name: string;
};

export function AppIcon({ src, name }: AppIconProps) {
  const [failed, setFailed] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  if (!src || failed) {
    return (
      <div
        aria-hidden="true"
        className="size-16 shrink-0 rounded-[22%] bg-secondary text-blue-deep flex items-center justify-center text-[24px] font-semibold select-none"
      >
        {initial}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      width={64}
      height={64}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="size-16 shrink-0 rounded-[22%] object-cover bg-muted"
    />
  );
}
