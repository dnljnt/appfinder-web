"use client";

import { useState } from "react";
import { m } from "motion/react";

type AppIconProps = {
  src: string;
  name: string;
};

export function AppIcon({ src, name }: AppIconProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="relative size-16 shrink-0 rounded-[22%] overflow-hidden bg-secondary text-blue-deep flex items-center justify-center text-[24px] font-semibold select-none">
      <span aria-hidden="true">{initial}</span>

      {src && !failed && (
        <m.img
          src={src}
          alt={name}
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className="absolute inset-0 size-16 object-cover"
        />
      )}
    </div>
  );
}
