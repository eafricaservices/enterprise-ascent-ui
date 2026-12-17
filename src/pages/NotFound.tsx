import { Link } from "react-router-dom";
import { ArrowLeft, Briefcase, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/usePageMeta";

const NotFound = () => {
  usePageMeta({
    title: "Page not found | E-Africa Services",
    path: typeof window !== "undefined" ? window.location.pathname : "/",
    noindex: true,
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="grain relative flex min-h-[80dvh] items-center overflow-hidden bg-[hsl(150_20%_4%)] pt-24">
        <div aria-hidden="true" className="grid-fade pointer-events-none absolute inset-0" />
        <div className="container relative z-10 mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green-light">404</p>
          <h1 className="mt-4 max-w-2xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white text-balance sm:text-6xl">
            This page doesn&apos;t exist
          </h1>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-white/65 sm:text-lg">
            The link may be old or mistyped. Here are the most useful places to go next.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="brand" size="lg" className="h-12 rounded-xl px-6">
              <Link to="/">
                <ArrowLeft className="h-4 w-4" />
                Back to home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 rounded-xl border-white/15 bg-transparent px-6 text-white hover:bg-white/5 hover:text-white">
              <Link to="/pricing">
                <Briefcase className="h-4 w-4" />
                Hiring plans
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 rounded-xl border-white/15 bg-transparent px-6 text-white hover:bg-white/5 hover:text-white">
              <Link to="/#job-seekers-how-it-works">
                <Users className="h-4 w-4" />
                Join the talent pool
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
