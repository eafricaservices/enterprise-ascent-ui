import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Loader2, MapPin, Languages, ArrowRight, FileCheck2, Globe2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Illustrative profiles that show how vetting works. They are labelled "Sample" in the UI.
const candidates = [
  {
    initials: "AN",
    name: "Amaka N.",
    role: "Customer Success Lead",
    location: "Lagos, Nigeria",
    languages: "English C1 · French B2",
    english: "C1",
    match: "Customer support team · US SaaS company",
    hue: "from-emerald-400 to-emerald-700",
  },
  {
    initials: "KB",
    name: "Kwame B.",
    role: "Sales Development Rep",
    location: "Accra, Ghana",
    languages: "English C2",
    english: "C2",
    match: "Outbound sales pod · UK fintech",
    hue: "from-amber-400 to-orange-700",
  },
  {
    initials: "WK",
    name: "Wanjiru K.",
    role: "Executive Assistant",
    location: "Nairobi, Kenya",
    languages: "English C1 · Swahili",
    english: "C1",
    match: "Founder's office · Canadian startup",
    hue: "from-sky-400 to-indigo-700",
  },
];

const checks = (english: string) => [
  { label: "CV screened", result: "Done" },
  { label: "English assessment", result: english },
  { label: "Role skills test", result: "Passed" },
  { label: "Video introduction", result: "Reviewed" },
  { label: "Client interview", result: "Finalist" },
];

const STEP_MS = 850;
const HOLD_MS = 2800;

const HeroConsole = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(prefersReducedMotion ? 5 : 0);

  const candidate = candidates[index];
  const rows = checks(candidate.english);
  const done = step >= rows.length;

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(rows.length);
      return;
    }
    if (!inView) return;
    const t = window.setTimeout(
      () => {
        if (done) {
          setIndex((i) => (i + 1) % candidates.length);
          setStep(0);
        } else {
          setStep((s) => s + 1);
        }
      },
      done ? HOLD_MS : step === 0 ? 500 : STEP_MS,
    );
    return () => window.clearTimeout(t);
  }, [step, done, inView, prefersReducedMotion, rows.length]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[460px]">
      {/* Glow behind the console */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 rounded-[3rem] bg-[radial-gradient(closest-side,hsl(var(--brand-green)/0.35),transparent)] blur-2xl"
      />

      <div
        className="relative z-10 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,hsl(0_0%_10%/0.92),hsl(0_0%_6%/0.95))] shadow-[0_40px_120px_-30px_hsl(var(--brand-green)/0.45),0_1px_0_0_hsl(0_0%_100%/0.06)_inset] backdrop-blur-xl"
        role="img"
        aria-label="Example of how E-Africa vets a candidate: CV screening, English assessment, role skills test, video introduction and client interview, then a match with a client team."
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-white/90">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-green-light opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green-light" />
            </span>
            Vetting pipeline
          </div>
          <span className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] font-medium text-white/50">
            Sample profile
          </span>
        </div>

        <div className="p-5 sm:p-6" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={candidate.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Candidate */}
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-base font-bold text-white shadow-lg",
                    candidate.hue,
                  )}
                >
                  {candidate.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-heading text-lg font-bold text-white">{candidate.name}</p>
                  <p className="truncate text-sm text-white/60">{candidate.role}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-white/45">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {candidate.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Languages className="h-3 w-3" />
                      {candidate.languages}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-6 flex items-center justify-between text-xs">
                <span className="font-medium text-white/50">
                  {done ? "Vetting complete" : `Step ${Math.min(step + 1, rows.length)} of ${rows.length}`}
                </span>
                <span className="tabular-nums font-semibold text-white/70">
                  {Math.round((Math.min(step, rows.length) / rows.length) * 100)}%
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-brand-green to-brand-green-light"
                  initial={false}
                  animate={{ scaleX: Math.min(step, rows.length) / rows.length }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Checks */}
              <ul className="mt-5 space-y-1.5">
                {rows.map((row, i) => {
                  const state = i < step ? "done" : i === step ? "active" : "pending";
                  return (
                    <li
                      key={row.label}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300",
                        state === "active" && "bg-white/[0.04]",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-all duration-300",
                          state === "done" && "border-transparent bg-brand-green text-white",
                          state === "active" && "border-brand-green-light/50 text-brand-green-light",
                          state === "pending" && "border-white/10 text-transparent",
                        )}
                      >
                        {state === "done" && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                        {state === "active" && <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" />}
                      </span>
                      <span
                        className={cn(
                          "flex-1 text-sm transition-colors duration-300",
                          state === "pending" ? "text-white/35" : "text-white/85",
                        )}
                      >
                        {row.label}
                      </span>
                      <AnimatePresence>
                        {state === "done" && (
                          <motion.span
                            initial={prefersReducedMotion ? false : { opacity: 0, x: 6 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-xs font-semibold text-brand-green-light"
                          >
                            {row.result}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>

              {/* Outcome */}
              <div className="mt-5 h-[68px]">
                <AnimatePresence mode="wait">
                  {done ? (
                    <motion.div
                      key="matched"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      className="flex h-full items-center gap-3 rounded-2xl border border-brand-green-light/30 bg-brand-green/15 px-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-green text-white shadow-lg shadow-brand-green/40">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand-green-light">
                          Matched
                        </p>
                        <p className="truncate text-sm text-white/85">{candidate.match}</p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex h-full items-center rounded-2xl border border-dashed border-white/10 px-4 text-sm text-white/40"
                    >
                      Matching to a client team after vetting…
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* What comes with every hire */}
      <ul className="relative z-10 mt-4 flex flex-wrap justify-center gap-2 text-xs font-medium text-white/75">
        <li className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 backdrop-blur-md">
          <FileCheck2 className="h-3.5 w-3.5 text-brand-green-light" />
          Contracts &amp; payroll handled
        </li>
        <li className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 backdrop-blur-md">
          <Globe2 className="h-3.5 w-3.5 text-accent" />
          6 business languages
        </li>
      </ul>
    </div>
  );
};

export default HeroConsole;
