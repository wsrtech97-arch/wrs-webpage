"use client";

import { motion } from "framer-motion";

export default function SectionTitle({ children }) {
  return (
    <motion.div
      className="section-title"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
