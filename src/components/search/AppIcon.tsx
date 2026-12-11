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
        className="size-14 shrink-0 rounded-[22%] bg-accent text-foreground flex items-center justify-center text-[22px] font-semibold select-none"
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
      width={56}
      height={56}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="size-14 shrink-0 rounded-[22%] object-cover bg-muted"
    />
  );
}
