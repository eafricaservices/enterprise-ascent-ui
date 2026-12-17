import type { PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroConsole from "@/components/home/HeroConsole";
import CountUp from "@/components/home/CountUp";

const stats = [
  { value: 100, suffix: "+", label: "Companies served" },
  { value: 500, suffix: "+", label: "Professionals placed" },
  { value: 25, suffix: "+", label: "African countries" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  // Soft light that trails the cursor across the hero
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const x = useSpring(mouseX, { stiffness: 120, damping: 30 });
  const y = useSpring(mouseY, { stiffness: 120, damping: 30 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, hsl(var(--brand-green) / 0.16), transparent 65%)`;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.8, delay, ease },
        };

  // Headline and intro text are visible from the very first paint (they're the page's
  // Largest Contentful Paint); they only slide into place, so the page doesn't look slow.
  const revealText = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { y: 18 },
          animate: { y: 0 },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section
      id="home"
      data-header-contrast="dark"
      onPointerMove={handlePointerMove}
      className="grain relative flex min-h-[100dvh] items-center overflow-hidden bg-[hsl(150_20%_4%)] pt-28 pb-20 lg:pt-32"
    >
      {/* Background: brand glows, fading grid, cursor light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-green)/0.38),transparent)] blur-3xl" />
        <div className="absolute -bottom-56 right-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-red)/0.22),transparent)] blur-3xl" />
        <div className="grid-fade absolute inset-0" />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          {/* Copy */}
          <div className="max-w-2xl">
            <motion.div {...reveal(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3.5 text-[13px] font-medium text-white/80 backdrop-blur-sm">
                <span className="whitespace-nowrap rounded-full bg-brand-green px-2 py-0.5 text-[11px] font-semibold text-white">
                  Talent-as-a-Service
                </span>
                <span className="whitespace-nowrap">
                  <span className="hidden sm:inline">Africa&apos;s remote work infrastructure</span>
                  <span className="sm:hidden">Remote work infrastructure</span>
                </span>
              </span>
            </motion.div>

            <motion.h1
              {...revealText(0)}
              className="mt-7 font-heading text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-white text-balance sm:text-6xl lg:text-[4.25rem]"
            >
              Hire exceptional African talent you can actually{" "}
              <span className="relative whitespace-nowrap">
                <span className="bg-gradient-to-r from-brand-green-light via-emerald-300 to-brand-green-light bg-clip-text text-transparent">
                  trust.
                </span>
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-accent"
                >
                  <motion.path
                    d="M2 9 C 50 2, 120 2, 218 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.7, ease }}
                  />
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p {...revealText(0.04)} className="mt-7 text-lg font-medium text-white/80 sm:text-xl">
              Finding great people overseas shouldn&apos;t feel like a gamble.
            </motion.p>
            <motion.p {...revealText(0.08)} className="mt-3 max-w-[58ch] text-base leading-relaxed text-white/55 text-pretty sm:text-[17px]">
              At E-Africa, we help founders and growing teams hire vetted African professionals who
              communicate exceptionally, thrive in remote environments, and consistently deliver
              results—so you can scale your business with confidence.
            </motion.p>

            <motion.div {...reveal(0.3)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                variant="brand"
                size="lg"
                onClick={() => scrollTo("contact-form")}
                className="group h-12 rounded-xl px-7 text-[15px] shadow-[0_10px_40px_-10px_hsl(var(--brand-green)/0.9)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
              >
                Hire talent
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => scrollTo("job-seekers-how-it-works")}
                className="group h-12 rounded-xl border border-white/15 bg-white/[0.03] px-7 text-[15px] text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/10 hover:text-white active:translate-y-0 active:scale-[0.98]"
              >
                Find your next opportunity
                <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.dl
              {...reveal(0.4)}
              className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6"
            >
              {stats.map((s) => (
                <div key={s.label} className="px-4 first:pl-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dd>
                  <dd className="mt-1 text-xs text-white/50 sm:text-sm" aria-hidden="true">
                    {s.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Product view */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
            style={{ transformPerspective: 1200 }}
          >
            <HeroConsole />
          </motion.div>
        </div>
      </div>

      {/* Fade into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background"
      />
    </section>
  );
};

export default Hero;
