import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Expertise from "@/components/Expertise";
import TechStack from "@/components/TechStack";
import Process from "@/components/Process";
import CaseStudies from "@/components/CaseStudies";
import WhyUs from "@/components/WhyUs";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Vision from "@/components/Vision";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
        <Services />
        <Expertise />
        <TechStack />
        <Process />
        <CaseStudies />
        <WhyUs />
        <Stats />
        <Testimonials />
        <Vision />
        <FAQ />
        <CTABanner />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
