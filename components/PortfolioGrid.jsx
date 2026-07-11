"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

function label(key) {
  return key.charAt(0).toUpperCase() + key.slice(1);
}

export default function PortfolioGrid({ projects, showFilters = true }) {
  // Las categorías se arman solas a partir de lo que haya en lib/projects.js (o Storyblok).
  // Agregar una categoría nueva = ponerle ese "category" a un proyecto. No hay que tocar nada más acá.
  const categories = useMemo(() => {
    const found = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ["todos", ...found];
  }, [projects]);

  const [active, setActive] = useState("todos");

  const filtered = useMemo(() => {
    if (!showFilters || active === "todos") return projects;
    return projects.filter((p) => p.category === active);
  }, [projects, active, showFilters]);

  return (
    <>
      {showFilters && categories.length > 2 && (
        <div className="portfolio-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn${active === cat ? " active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {label(cat)}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="portfolio-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
          Todavía no hay proyectos en esta categoría.
        </p>
      )}
    </>
  );
}
