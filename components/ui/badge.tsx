import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  tone = "paper",
  ...props
}: ComponentProps<"span"> & { tone?: "paper" | "seal" | "pass" | "warn" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-0.5 text-[11px] tracking-wide",
        tone === "paper" && "border-[#ddd4c6] bg-[#fbf8f3] text-[#6e675e]",
        tone === "seal" && "border-[#8f2d2a] bg-[#8f2d2a] text-[#fbf8f3]",
        tone === "pass" && "border-[#1d6b4a] bg-[#e7f3ec] text-[#1d6b4a]",
        tone === "warn" && "border-[#8a5a12] bg-[#f8efd8] text-[#8a5a12]",
        className,
      )}
      {...props}
    />
  );
}
