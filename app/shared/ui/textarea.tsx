import type { ComponentProps } from "react";

import { cn } from "~/shared/lib/cn";

/** The multi-line sibling of Input: same look, and it grows vertically only when the user drags it. */
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-24 w-full resize-y rounded-xl border border-line bg-plum px-3.5 py-2.5 text-fg transition-colors placeholder:text-muted/70",
        "focus:border-lilac focus:outline-none disabled:opacity-60 aria-invalid:border-danger",
        className,
      )}
      {...props}
    />
  );
}
