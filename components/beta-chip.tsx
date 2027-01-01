import type { HTMLAttributes } from "react";

/** The one spelling of "this is beta" in the docs: deplo.build's chip. */
export function BetaChip({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-fd-border bg-black px-3 py-1 text-xs font-medium text-white ${className}`}
      {...props}
    >
      Beta
    </span>
  );
}
