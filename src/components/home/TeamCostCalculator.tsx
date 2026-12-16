import { useEffect, useState } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import SpotlightCard from "@/components/home/SpotlightCard";
import { STARTING_HOURLY_RATE_USD } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const HOURS_OPTIONS = [20, 30, 40] as const;
const WEEKS_PER_YEAR = 52;

/** A number that springs smoothly to each new value. */
const AnimatedValue = ({ value, format, className }: { value: number; format: (v: number) => string; className?: string }) => {
  const prefersReducedMotion = useReducedMotion();
  const spring = useSpring(value, { stiffness: 140, damping: 24 });
  const text = useTransform(spring, (v) => format(v));

  useEffect(() => {
    if (prefersReducedMotion) spring.jump(value);
    else spring.set(value);
  }, [value, spring, prefersReducedMotion]);

  return (
    <span className={cn("tabular-nums", className)}>
      <span className="sr-only">{format(value)}</span>
      <motion.span aria-hidden="true">{text}</motion.span>
    </span>
  );
};

const TeamCostCalculator = () => {
  const [teamSize, setTeamSize] = useState(5);
  const [hours, setHours] = useState<(typeof HOURS_OPTIONS)[number]>(40);
  const [currentRate, setCurrentRate] = useState(35);
  const prefersReducedMotion = useReducedMotion();

  const yearlyHours = teamSize * hours * WEEKS_PER_YEAR;
  const costToday = yearlyHours * currentRate;
  const costWithUs = yearlyHours * STARTING_HOURLY_RATE_USD;
  const savings = Math.max(0, costToday - costWithUs);
  const savingsPct = costToday > 0 ? Math.round((savings / costToday) * 100) : 0;
  const ratio = costToday > 0 ? Math.min(1, costWithUs / costToday) : 1;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="team-calculator" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-green)/0.14),transparent)] blur-3xl"
      />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green-light">
            Team cost calculator
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground text-balance sm:text-5xl">
            See what your team could cost with E-Africa
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            Move the sliders to compare your current hiring cost with our starting rate. Vetting,
            contracts and payroll are included.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          {/* Controls */}
          <SpotlightCard className="p-7 sm:p-9">
            <div className="space-y-10">
              <div>
                <div className="flex items-baseline justify-between">
                  <p id="calc-team-label" className="text-sm font-medium text-foreground">
                    Team size
                  </p>
                  <span className="font-heading text-2xl font-bold tabular-nums text-foreground">
                    {teamSize} {teamSize === 1 ? "person" : "people"}
                  </span>
                </div>
                <Slider
                  thumbLabel="Team size"
                  className="mt-5"
                  min={1}
                  max={50}
                  step={1}
                  value={[teamSize]}
                  onValueChange={([v]) => setTeamSize(v)}
                />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>1</span>
                  <span>50</span>
                </div>
              </div>

              <div>
                <p id="calc-hours-label" className="text-sm font-medium text-foreground">
                  Hours per week, each
                </p>
                <div
                  role="radiogroup"
                  aria-labelledby="calc-hours-label"
                  className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-white/[0.07] bg-black/30 p-1"
                >
                  {HOURS_OPTIONS.map((h) => (
                    <button
                      key={h}
                      type="button"
                      role="radio"
                      aria-checked={hours === h}
                      onClick={() => setHours(h)}
                      className={cn(
                        "relative rounded-lg py-2.5 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        hours === h ? "text-white" : "text-white/50 hover:text-white/80",
                      )}
                    >
                      {hours === h && (
                        <motion.span
                          layoutId="calc-hours-pill"
                          className="absolute inset-0 rounded-lg bg-brand-green"
                          transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative">{h} hrs</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <p id="calc-rate-label" className="text-sm font-medium text-foreground">
                    What a hire costs you today
                  </p>
                  <span className="font-heading text-2xl font-bold tabular-nums text-foreground">
                    ${currentRate}
                    <span className="text-sm font-medium text-muted-foreground">/hr</span>
                  </span>
                </div>
                <Slider
                  thumbLabel="What a hire costs you today, US dollars per hour"
                  className="mt-5"
                  min={15}
                  max={100}
                  step={1}
                  value={[currentRate]}
                  onValueChange={([v]) => setCurrentRate(v)}
                />
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Salary plus taxes, benefits and overhead. Set it to match your market.
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Results */}
          <SpotlightCard className="flex flex-col p-7 sm:p-9">
            <div className="flex flex-1 flex-col">
              <p className="text-sm font-medium text-muted-foreground">Estimated yearly savings</p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <AnimatedValue
                  value={savings}
                  format={(v) => usd.format(v)}
                  className="font-heading text-5xl font-bold tracking-[-0.03em] text-white sm:text-6xl"
                />
                {savings > 0 && (
                  <span className="rounded-lg bg-brand-green/20 px-2.5 py-1 text-sm font-semibold text-brand-green-light">
                    {savingsPct}% less
                  </span>
                )}
              </div>

              <div className="mt-10 space-y-6">
                <div>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-white/70">Your current cost</span>
                    <AnimatedValue value={costToday} format={(v) => usd.format(v)} className="font-semibold text-white" />
                  </div>
                  <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-white/[0.05]">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-white/25 to-white/40" />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-white/70">With E-Africa, from ${STARTING_HOURLY_RATE_USD}/hr</span>
                    <AnimatedValue value={costWithUs} format={(v) => usd.format(v)} className="font-semibold text-brand-green-light" />
                  </div>
                  <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-white/[0.05]">
                    <motion.div
                      className="h-full w-full origin-left rounded-full bg-gradient-to-r from-brand-green to-brand-green-light shadow-[0_0_20px_hsl(var(--brand-green)/0.6)]"
                      initial={false}
                      animate={{ scaleX: ratio }}
                      transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 22 }}
                    />
                  </div>
                </div>
              </div>

              {savings === 0 && (
                <p className="mt-6 text-sm text-muted-foreground">
                  At this rate the gain is in vetting, payroll and retention rather than cost.
                </p>
              )}

              <div className="mt-auto pt-10">
                <Button
                  variant="brand"
                  size="lg"
                  onClick={() => scrollTo("contact-form")}
                  className="group h-12 w-full rounded-xl text-[15px] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto sm:px-7"
                >
                  Get your exact quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <p className="mt-4 flex gap-2 text-xs leading-relaxed text-muted-foreground">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Estimate only, based on {WEEKS_PER_YEAR} weeks a year at our starting rate of $
                  {STARTING_HOURLY_RATE_USD}/hr per professional. Your quote depends on role, seniority and
                  team size.
                </p>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default TeamCostCalculator;
