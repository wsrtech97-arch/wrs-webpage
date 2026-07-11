import Link from "next/link";
import PortfolioGrid from "./PortfolioGrid";
import SectionTitle from "./SectionTitle";
import { getProjects } from "../lib/storyblok";

export default async function Portfolio() {
  const projects = await getProjects();
  const featured = projects.slice(0, 4);

  return (
    <section className="portfolio" id="proyectos">
      <div className="container">
        <div className="portfolio-header">
          <SectionTitle>Proyectos Destacados</SectionTitle>
          <Link href="/proyectos" className="link-arrow">
            Ver todos los proyectos <span aria-hidden="true">→</span>
          </Link>
        </div>

        <PortfolioGrid projects={featured} showFilters={false} />
      </div>
    </section>
  );
}
