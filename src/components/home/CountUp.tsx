import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CountUpProps {
  to: number;
  /** Text after the number, e.g. "+" */
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

/**
 * Counts from 0 to `to` the first time it scrolls into view.
 * Screen readers get the final value only; reduced-motion users see it immediately.
 */
const CountUp = ({ to, suffix = "", prefix = "", duration = 1.8, className }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, prefersReducedMotion, to, duration]);

  const final = `${prefix}${to.toLocaleString("en-US")}${suffix}`;

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span className="sr-only">{final}</span>
      <span aria-hidden="true">
        {prefix}
        {value.toLocaleString("en-US")}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
