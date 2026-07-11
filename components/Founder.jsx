"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PiCheckCircleDuotone } from "react-icons/pi";
import { founder } from "../lib/founder";

export default function Founder() {
  return (
    <section className="founder" id="equipo">
      <div className="container founder-grid">
        <motion.div
          className="founder-photo"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {founder.photo ? (
            <Image src={founder.photo} alt={founder.name} fill style={{ objectFit: "cover" }} />
          ) : null}
        </motion.div>

        <motion.div
          className="founder-bio"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          <h2>{founder.name}</h2>
          <div className="founder-role">{founder.role}</div>
          <p>{founder.bio}</p>

          <ul className="founder-highlights">
            {founder.highlights.map((h) => (
              <li key={h}>
                <PiCheckCircleDuotone aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <Link href="/equipo" className="btn btn-outline">
            Ver Perfil Completo
          </Link>
        </motion.div>

        <motion.div
          className="founder-stats"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          {founder.stats.map((s) => (
            <div className="founder-stat" key={s.label}>
              <span className="founder-stat-value">{s.value}</span>
              <span className="founder-stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
