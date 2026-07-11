"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.16, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Parallax sutil: la foto se mueve un poco más lento que el scroll
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section className="hero" id="inicio" ref={ref}>
      {/* Imagen de fondo. Reemplazá public/hero.jpg por tu propia foto (ver README). */}
      <motion.div className="hero-bg" style={{ y }}>
        <Image
          src="/proyectos/house.jpeg"
          alt="Proyecto arquitectónico destacado"
          fill
          priority
          style={{ objectFit: "cover" }}
          sizes="100vw"
        />
      </motion.div>
      <div className="hero-overlay" />

      <motion.div className="container hero-inner" variants={container} initial="hidden" animate="show">
        <div className="hero-copy">
          <motion.p className="hero-tagline" variants={item}>
            Arquitectura • Construcción • BIM • Tecnología
          </motion.p>
          <motion.h1 className="hero-title" variants={item}>
            WSR TECH
          </motion.h1>
          <motion.p className="hero-subtitle" variants={item}>
            Diseñamos el futuro, construimos con propósito.
          </motion.p>
          <motion.a href="#proyectos" className="btn" variants={item}>
            Ver Proyectos
          </motion.a>
        </div>

        <motion.div className="hero-index" variants={item}>
          <span className="hero-index-num">01</span>
          <span className="hero-index-dots">01 • 02 • 03</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <span>Scroll</span>
        <motion.div
          className="scroll-hint-line"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
