"use client";

import * as SliderPrimitive from "@radix-ui/react-slider";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Slider({
  className,
  ...props
}: ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      className={cn("relative flex w-full touch-none items-center select-none", className)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-[2px] w-full grow bg-[#d9d0c3]">
        <SliderPrimitive.Range className="absolute h-full bg-[#8f2d2a]" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label="粗糙度"
        className="block size-4 rounded-full border border-[#1c1915] bg-[#fbf8f3] shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f2d2a]"
      />
    </SliderPrimitive.Root>
  );
}
