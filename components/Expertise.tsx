"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BrainCircuit, Check, Code2, Database, Network, ShieldCheck, Zap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const icons = [Code2, BrainCircuit, ShieldCheck, Network, Database];
const colors = ["#4B74FF", "#9B7BFF", "#FF9565", "#6B7CFF", "#30C8B8"];

export default function Expertise() {
  const { t } = usePrefs();
  const [active, setActive] = useState(0);
  const items = t.expertise.items;
  const current = items[active];
  const Icon = icons[active % icons.length];
  const color = colors[active % colors.length];

  return <section id="expertise" className="section-padding bg-page">
    <div className="section-container">
      <SectionHeading eyebrow={t.expertise.eyebrow} title={t.expertise.title} subtitle={t.expertise.subtitle}/>
      <div className="mt-14 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <div role="tablist" aria-orientation="vertical" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {items.map((domain, index) => {
            const TabIcon = icons[index % icons.length];
            const selected = index === active;
            return <button key={domain.title} type="button" role="tab" id={`exp-tab-${index}`} aria-selected={selected} aria-controls="exp-panel" onClick={() => setActive(index)} className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${selected ? "border-transparent bg-surface shadow-[var(--shadow-md)]" : "border-line bg-surface/40 hover:border-brand/30 hover:bg-surface"}`}>
              <span className="text-xs font-bold tabular-nums text-muted-ink">{domain.number}</span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white" style={{background: colors[index % colors.length]}}><TabIcon size={19}/></span>
              <span className="min-w-0 flex-1"><span className="block text-sm font-bold leading-5 text-ink">{domain.title}</span><span className="mt-1 block truncate text-xs text-muted-ink">{domain.subtitle}</span></span>
              <ArrowUpRight size={16} className={`shrink-0 transition-transform ${selected ? "text-brand" : "text-muted-ink group-hover:-translate-y-0.5 group-hover:translate-x-0.5"}`}/>
            </button>;
          })}
        </div>
        <div id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${active}`} className="relative min-h-[28rem] overflow-hidden rounded-3xl bg-[#0B1033] p-7 text-white shadow-[var(--shadow-lg)] sm:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full opacity-25 blur-3xl" style={{background: color}}/>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.35) 1px,transparent 1px)",backgroundSize:"36px 36px"}}/>
          <AnimatePresence mode="wait"><motion.div key={active} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.22}} className="relative z-10">
            <div className="flex items-start justify-between gap-5"><div><span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/75"><span className="h-1.5 w-1.5 rounded-full" style={{background:color}}/>{current.subtitle}</span><h3 className="mt-5 max-w-2xl font-heading text-2xl font-bold leading-tight sm:text-3xl">{current.tagline}</h3></div><span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] sm:flex" style={{color}}><Icon size={27}/></span></div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">{current.features.map((feature,index)=><div key={feature} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.045] p-4"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{background:`${color}25`,color}}><Check size={14}/></span><span className="text-sm leading-6 text-white/80">{feature}</span></div>)}</div>
            <div className="mt-6 flex gap-3 rounded-2xl border p-5" style={{borderColor:`${color}55`,background:`${color}16`}}><Zap size={19} className="mt-0.5 shrink-0" style={{color}}/><p className="text-sm font-medium leading-6 text-white">{current.impact}</p></div>
          </motion.div></AnimatePresence>
          <div className="pointer-events-none absolute bottom-4 right-6 select-none font-heading text-8xl font-black text-white/[0.035]">{items[active].number}</div>
        </div>
      </div>
    </div>
  </section>;
}
