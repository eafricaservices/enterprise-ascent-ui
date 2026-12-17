import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Users, Zap, Target, Briefcase, ArrowRight, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import SpotlightCard from "@/components/home/SpotlightCard";
import { cn } from "@/lib/utils";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  highlight?: string;
  roles: string[];
  className: string;
};

const services: Service[] = [
  {
    icon: Users,
    title: "Customer Experience",
    description:
      "Support specialists, success managers, call center agents, technical support - ideal for customer service and outsourcing",
    highlight: "customer service and outsourcing",
    roles: ["Support specialists", "Success managers", "Call center agents", "Technical support"],
    className: "lg:col-span-4",
  },
  {
    icon: Briefcase,
    title: "Operations & Admin",
    description:
      "Virtual assistants, executive assistants, operations coordinators, project managers - hire remote virtual assistant talent here",
    highlight: "hire remote virtual assistant",
    roles: ["Virtual assistants", "Executive assistants", "Ops coordinators", "Project managers"],
    className: "lg:col-span-2",
  },
  {
    icon: Target,
    title: "Sales & Revenue",
    description: "SDRs, lead gen specialists, account executives, cold calling specialists",
    roles: ["SDRs", "Lead gen", "Account executives", "Cold calling"],
    className: "lg:col-span-2",
  },
  {
    icon: Zap,
    title: "Technology & Creative",
    description: "Software developers, data analysts, digital marketers, video editors",
    roles: ["Developers", "Data analysts", "Digital marketers", "Video editors"],
    className: "lg:col-span-2",
  },
];

const languages = ["English (C1)", "French", "Portuguese", "Spanish", "German", "Swahili"];

const coverage = [
  { label: "US Eastern", start: 13, end: 22 },
  { label: "UK", start: 8, end: 17 },
  { label: "Central Europe", start: 7, end: 16 },
];

const Description = ({ service }: { service: Service }) => {
  if (!service.highlight) return <>{service.description}</>;
  const [before, after] = service.description.split(service.highlight);
  return (
    <>
      {before}
      <strong className="font-medium text-foreground">{service.highlight}</strong>
      {after}
    </>
  );
};

/** Hours-of-day bars showing the client time zones teams can cover (shown in UTC). */
const CoverageVisual = () => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-black/30 p-5">
      <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        <span>Time-zone coverage</span>
        <span>UTC</span>
      </div>
      <div className="mt-4 space-y-3">
        {coverage.map((zone, i) => (
          <div key={zone.label} className="flex items-center gap-3">
            <span className="w-24 shrink-0 text-xs text-white/60">{zone.label}</span>
            <div className="relative h-2.5 flex-1 rounded-full bg-white/[0.05]">
              <motion.div
                className="absolute inset-y-0 origin-left rounded-full bg-gradient-to-r from-brand-green to-brand-green-light"
                style={{ left: `${(zone.start / 24) * 100}%`, width: `${((zone.end - zone.start) / 24) * 100}%` }}
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between pl-[108px] text-[10px] tabular-nums text-white/55">
        <span>00</span>
        <span>06</span>
        <span>12</span>
        <span>18</span>
        <span>24</span>
      </div>
    </div>
  );
};

const LanguagesCard = () => {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % languages.length), 1600);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <SpotlightCard className="flex flex-col p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Multilingual</p>
      <h3 className="mt-3 font-heading text-xl font-bold text-foreground">6 business languages</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Perfect for <strong className="font-medium text-foreground">bilingual remote customer service jobs</strong>.
      </p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Languages">
        {languages.map((lang, i) => (
          <li
            key={lang}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-sm transition-all duration-500",
              i === active
                ? "border-brand-green-light/50 bg-brand-green/20 text-white"
                : "border-white/[0.07] bg-white/[0.02] text-white/55",
            )}
          >
            {lang}
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
};

const WhatWeDo = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const item = (i: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="employers-core-services" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div {...item(0)} className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green-light">
              What we place
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground text-balance sm:text-5xl lg:text-6xl">
              Global talent solutions, built for remote teams
            </h2>
            <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              We provide remote-ready professionals across key business functions. Whether you need to
              outsource customer support, hire remote virtual assistant roles, or scale your sales team,
              we deliver.
            </p>
          </motion.div>
          <motion.div {...item(1)}>
            <Button
              variant="brand"
              size="lg"
              onClick={() => scrollTo("contact")}
              className="group h-12 rounded-xl px-6 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Talk to hiring team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        <h3 className="sr-only">Service categories</h3>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, i) => {
            const featured = i === 0;
            return (
              <motion.div key={service.title} {...item(i + 1)} className={cn("sm:col-span-2", !featured && "sm:col-span-1", service.className)}>
                <SpotlightCard className={cn("group h-full p-7", featured && "grid gap-8 md:grid-cols-2 md:items-center")}>
                  <div className="flex h-full flex-col">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-gradient-to-br from-brand-green/30 to-transparent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <service.icon className="h-5 w-5 text-brand-green-light" />
                    </div>
                    <h4 className={cn("mt-6 font-heading font-bold text-foreground", featured ? "text-2xl" : "text-xl")}>
                      {service.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                      <Description service={service} />
                    </p>

                    {/* Roles: slide in on hover for mouse users, always shown on touch */}
                    <ul
                      className="mt-auto flex flex-wrap gap-1.5 pt-6 transition-all duration-500 [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-40 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100"
                      aria-label={`${service.title} roles`}
                    >
                      {service.roles.map((role) => (
                        <li
                          key={role}
                          className="rounded-md bg-white/[0.05] px-2.5 py-1 text-xs text-white/70"
                        >
                          {role}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {featured && <CoverageVisual />}
                </SpotlightCard>
              </motion.div>
            );
          })}

          <motion.div {...item(5)} className="sm:col-span-1 lg:col-span-2 [&>*]:h-full">
            <LanguagesCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
