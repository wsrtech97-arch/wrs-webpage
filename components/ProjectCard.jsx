"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ProjectCard({ tag, title, description, image }) {
  return (
    <motion.div
      className="portfolio-cell"
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="project-visual">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="project-img"
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : null}
      </div>
      <div className="project-info">
        <div className="project-tag">{tag}</div>
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </motion.div>
  );
}
