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
        className="size-[72px] shrink-0 rounded-[22%] bg-blue-tint text-foreground flex items-center justify-center text-[28px] font-semibold select-none"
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
      width={72}
      height={72}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="size-[72px] shrink-0 rounded-[22%] object-cover bg-muted"
    />
  );
}
