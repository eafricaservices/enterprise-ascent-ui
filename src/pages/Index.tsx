import Header from "@/components/Header";
import { usePageMeta } from "@/hooks/usePageMeta";
import Hero from "@/components/Hero";
import LogoCloud from "@/components/LogoCloud";
import TwoPathways from "@/components/TwoPathways";
import WhatWeDo from "@/components/WhatWeDo";
import HowItWorks from "@/components/HowItWorks";
import TalentPool from "@/components/TalentPool";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Impact from "@/components/Impact";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StarterPackPricing from "@/components/StarterPackPricing";
import TeamCostCalculator from "@/components/home/TeamCostCalculator";
import InvestorSection from "@/components/home/InvestorSection";

const Index = () => {
  usePageMeta({
    title: "E-Africa Services | Africa's Remote Work Infrastructure without Risk",
    description:
      "Hire fully vetted African remote professionals across Customer Success, Sales, IT, AI, Operations, Finance, Healthcare, and more. We recruit, vet, onboard, and manage exceptional talent—so you can scale with confidence. Powered by E-Amplify.",
    path: "/",
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <LogoCloud />
        <TwoPathways />
        <WhatWeDo />
        <TeamCostCalculator />
        <HowItWorks />
        <TalentPool />
        <StarterPackPricing />
        <Testimonials />
        <InvestorSection />
        <FAQ />
        <Impact />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
