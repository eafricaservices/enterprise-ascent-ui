import { forwardRef, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * A surface whose border and background glow follow the cursor.
 * The glow itself lives in the `.spotlight` utility in index.css; this only feeds it the pointer position.
 */
const SpotlightCard = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, onPointerMove, onPointerLeave, children, ...props }, ref) => {
    const handleMove = (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse") {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
        e.currentTarget.style.setProperty("--spot-opacity", "1");
      }
      onPointerMove?.(e);
    };

    const handleLeave = (e: PointerEvent<HTMLDivElement>) => {
      e.currentTarget.style.setProperty("--spot-opacity", "0");
      onPointerLeave?.(e);
    };

    return (
      <div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={cn(
          "spotlight rounded-3xl border border-white/[0.07] bg-[hsl(0_0%_7%)] shadow-[0_1px_0_0_hsl(0_0%_100%/0.04)_inset]",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
SpotlightCard.displayName = "SpotlightCard";

export default SpotlightCard;
