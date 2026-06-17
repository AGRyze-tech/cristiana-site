import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TripleExpertise from "@/components/TripleExpertise";
import Sobre from "@/components/Sobre";
import Servicos from "@/components/Servicos";
import Depoimentos from "@/components/Depoimentos";
import FAQ from "@/components/FAQ";
import Localizacao from "@/components/Localizacao";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

export default function Home() {
  return (
    <>
      <Nav />
      {/* id="main" is the skip-link target — required for keyboard accessibility */}
      <main id="main" tabIndex={-1}>
        <Hero />
        <TripleExpertise />
        <Sobre />
        <Servicos />
        <Depoimentos />
        <FAQ />
        <Localizacao />
        <CTAFinal />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
