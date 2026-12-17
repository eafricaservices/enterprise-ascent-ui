import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ClipboardList, UserCheck, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEP_MS = 6000;
const ease = [0.16, 1, 0.3, 1] as const;

const steps: { title: string; icon: typeof ClipboardList; body: ReactNode }[] = [
  {
    title: "Tell us your roles",
    icon: ClipboardList,
    body: (
      <>
        We blueprint role outcomes, team structure, language needs, and performance expectations. Many
        clients come to us to <strong className="font-semibold text-foreground">outsource customer support</strong>{" "}
        or <strong className="font-semibold text-foreground">hire a remote assistant</strong>.
      </>
    ),
  },
  {
    title: "We match & vet",
    icon: UserCheck,
    body: <>We handle sourcing, assessments, shortlisting, contracts, and payroll setup.</>,
  },
  {
    title: "Interview & onboard",
    icon: Rocket,
    body: <>You interview finalists. We handle onboarding, training, and ongoing support.</>,
  },
];

/* ── Step visuals ─────────────────────────────────────────────────────────── */

const Panel = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="rounded-3xl border border-white/10 bg-[linear-gradient(180deg,hsl(0_0%_10%),hsl(0_0%_6%))] p-6 shadow-[0_40px_100px_-40px_hsl(var(--brand-green)/0.5)] sm:p-8">
    <div className="mb-6 flex items-center justify-between">
      <span className="text-sm font-semibold text-white/90">{label}</span>
      <span className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-white/60">Example</span>
    </div>
    {children}
  </div>
);

const BriefVisual = () => (
  <Panel label="Role brief">
    <dl className="grid gap-3 sm:grid-cols-2">
      {[
        ["Role", "Customer Support Lead"],
        ["Team", "4 agents + 1 lead"],
        ["Languages", "English, French"],
        ["Hours", "US Eastern business hours"],
        ["Outcomes", "CSAT, first response time"],
        ["Start", "Within the month"],
      ].map(([k, v], i) => (
        <motion.div
          key={k}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease }}
          className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
        >
          <dt className="text-[11px] uppercase tracking-wider text-white/60">{k}</dt>
          <dd className="mt-1 text-sm font-medium text-white/90">{v}</dd>
        </motion.div>
      ))}
    </dl>
  </Panel>
);

const shortlist = [
  { initials: "AN", name: "Amaka N.", fit: 0.94, tag: "English C1 · French B2" },
  { initials: "TO", name: "Tunde O.", fit: 0.88, tag: "English C2" },
  { initials: "FM", name: "Fatou M.", fit: 0.85, tag: "English C1 · French C1" },
];

const MatchVisual = () => (
  <Panel label="Shortlist">
    <ul className="space-y-3">
      {shortlist.map((c, i) => (
        <motion.li
          key={c.name}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease }}
          className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green-light to-brand-green-dark text-sm font-bold text-white">
            {c.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm font-semibold text-white">{c.name}</p>
              <span className="text-xs font-semibold tabular-nums text-brand-green-light">
                {Math.round(c.fit * 100)}% fit
              </span>
            </div>
            <p className="truncate text-xs text-white/60">{c.tag}</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full origin-left rounded-full bg-gradient-to-r from-brand-green to-brand-green-light"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: c.fit }}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease }}
              />
            </div>
          </div>
        </motion.li>
      ))}
    </ul>
  </Panel>
);

const onboarding = [
  "Final interviews with your team",
  "Contracts signed",
  "Payroll set up",
  "E-Amplify training",
  "Ongoing support and check-ins",
];

const OnboardVisual = () => (
  <Panel label="Onboarding">
    <ul className="space-y-2.5">
      {onboarding.map((item, i) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 + i * 0.12, ease }}
          className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.25 + i * 0.12 }}
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-green text-white"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </motion.span>
          <span className="text-sm text-white/85">{item}</span>
        </motion.li>
      ))}
    </ul>
  </Panel>
);

const visuals = [BriefVisual, MatchVisual, OnboardVisual];

/* ── Section ──────────────────────────────────────────────────────────────── */

const HowItWorks = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-30% 0px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoplay = !prefersReducedMotion && inView && !paused;

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [active, autoplay]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const Visual = visuals[active];

  return (
    <section
      ref={sectionRef}
      id="employers-how-it-works"
      className="relative overflow-hidden border-y border-white/[0.05] bg-[hsl(150_12%_5%)] py-24 sm:py-32"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green-light">
              How it works
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground text-balance sm:text-5xl">
              How companies hire with E‑Africa
            </h2>

            <div
              role="tablist"
              aria-label="Hiring steps"
              aria-orientation="vertical"
              className="mt-10 space-y-2"
              onPointerEnter={() => setPaused(true)}
              onPointerLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              {steps.map((step, i) => {
                const selected = i === active;
                return (
                  <button
                    key={step.title}
                    type="button"
                    role="tab"
                    id={`hiw-tab-${i}`}
                    aria-selected={selected}
                    aria-controls="hiw-panel"
                    onClick={() => setActive(i)}
                    className={cn(
                      "group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      selected
                        ? "border-white/10 bg-white/[0.04]"
                        : "border-transparent hover:bg-white/[0.02]",
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300",
                          selected
                            ? "border-transparent bg-accent text-white shadow-lg shadow-accent/30"
                            : "border-white/10 text-white/50 group-hover:text-white/80",
                        )}
                      >
                        <step.icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold tabular-nums text-white/60">Step {i + 1}</p>
                        <p className={cn("mt-0.5 font-heading text-lg font-bold transition-colors", selected ? "text-white" : "text-white/60")}>
                          {step.title}
                        </p>
                        <div
                          className={cn(
                            "grid transition-all duration-500",
                            selected ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <p className="overflow-hidden text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                        </div>
                      </div>
                    </div>

                    {/* Autoplay progress */}
                    {selected && !prefersReducedMotion && (
                      <motion.span
                        key={`${active}-${autoplay}`}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-accent to-brand-green-light"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: autoplay ? 1 : 0 }}
                        transition={{ duration: autoplay ? STEP_MS / 1000 : 0.2, ease: "linear" }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <Button
              variant="brand"
              size="lg"
              onClick={() => scrollTo("contact")}
              className="group mt-10 h-12 rounded-xl px-7 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Start hiring
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div id="hiw-panel" role="tabpanel" aria-labelledby={`hiw-tab-${active}`} className="relative min-h-[420px]">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(closest-side,hsl(var(--brand-green)/0.18),transparent)] blur-2xl"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="relative"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.45, ease }}
              >
                <Visual />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
