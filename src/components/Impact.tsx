import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Impact = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grain relative overflow-hidden rounded-[2rem] bg-brand-green-dark px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-green-light)/0.7),transparent)] blur-2xl" />
            <div className="absolute -bottom-40 -right-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-red)/0.45),transparent)] blur-3xl" />
            <div className="grid-fade absolute inset-0 opacity-70" />
          </div>

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="font-heading text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white text-balance sm:text-5xl">
              Ready to build your global team - or start your remote career?
            </h2>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-xl bg-white px-7 text-[15px] font-semibold text-brand-green-dark shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 active:scale-[0.98]"
              >
                <a href="#contact-form">
                  Talk to hiring team
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-xl border-white/40 bg-transparent px-7 text-[15px] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white active:scale-[0.98]"
              >
                <a href="#job-seekers-how-it-works">Join talent pool</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;
