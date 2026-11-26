"use client";

import Image from "next/image";
import clsx from "clsx";
import { usePrefs } from "./Preferences";

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  const { theme } = usePrefs();

  const logoSrc = theme === "dark" ? "/sombre.png" : "/zala.png";

  return (
    <span
      className={clsx(
        "inline-flex items-center select-none",
        className
      )}
    >
      <Image
        src={logoSrc}
        alt="Zala Tech"
        width={220}
        height={75}
        priority
        className="h-9 w-auto object-contain transition-opacity duration-300 sm:h-10"
      />
    </span>
  );
}