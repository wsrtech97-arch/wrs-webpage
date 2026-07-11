"use client";

import { motion } from "framer-motion";
import { PiBuildingsDuotone, PiCubeDuotone, PiHardHatDuotone } from "react-icons/pi";

const features = [
  {
    icon: PiBuildingsDuotone,
    title: "Arquitectura",
    desc: "Diseño funcional, estético y sustentable para mejorar la calidad de vida.",
  },
  {
    icon: PiCubeDuotone,
    title: "BIM",
    desc: "Modelado inteligente para coordinar, planificar y construir mejor.",
  },
  {
    icon: PiHardHatDuotone,
    title: "Construcción",
    desc: "Gestionamos y ejecutamos obras con calidad, control y transparencia.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Services() {
  return (
    <section className="services" id="servicios">
      <div className="container">
        <motion.div
          className="extraordinary-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="extraordinary-intro" variants={item}>
            <div className="eyebrow">Estamos construyendo algo</div>
            <h2>Extraordinario</h2>
            <p>
              Integramos arquitectura, tecnología y construcción a través de metodologías
              BIM e innovación constante.
            </p>
            <a href="#equipo" className="link-arrow">
              Conoce más <span aria-hidden="true">→</span>
            </a>
          </motion.div>

          {features.map((f) => (
            <motion.div className="feature-card" key={f.title} variants={item}>
              <f.icon className="feature-icon" aria-hidden="true" />
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
