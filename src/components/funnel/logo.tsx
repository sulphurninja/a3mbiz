import Image from "next/image";
import { cn } from "cn";

/** A3M wordmark (red A, graphite 3M) followed by the "Biz" product name. */
export function Logo({ className, tone = "onDark" }: { className?: string; tone?: "onDark" | "onLight" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src="/a3m-logo.webp" alt="A3M" width={256} height={89} priority className="h-7 w-auto" />
      <span
        className={cn(
          "border-l pl-2.5 font-display text-[17px] font-semibold tracking-[-0.01em]",
          tone === "onDark" ? "border-white/20 text-white" : "border-black/15 text-[#120e10]",
        )}
      >
        Biz
      </span>
    </span>
  );
}
