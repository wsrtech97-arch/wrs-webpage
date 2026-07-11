import Header from "../../components/Header";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import PortfolioGrid from "../../components/PortfolioGrid";
import { getProjects } from "../../lib/storyblok";

export const metadata = {
  title: "Proyectos | WSR TECH",
  description: "Todos los proyectos de WSR TECH: casas, edificios, oficinas y diseño de interiores.",
};

export default async function ProyectosPage() {
  const projects = await getProjects();

  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Portafolio</div>
          <h1>Todos los Proyectos</h1>
          <p className="page-hero-sub">
            Explorá nuestro trabajo filtrando por categoría: casas, edificios, oficinas y
            diseño de interiores.
          </p>
        </div>
      </section>

      <section className="portfolio portfolio-page">
        <div className="container">
          <PortfolioGrid projects={projects} showFilters />
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
