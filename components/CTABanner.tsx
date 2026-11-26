"use client";

import { Send } from "lucide-react";

import { WHATSAPP_LINK } from "@/lib/constants";
import { usePrefs } from "@/components/Preferences";

function Target() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="h-24 w-24 sm:h-28 sm:w-28">
      <circle cx="60" cy="64" r="46" fill="#1E2A78" />
      <circle cx="60" cy="64" r="36" fill="#E8ECFF" />
      <circle cx="60" cy="64" r="26" fill="#2F6BFF" />
      <circle cx="60" cy="64" r="16" fill="#E8ECFF" />
      <circle cx="60" cy="64" r="8" fill="#FF7A3D" />
      <path d="M60 64 L98 22" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M98 22 l2 -14 l8 8 l-10 6 z" fill="#5CE1FF" />
    </svg>
  );
}

export default function CTABanner() {
  const { t } = usePrefs();

  return (
    <section aria-label={t.ctaBanner.title} className="bg-page py-6">
      <div className="section-container">
        <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-3xl bg-[#0B1033] px-8 py-10 text-center md:flex-row md:justify-between md:px-12 md:text-left">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 top-0 h-56 w-56 rounded-full bg-[#2F6BFF]/30 blur-[80px]"
          />

          <div className="relative flex flex-col items-center gap-6 md:flex-row">
            <Target />
            <div>
              <p className="font-heading text-2xl font-bold text-white sm:text-3xl">
                {t.ctaBanner.lineA}
              </p>
              <p className="font-heading text-2xl font-bold text-[#6FA8FF] sm:text-3xl">
                {t.ctaBanner.lineB}
              </p>
              <p className="mt-2 text-sm text-white/70">{t.ctaBanner.lineC}</p>
            </div>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn relative shrink-0 border border-white/15 bg-white/10 px-8 text-white backdrop-blur hover:bg-white/20"
          >
            {t.ctaBanner.talk}
            <Send size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
