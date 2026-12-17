import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { usePageMeta } from "@/hooks/usePageMeta";

const ContactPage = () => {
  usePageMeta({
    title: "Contact the Hiring Team | E-Africa Services",
    description:
      "Tell us which remote roles you need, your timeline and language or time-zone needs. Our hiring team will design a talent solution for your team.",
    path: "/contact",
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
