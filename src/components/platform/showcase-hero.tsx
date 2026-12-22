"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "cn";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, CornerDownLeft, Pause, Play, Search, Check } from "lucide-react";
import { industries, sectors } from "@/content/industries";
import { LivePreview, previewSpecs } from "@/components/platform/live-preview";

/**
 * Landing hero: the headline names the visitor's trade and flips in sync with the
 * live desk beside it, while AI-assistant cards report what the AI just did for that
 * business. "I run a…" jumps straight to the right desk.
 */

type ReelItem = { slug: string; noun: string; ai: [string, string]; win: [string, string] };

const reel: ReelItem[] = [
  { slug: "dental", noun: "dental clinic", ai: ["Filled 3 cancelled appointments from the waiting list", "Send cleaning reminders to 41 patients who are due?"], win: ["Chairs booked today", "94%"] },
  { slug: "textile", noun: "garment factory", ai: ["Moved 2 tailors to Line 2 so an order ships on time", "Order 14,000 m of seam tape from the supplier?"], win: ["Pieces stitched today", "1,842"] },
  { slug: "restaurant", noun: "restaurant", ai: ["Noticed paneer waste is 18% higher than normal", "Make 15% less paneer from tomorrow?"], win: ["Orders today", "1,214"] },
  { slug: "solar-epc", noun: "solar business", ai: ["Filed 6 subsidy forms before the deadline", "Book meter checks for 4 homes on Friday?"], win: ["Power made right now", "412 kW"] },
  { slug: "stone-yard", noun: "stone yard", ai: ["Called 12 dealers about ₹44 L they owe you", "Ask 3 dealers who are 90 days late to pay cash only?"], win: ["Money collected this week", "₹9.6 L"] },
  { slug: "jewellery", noun: "jewellery shop", ai: ["Counted every tray after closing. Nothing missing.", "Remind 28 customers about this month's savings scheme?"], win: ["Stock matched", "100%"] },
  { slug: "d2c", noun: "online brand", ai: ["Stopped 37 risky cash-on-delivery orders", "Pause the ad that costs ₹212 per sale?"], win: ["Orders per hour", "86"] },
  { slug: "fleet", noun: "transport business", ai: ["Spotted a diesel bill 40 L higher than usual", "Renew permits for 3 trucks expiring this week?"], win: ["Trucks on the road", "42 / 48"] },
  { slug: "courier", noun: "courier business", ai: ["Tried 63 failed deliveries again before 11 AM", "Hold pay for 2 riders who are short on cash?"], win: ["Delivered today", "4,812"] },
  { slug: "spice-export", noun: "export business", ai: ["Warned you a buyer's payment deadline is in 5 days", "Send 3 buyers today's new pepper price?"], win: ["Containers on the way", "9"] },
  { slug: "agency", noun: "marketing agency", ai: ["Spotted a client whose enquiries dropped 30% this week", "Send next week's 18 posts to clients for approval?"], win: ["Clients happy", "21 / 24"] },
  { slug: "auto-parts", noun: "auto parts business", ai: ["Matched 14 part numbers a buyer sent to your list", "Send the quality papers to the US buyer?"], win: ["Price requests open", "14"] },
];

function useReel(length: number, paused: boolean, ms = 5200) {
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % length), ms);
    return () => window.clearTimeout(t);
  }, [paused, index, length, ms]);
  return [index, setIndex] as const;
}

export function ShowcaseHero() {
  const [paused, setPaused] = React.useState(false);
  const [index, setIndex] = useReel(reel.length, paused);
  const item = reel[index];
  const industry = industries.find((i) => i.slug === item.slug)!;
  const spec = previewSpecs[item.slug];
  const step = (d: number) => setIndex((i) => (i + d + reel.length) % reel.length);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
      {/* ---------- Copy ---------- */}
      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[12.5px] font-medium text-white/75">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#5fd39a]/70" />
            <span className="relative h-2 w-2 rounded-full bg-[#5fd39a]" />
          </span>
          {industries.length} ready-made business apps · with a smart assistant
        </p>

        <h1 className="font-display mt-6 text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-[54px] lg:text-[58px]">
          Run your
          <span className="block whitespace-nowrap">
            <span className="relative inline-block align-bottom">
              <span key={item.noun} className="hero-word inline-block bg-gradient-to-r from-[#ff5157] via-[#e31e24] to-[#b89a6e] bg-clip-text pb-1 text-transparent">
                {item.noun}
              </span>
            </span>
          </span>
          <span className="block">from one simple screen.</span>
        </h1>

        <p className="mt-6 max-w-[33rem] text-[17px] leading-relaxed text-white/65 sm:text-[18px]">
          See your sales, money, stock and staff in one place. A smart assistant handles the reminders and follow-ups. You just say yes or no.
        </p>

        <IndustryJump className="mt-8" />

        <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-y border-white/10">
          {[
            [String(industries.length), "types of business"],
            [String(sectors.length), "industries"],
            ["0", "tech skills needed"],
          ].map(([n, l]) => (
            <div key={l} className="px-4 py-4 first:pl-0">
              <dt className="font-display text-[30px] font-semibold leading-none tracking-tight text-white tabular-nums">{n}</dt>
              <dd className="mt-1.5 text-[12.5px] text-white/50">{l}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ---------- Live desk stage ---------- */}
      <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-10 -z-10 rounded-[48px] opacity-70 blur-3xl transition-[background] duration-1000"
          style={{ background: `radial-gradient(55% 55% at 55% 45%, ${spec.accent}55, transparent 70%)` }}
        />

        <div className="rounded-[20px] border border-white/10 bg-white/[0.04] p-2 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur">
          <div className="flex items-center gap-3 px-2.5 pb-2 pt-1">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-2 truncate rounded-md bg-black/30 px-2.5 py-1 font-mono text-[11.5px] text-white/55">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5fd39a]" />
              biz.thea3m.com/industries/<span className="text-white/90">{item.slug}</span>
            </span>
            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/35 sm:inline">Live</span>
          </div>
          <Link href={`/industries/${item.slug}`} className="group relative block overflow-hidden rounded-[13px]">
            <LivePreview slug={item.slug} speed={900} />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-black/70 to-transparent pb-4 pt-12 text-[13px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
              Try the {item.noun} app <ArrowUpRight className="ml-1 h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Agent activity: one task finished, one waiting on the owner */}
        <div key={`ai-${item.slug}`} className="pointer-events-none absolute -left-4 bottom-20 hidden w-[272px] space-y-2 sm:block lg:-left-14">
          {item.ai.map((line, i) => {
            const done = i === 0;
            return (
              <div
                key={line}
                className="hero-toast rounded-[12px] border border-white/10 bg-[#120e10]/92 p-3 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md"
                style={{ animationDelay: `${500 + i * 900}ms` }}
              >
                <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                  {done ? (
                    <>
                      <Check className="h-3 w-3 text-[#5fd39a]" strokeWidth={3} />
                      <span className="text-[#5fd39a]">Done for you</span>
                    </>
                  ) : (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c9ab7c]" />
                      <span className="text-[#c9ab7c]">Waiting for your OK</span>
                    </>
                  )}
                  <span className="ml-auto font-mono normal-case tracking-normal text-white/30">{done ? "09:41" : "09:42"}</span>
                </p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-white/85">{line}</p>
                {!done && (
                  <p className="mt-2.5 flex gap-1.5">
                    <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0a0809]">Yes, do it</span>
                    <span className="rounded-md border border-white/12 px-2.5 py-1 text-[11px] font-medium text-white/60">Let me check</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Headline number for this desk */}
        <div
          key={`win-${item.slug}`}
          className="hero-toast pointer-events-none absolute -top-7 right-4 hidden rounded-[14px] border border-white/10 bg-white px-4 py-3 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.7)] sm:block lg:-right-6"
          style={{ animationDelay: "1600ms" }}
        >
          <p className="text-[11.5px] font-medium text-[#6b6163]">{item.win[0]}</p>
          <p className="font-display text-[26px] font-semibold leading-tight tracking-tight tabular-nums" style={{ color: spec.accent }}>
            {item.win[1]}
          </p>
        </div>

        {/* Reel controls */}
        <div className="mt-10 flex items-center gap-3">
          <button type="button" onClick={() => step(-1)} aria-label="Previous industry" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-white/80 hover:bg-white/10">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13.5px] text-white/50">
              <span className="font-semibold text-white">{industry.name}</span> · {industry.company}, {industry.city}
            </p>
            <div className="mt-2 flex gap-1">
              {reel.map((r, i) => (
                <button key={r.slug} type="button" aria-label={r.noun} onClick={() => setIndex(i)} className="h-1 flex-1 overflow-hidden rounded-full bg-white/12">
                  <span className={cn("block h-full rounded-full bg-gradient-to-r from-[#e31e24] to-[#b89a6e]", i < index ? "w-full" : i === index ? (paused ? "w-1/2" : "hero-progress") : "w-0")} />
                </button>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play" : "Pause"} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-white/80 hover:bg-white/10">
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next industry" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-white/80 hover:bg-white/10">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- "I run a…" industry jump ---------------- */

export function IndustryJump({ className, autoFocus }: { className?: string; autoFocus?: boolean }) {
  const router = useRouter();
  const [q, setQ] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [cursor, setCursor] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const needle = q.trim().toLowerCase();
  const matches = needle
    ? industries
        .filter((i) => `${i.name} ${i.sector} ${i.signature} ${i.summary}`.toLowerCase().includes(needle))
        .sort((a, b) => Number(b.name.toLowerCase().includes(needle)) - Number(a.name.toLowerCase().includes(needle)))
        .slice(0, 6)
    : [];
  const safe = Math.min(cursor, Math.max(0, matches.length - 1));

  React.useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  function go(slug?: string) {
    if (slug) router.push(`/industries/${slug}`);
    else document.getElementById("industries")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div ref={ref} className={cn("relative max-w-[34rem]", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go(matches[safe]?.slug);
        }}
        className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] p-1.5 pl-5 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)] backdrop-blur transition-colors focus-within:border-[#c9ab7c]/60 focus-within:bg-white/[0.09]"
      >
        <span className="shrink-0 text-[15px] text-white/50">I run a</span>
        <input
          id="industry-jump"
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setCursor(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setCursor((c) => Math.min(matches.length - 1, c + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setCursor((c) => Math.max(0, c - 1));
            } else if (e.key === "Escape") setOpen(false);
          }}
          placeholder="clinic, shop, factory…"
          aria-label="Your type of business"
          role="combobox"
          aria-autocomplete="list"
          aria-controls="industry-jump-list"
          aria-expanded={open && matches.length > 0}
          className="h-11 min-w-0 flex-1 bg-transparent text-[15px] font-medium text-white outline-none placeholder:text-white/30"
        />
        <button type="submit" className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-[#0a0809] transition-transform hover:-translate-y-0.5">
          {matches.length ? "Show me" : `See all ${industries.length}`} <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {open && matches.length > 0 && (
        <ul id="industry-jump-list" role="listbox" className="lp-in absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#120e10] p-1.5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]">
          {matches.map((m, i) => (
            <li key={m.slug} role="option" aria-selected={i === safe}>
              <button
                type="button"
                onMouseMove={() => setCursor(i)}
                onClick={() => go(m.slug)}
                className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left", i === safe && "bg-white/[0.07]")}
              >
                <span className="h-3 w-3 shrink-0 rounded-[4px]" style={{ background: `linear-gradient(135deg, ${m.swatch[0]} 50%, ${m.swatch[1]} 50%)` }} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-medium text-white">{m.name}</span>
                  <span className="block truncate text-[12px] text-white/45">
                    {m.signature} · {m.company}, {m.city}
                  </span>
                </span>
                {i === safe && <CornerDownLeft className="h-3.5 w-3.5 text-white/40" />}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 flex items-center gap-1.5 pl-5 text-[12.5px] text-white/40">
        <Search className="h-3.5 w-3.5" /> Try typing “clinic”, “shop”, “hotel” or “school”
      </p>
    </div>
  );
}
