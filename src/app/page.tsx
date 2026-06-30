import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import Areas from "@/components/Areas";
import QuoteBanner from "@/components/QuoteBanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyChooseUs />
        <Projects />
        <Process />
        <Reviews />
        <Areas />
        <QuoteBanner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
