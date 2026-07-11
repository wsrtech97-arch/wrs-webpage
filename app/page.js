import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Founder from "../components/Founder";
import Portfolio from "../components/Portfolio";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Founder />
      <Portfolio />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
