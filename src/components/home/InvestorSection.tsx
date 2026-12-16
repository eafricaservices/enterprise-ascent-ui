import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, GraduationCap, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import CountUp from "@/components/home/CountUp";
import SpotlightCard from "@/components/home/SpotlightCard";
import { STARTING_HOURLY_RATE_USD } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const INVESTOR_EMAIL = "info@eafricaservices.com";

// Company figures already published elsewhere on the site. Update here as they grow.
const traction = [
  { value: 500, suffix: "+", label: "Professionals placed" },
  { value: 100, suffix: "+", label: "Companies served" },
  { value: 1000, suffix: "+", label: "Professionals in the talent pool" },
  { value: 25, suffix: "+", label: "African talent markets" },
  { value: 6, suffix: "", label: "Business languages" },
];

const model = [
  {
    icon: Building2,
    title: "Employers",
    body: `Talent-as-a-Service: vetted professionals from $${STARTING_HOURLY_RATE_USD}/hr, with contracts, payroll and support included. Teams scale from 10 to 1,000+.`,
  },
  {
    icon: Users2,
    title: "Professionals",
    body: "A growing talent pool, plus career products like the Remote Job Starter Pack that prepare candidates for international roles.",
  },
  {
    icon: GraduationCap,
    title: "Training",
    body: "The E-Amplify training framework readies professionals for global teams before they are placed.",
  },
];

const InvestorSection = () => {
  const prefersReducedMotion = useReducedMotion();
  const reveal = (i: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="about" className="grain relative overflow-hidden bg-[hsl(150_20%_4%)] py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-green)/0.25),transparent)] blur-3xl" />
        <div className="grid-fade absolute inset-0 opacity-60" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <motion.div {...reveal(0)}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              For investors &amp; partners
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-white text-balance sm:text-5xl lg:text-[3.6rem]">
              Building the infrastructure for Africa&apos;s remote workforce
            </h2>
          </motion.div>
          <motion.div {...reveal(1)} className="space-y-4 text-base leading-relaxed text-white/60 text-pretty sm:text-lg">
            <p>
              E-Africa Services is a Talent-as-a-Service company. Instead of operating like a freelancer
              marketplace, we run end-to-end workforce infrastructure: sourcing, vetting, training,
              onboarding and operational continuity for distributed teams.
            </p>
            <p className="text-white/80">
              <strong className="font-semibold text-white">More than staffing.</strong> We are
              infrastructure.
            </p>
          </motion.div>
        </div>

        {/* Traction */}
        <motion.dl
          {...reveal(2)}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-6 lg:grid-cols-5"
        >
          {traction.map((t, i) => (
            <div
              key={t.label}
              className={cn(
                "flex flex-col-reverse justify-end gap-2 bg-[hsl(150_16%_5%)] p-6 sm:p-8 lg:col-span-1",
                // Fill every row: 2 | 2 | 1 wide on phones, 3 then 2 on tablets, 5 across on desktop
                i === traction.length - 1 && "col-span-2",
                i < 3 ? "sm:col-span-2" : "sm:col-span-3",
              )}
            >
              <dt className="text-sm text-white/50">{t.label}</dt>
              <dd className="font-heading text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                <CountUp to={t.value} suffix={t.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.6fr]">
          {/* Why now */}
          <motion.div {...reveal(3)}>
            <SpotlightCard className="flex h-full flex-col justify-between bg-gradient-to-br from-brand-green/25 via-[hsl(0_0%_7%)] to-[hsl(0_0%_7%)] p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green-light">Why now</p>
                <p className="mt-5 font-heading text-6xl font-bold tracking-[-0.04em] text-white">
                  1 in 4
                </p>
                <p className="mt-3 max-w-[34ch] text-base leading-relaxed text-white/70">
                  people on Earth will live in Africa by 2050, the youngest and fastest-growing workforce of
                  any region.
                </p>
              </div>
              <p className="mt-8 text-xs text-white/35">Source: UN World Population Prospects</p>
            </SpotlightCard>
          </motion.div>

          {/* Business model */}
          <motion.div {...reveal(4)}>
            <SpotlightCard className="h-full p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">How we grow</p>
              <ul className="mt-6 grid gap-6 md:grid-cols-3">
                {model.map((m) => (
                  <li key={m.title}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03]">
                      <m.icon className="h-5 w-5 text-brand-green-light" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-white">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{m.body}</p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          {...reveal(5)}
          className="mt-4 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-heading text-xl font-bold text-white">Interested in what we&apos;re building?</p>
            <p className="mt-1 text-sm text-white/55">
              Led by Cofounder and CEO Clinton Imemeh. Reach out about investment or partnership.
            </p>
          </div>
          <Button
            asChild
            variant="brand"
            size="lg"
            className="group h-12 shrink-0 rounded-xl px-7 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <a href={`mailto:${INVESTOR_EMAIL}?subject=${encodeURIComponent("Investor enquiry")}`}>
              Talk to the founders
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestorSection;
