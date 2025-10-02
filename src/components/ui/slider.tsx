import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-[3px] w-full grow overflow-hidden rounded-full bg-[#E5E5E5]">
      <SliderPrimitive.Range className="absolute h-full bg-black" />
    </SliderPrimitive.Track>
    {/* Render two thumbs for a range slider */}
    {/* Custom thumb: black outer, white inner circle */}
    <SliderPrimitive.Thumb className="relative h-4 w-4 rounded-full bg-black border-2 border-black shadow transition-colors focus:outline-none active:outline-none disabled:pointer-events-none disabled:opacity-50 flex items-center justify-center">
      <span className="block h-2 w-2 rounded-full bg-white" />
    </SliderPrimitive.Thumb>
    <SliderPrimitive.Thumb className="relative h-4 w-4 rounded-full bg-black border-2 border-black shadow transition-colors focus:outline-none active:outline-none disabled:pointer-events-none disabled:opacity-50 flex items-center justify-center">
      <span className="block h-2 w-2 rounded-full bg-white" />
    </SliderPrimitive.Thumb>
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
