import React from "react";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";

export function TextHover() {
  return (
    <div className="h-[20rem] flex items-center justify-center dark:bg-black">
      <TextHoverEffect text="CodeSnip" />
    </div>
  );
}
